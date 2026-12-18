package lookup

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net"
	"net/netip"
	"net/url"
	"strings"
	"time"

	"whois/internal/normalize"
	"whois/internal/parse"
	"whois/internal/rdap"
	"whois/internal/ssrf"
)

const (
	defaultDeadline = 5 * time.Second
	maxWhoisText    = 64 << 10
	ianaWhois       = "whois.iana.org"
	arinWhois       = "whois.arin.net"
)

var tldWhois = map[string]string{
	"com":      "whois.verisign-grs.com",
	"net":      "whois.verisign-grs.com",
	"org":      "whois.publicinterestregistry.org",
	"info":     "whois.nic.info",
	"biz":      "whois.nic.biz",
	"io":       "whois.nic.io",
	"me":       "whois.nic.me",
	"co":       "whois.nic.co",
	"us":       "whois.nic.us",
	"ru":       "whois.tcinet.ru",
	"su":       "whois.tcinet.ru",
	"xn--p1ai": "whois.tcinet.ru",
	"de":       "whois.denic.de",
	"uk":       "whois.nic.uk",
	"eu":       "whois.eu",
	"fr":       "whois.nic.fr",
	"nl":       "whois.domain-registry.nl",
}

var rirWhois = map[string]string{
	"rdap.arin.net":    arinWhois,
	"rdap.db.ripe.net": "whois.ripe.net",
	"rdap.apnic.net":   "whois.apnic.net",
	"rdap.lacnic.net":  "whois.lacnic.net",
	"rdap.afrinic.net": "whois.afrinic.net",
}

type Bootstrap interface {
	Domain(name string) (string, bool)
	IP(p netip.Prefix) (string, bool)
}

type RDAPClient interface {
	Get(ctx context.Context, url string) (*rdap.Response, error)
}

type WhoisClient interface {
	Query(ctx context.Context, host, query string) (string, error)
}

type Error struct {
	Code       string
	Normalized string
}

func (e *Error) Error() string { return e.Code }

func fail(code string) *Error { return &Error{Code: code} }

type Raw struct {
	RDAP      any     `json:"rdap"`
	WhoisText *string `json:"whois_text"`
}

type Response struct {
	Query      string         `json:"query"`
	QueryType  string         `json:"query_type"`
	Normalized string         `json:"normalized"`
	Source     string         `json:"source"`
	RDAPURL    string         `json:"rdap_url,omitempty"`
	WhoisHost  string         `json:"whois_host,omitempty"`
	Summary    parse.Summary  `json:"summary"`
	Entities   []parse.Entity `json:"entities"`
	Notices    []parse.Notice `json:"notices"`
	Warnings   []string       `json:"warnings"`
	Raw        Raw            `json:"raw"`
}

type Engine struct {
	Bootstrap Bootstrap
	RDAP      RDAPClient
	Whois     WhoisClient
	Deadline  time.Duration

	cache *cache
	now   func() time.Time
}

func NewEngine(b Bootstrap, r RDAPClient, w WhoisClient) *Engine {
	return &Engine{Bootstrap: b, RDAP: r, Whois: w, Deadline: defaultDeadline, cache: newCache(), now: time.Now}
}

type rdapOutcome struct {
	obj map[string]any
	res *parse.RDAPResult
	err error
}

func (e *Engine) Lookup(ctx context.Context, query string) (*Response, error) {
	query = strings.TrimSpace(query)
	t, err := normalize.Parse(query)
	if err != nil {
		var ne *normalize.Error
		if errors.As(err, &ne) {
			return nil, fail(ne.Code)
		}
		return nil, fail("internal")
	}
	key := t.Type + "|" + t.Normalized
	if c, ok := e.cache.get(key, e.now()); ok {
		if c.notFound {
			return nil, &Error{Code: "not_found", Normalized: t.Normalized}
		}
		cp := *c.resp
		cp.Query = query
		return &cp, nil
	}

	ctx, cancel := context.WithTimeout(ctx, e.Deadline)
	defer cancel()
	resp, err := e.run(ctx, t)
	if err != nil {
		var le *Error
		if !errors.As(err, &le) {
			le = fail("internal")
		}
		le.Normalized = t.Normalized
		if le.Code == "not_found" {
			e.cache.put(key, cacheEntry{notFound: true}, e.now())
		}
		return nil, le
	}
	resp.Query = query
	e.cache.put(key, cacheEntry{resp: resp}, e.now())
	return resp, nil
}

