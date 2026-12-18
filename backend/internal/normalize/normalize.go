package normalize

import (
	"net"
	"net/netip"
	"regexp"
	"strings"

	"golang.org/x/net/idna"
	"golang.org/x/net/publicsuffix"

	"whois/internal/ssrf"
)

const (
	TypeDomain = "domain"
	TypeIP     = "ip"

	maxInputLen = 2048
)

type Error struct{ Code string }

func (e *Error) Error() string { return e.Code }

func fail(code string) error { return &Error{Code: code} }

type Target struct {
	Type       string
	Normalized string
	Prefix     netip.Prefix
	CIDR       bool
}

var (
	asnRe   = regexp.MustCompile(`(?i)^as\d+$`)
	labelRe = regexp.MustCompile(`^[a-z0-9]([a-z0-9-]*[a-z0-9])?$`)
	digitRe = regexp.MustCompile(`^\d+$`)
)

func Parse(raw string) (*Target, error) {
	s := strings.TrimSpace(raw)
	if s == "" || len(s) > maxInputLen {
		return nil, fail("invalid_query")
	}
	if asnRe.MatchString(s) {
		return nil, fail("unsupported_type")
	}
	if t, ok, err := parseIP(s); ok {
		return t, err
	}
	host := extractHost(s)
	if host == "" {
		return nil, fail("invalid_query")
	}
	if t, ok, err := parseIP(host); ok {
		return t, err
	}
	return parseDomain(host)
}

func parseIP(s string) (*Target, bool, error) {
	if strings.Contains(s, "/") {
		addrPart, bits, _ := strings.Cut(s, "/")
		if _, err := netip.ParseAddr(addrPart); err != nil || !digitRe.MatchString(bits) {
			return nil, false, nil
		}
		p, err := netip.ParsePrefix(s)
		if err != nil || p.Addr().Zone() != "" {
			return nil, true, fail("invalid_query")
		}
		p = p.Masked()
		if blocked(p.Addr()) {
			return nil, true, fail("invalid_query")
		}
		return &Target{Type: TypeIP, Normalized: p.String(), Prefix: p, CIDR: true}, true, nil
	}
	a, err := netip.ParseAddr(s)
	if err != nil {
		return nil, false, nil
	}
	if a.Zone() != "" {
		return nil, true, fail("invalid_query")
	}
	a = a.Unmap()
	if blocked(a) {
		return nil, true, fail("invalid_query")
	}
	return &Target{Type: TypeIP, Normalized: a.String(), Prefix: netip.PrefixFrom(a, a.BitLen())}, true, nil
}

func blocked(a netip.Addr) bool {
	return ssrf.IsBlockedIP(net.IP(a.AsSlice()))
}

func extractHost(s string) string {
	if i := strings.Index(s, "://"); i > 0 {
		scheme := strings.ToLower(s[:i])
		if scheme != "http" && scheme != "https" {
			return ""
		}
		s = s[i+3:]
	}
	if i := strings.IndexAny(s, "/?#"); i >= 0 {
		s = s[:i]
	}
	if i := strings.LastIndex(s, "@"); i >= 0 {
		s = s[i+1:]
	}
	if strings.HasPrefix(s, "[") {
		end := strings.Index(s, "]")
		if end < 0 {
			return ""
		}
		rest := s[end+1:]
		if rest != "" && !validPort(strings.TrimPrefix(rest, ":")) {
			return ""
		}
		return s[1:end]
	}
	if strings.Count(s, ":") == 1 {
		host, port, _ := strings.Cut(s, ":")
		if !validPort(port) {
			return ""
		}
		return host
	}
	return s
}

func validPort(p string) bool {
	return digitRe.MatchString(p) && len(p) <= 5
}

func parseDomain(host string) (*Target, error) {
	host = strings.TrimSuffix(host, ".")
	if host == "" {
		return nil, fail("invalid_query")
	}
	ascii, err := idna.Lookup.ToASCII(host)
	if err != nil {
		return nil, fail("invalid_query")
	}
	ascii = strings.ToLower(ascii)
	if len(ascii) > 253 {
		return nil, fail("invalid_query")
	}
	labels := strings.Split(ascii, ".")
	if len(labels) < 2 {
		return nil, fail("invalid_query")
	}
	for _, l := range labels {
		if len(l) > 63 || !labelRe.MatchString(l) {
			return nil, fail("invalid_query")
		}
	}
	if digitRe.MatchString(labels[len(labels)-1]) {
		return nil, fail("invalid_query")
	}
	reg, ok := registrable(ascii)
	if !ok {
		return nil, fail("invalid_query")
	}
	return &Target{Type: TypeDomain, Normalized: reg}, nil
}

func registrable(name string) (string, bool) {
	suffix, icann := publicsuffix.PublicSuffix(name)
	for !icann {
		i := strings.IndexByte(suffix, '.')
		if i < 0 {
			break
		}
		suffix, icann = publicsuffix.PublicSuffix(suffix[i+1:])
	}
	if name == suffix || !strings.HasSuffix(name, "."+suffix) {
		return "", false
	}
	rest := strings.TrimSuffix(name, "."+suffix)
	label := rest[strings.LastIndexByte(rest, '.')+1:]
	return label + "." + suffix, true
}