func newResponse(t *normalize.Target) *Response {
	class := "domain"
	if t.Type == normalize.TypeIP {
		class = "ip network"
	}
	return &Response{
		QueryType:  t.Type,
		Normalized: t.Normalized,
		Summary:    parse.NewSummary(class),
		Entities:   []parse.Entity{},
		Notices:    []parse.Notice{},
		Warnings:   []string{},
	}
}

func addWarn(resp *Response, codes ...string) {
	for _, c := range codes {
		dup := false
		for _, w := range resp.Warnings {
			if w == c {
				dup = true
				break
			}
		}
		if !dup {
			resp.Warnings = append(resp.Warnings, c)
		}
	}
}

func (e *Engine) run(ctx context.Context, t *normalize.Target) (*Response, error) {
	resp := newResponse(t)
	base, ok := e.bootstrapBase(t)
	if !ok {
		addWarn(resp, parse.WarnBootstrapMiss)
		return e.fallback(ctx, t, resp, "", nil)
	}

	res, err := e.RDAP.Get(ctx, rdapURL(base, t))
	if err != nil {
		if errors.Is(err, ssrf.ErrBlocked) {
			return nil, fail("blocked_target")
		}
		addWarn(resp, parse.WarnRDAPUnavailable)
		return e.fallback(ctx, t, resp, base, &rdapOutcome{err: err})
	}
	resp.RDAPURL = res.URL

	switch {
	case res.Status == 404:
		return nil, fail("not_found")
	case res.Status >= 500:
		addWarn(resp, parse.WarnRDAPUnavailable)
		return e.fallback(ctx, t, resp, base, &rdapOutcome{err: fmt.Errorf("rdap status %d", res.Status)})
	case res.Status != 200:
		return nil, fail("upstream_error")
	}

	var obj map[string]any
	if err := json.Unmarshal(res.Body, &obj); err != nil {
		addWarn(resp, parse.WarnRDAPUnavailable)
		return e.fallback(ctx, t, resp, base, &rdapOutcome{err: err})
	}
	r := parse.RDAP(obj)
	if !r.Summary.HasCard() {
		addWarn(resp, parse.WarnRDAPUnavailable)
		return e.fallback(ctx, t, resp, base, &rdapOutcome{obj: obj, res: &r})
	}

	resp.Source = "rdap"
	resp.Summary = r.Summary
	resp.Entities = r.Entities
	resp.Notices = r.Notices
	addWarn(resp, r.Warnings...)
	resp.Raw.RDAP = obj
	return resp, nil
}

func (e *Engine) fallback(ctx context.Context, t *normalize.Target, resp *Response, base string, rd *rdapOutcome) (*Response, error) {
	hint := ""
	if rd != nil && rd.res != nil {
		if h := strings.ToLower(rd.res.Port43); parse.ValidHost(h) {
			hint = h
		}
	}
	text, host, err := e.whoisLookup(ctx, t, base, hint)
	if err != nil {
		return nil, whoisFailure(err, rd)
	}
	if parse.NotFound(text) {
		return nil, fail("not_found")
	}

	summary, found := parse.Whois(text, t.Type)
	addWarn(resp, parse.WarnWhoisFallback)
	if !found {
		addWarn(resp, parse.WarnPartialData)
		fillKnown(&summary, t)
	}
	if summary.Redacted {
		addWarn(resp, parse.WarnFieldsRedacted)
	}

	resp.Summary = summary
	resp.WhoisHost = host
	resp.Source = "whois"
	if rd != nil && rd.obj != nil {
		resp.Source = "mixed"
		resp.Raw.RDAP = rd.obj
		resp.Entities = rd.res.Entities
		resp.Notices = rd.res.Notices
		addWarn(resp, rd.res.Warnings...)
	}
	raw := truncateText(text)
	resp.Raw.WhoisText = &raw
	return resp, nil
}

func fillKnown(s *parse.Summary, t *normalize.Target) {
	if t.Type == normalize.TypeDomain {
		if s.LDHName == "" {
			s.LDHName = t.Normalized
		}
		return
	}
	if t.CIDR && s.Network == nil {
		start, end := parse.PrefixRange(t.Prefix)
		s.Network = &parse.Network{Start: start, End: end, CIDR: t.Normalized}
	}
}

func whoisFailure(err error, rd *rdapOutcome) error {
	switch {
	case errors.Is(err, ssrf.ErrBlocked):
		return fail("blocked_target")
	case isTimeout(err), rd != nil && rd.err != nil && isTimeout(rd.err):
		return fail("timeout")
	}
	return fail("upstream_error")
}

func isTimeout(err error) bool {
	if errors.Is(err, context.DeadlineExceeded) {
		return true
	}
	var ne net.Error
	return errors.As(err, &ne) && ne.Timeout()
}

func (e *Engine) bootstrapBase(t *normalize.Target) (string, bool) {
	if t.Type == normalize.TypeDomain {
		return e.Bootstrap.Domain(t.Normalized)
	}
	return e.Bootstrap.IP(t.Prefix)
}

func rdapURL(base string, t *normalize.Target) string {
	if t.Type == normalize.TypeDomain {
		return base + "domain/" + t.Normalized
	}
	if t.CIDR {
		return base + "ip/" + t.Normalized
	}
	return base + "ip/" + t.Prefix.Addr().String()
}

func (e *Engine) whoisLookup(ctx context.Context, t *normalize.Target, base, hint string) (text, host string, err error) {
	host = hint
	if host == "" {
		host, err = e.whoisHost(ctx, t, base)
		if err != nil {
			return "", "", err
		}
	}
	text, err = e.Whois.Query(ctx, host, whoisQuery(t, host))
	if err != nil {
		return "", "", err
	}
	if t.Type == normalize.TypeDomain && !parse.NotFound(text) {
		if ref := parse.ReferralHost(text); ref != "" && ref != host && ref != ianaWhois {
			text2, err2 := e.Whois.Query(ctx, ref, whoisQuery(t, ref))
			if err2 != nil {
				if errors.Is(err2, ssrf.ErrBlocked) {
					return "", "", err2
				}
				return text, host, nil
			}
			if _, ok := parse.Whois(text2, parse.KindDomain); ok {
				return text2, ref, nil
			}
		}
	}
	return text, host, nil
}

func (e *Engine) whoisHost(ctx context.Context, t *normalize.Target, base string) (string, error) {
	if t.Type == normalize.TypeIP {
		if u, err := url.Parse(base); err == nil {
			if h, ok := rirWhois[u.Hostname()]; ok {
				return h, nil
			}
		}
		text, err := e.Whois.Query(ctx, ianaWhois, whoisQuery(t, ianaWhois))
		if err != nil {
			return "", err
		}
		if h := parse.ReferralHost(text); h != "" {
			return h, nil
		}
		return "", errors.New("whois host not found")
	}

	tld := t.Normalized[strings.LastIndexByte(t.Normalized, '.')+1:]
	text, err := e.Whois.Query(ctx, ianaWhois, tld)
	if err == nil {
		if h := parse.ReferralHost(text); h != "" {
			return h, nil
		}
	} else if errors.Is(err, ssrf.ErrBlocked) {
		return "", err
	}
	if h, ok := tldWhois[tld]; ok {
		return h, nil
	}
	if err != nil {
		return "", err
	}
	return "", errors.New("whois host not found")
}

func whoisQuery(t *normalize.Target, host string) string {
	if t.Type == normalize.TypeDomain {
		return t.Normalized
	}
	q := t.Prefix.Addr().String()
	if t.CIDR {
		q = t.Normalized
	}
	if host == arinWhois {
		return "n + " + q
	}
	return q
}

func truncateText(s string) string {
	if len(s) <= maxWhoisText {
		return s
	}
	return strings.ToValidUTF8(s[:maxWhoisText], "")
}
