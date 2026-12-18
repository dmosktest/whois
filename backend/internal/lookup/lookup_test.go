package lookup

import (
	"context"
	"errors"
	"net"
	"net/netip"
	"testing"

	"whois/internal/rdap"
	"whois/internal/ssrf"
)

type fakeBoot struct {
	domainBase string
	ipBase     string
}

func (f fakeBoot) Domain(string) (string, bool)   { return f.domainBase, f.domainBase != "" }
func (f fakeBoot) IP(netip.Prefix) (string, bool) { return f.ipBase, f.ipBase != "" }

type fakeRDAP struct {
	resp  *rdap.Response
	err   error
	calls int
	urls  []string
}

func (f *fakeRDAP) Get(ctx context.Context, url string) (*rdap.Response, error) {
	f.calls++
	f.urls = append(f.urls, url)
	return f.resp, f.err
}

type fakeWhois struct {
	answers map[string]string
	err     error
	calls   []string
}

func (f *fakeWhois) Query(ctx context.Context, host, query string) (string, error) {
	f.calls = append(f.calls, host+"|"+query)
	if f.err != nil {
		return "", f.err
	}
	return f.answers[host], nil
}

const rdapOK = `{"objectClassName":"domain","handle":"H1","ldhName":"example.com","events":[{"eventAction":"registration","eventDate":"2000-01-01T00:00:00Z"}],"nameservers":[{"ldhName":"ns1.example.com"}],"entities":[{"roles":["registrar"],"vcardArray":["vcard",[["fn",{},"text","Test Registrar"]]]}]}`

func newEngine(b fakeBoot, r *fakeRDAP, w WhoisClient) *Engine {
	return NewEngine(b, r, w)
}

func code(t *testing.T, err error) string {
	t.Helper()
	var le *Error
	if !errors.As(err, &le) {
		t.Fatalf("not a lookup error: %v", err)
	}
	return le.Code
}

func TestRDAP404NotFoundWithoutWhois(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 404, URL: "https://rdap.example/domain/example.com"}}
	w := &fakeWhois{}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)

	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "not_found" {
		t.Fatalf("got %v", err)
	}
	if len(w.calls) != 0 {
		t.Fatalf("whois must not be called, got %v", w.calls)
	}
	if r.urls[0] != "https://rdap.example/domain/example.com" {
		t.Errorf("url = %s", r.urls[0])
	}
}

func TestRDAPSuccess(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 200, Body: []byte(rdapOK), URL: "https://rdap.example/domain/example.com"}}
	w := &fakeWhois{}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)

	resp, err := e.Lookup(context.Background(), "https://www.Example.com/x")
	if err != nil {
		t.Fatal(err)
	}
	if resp.Source != "rdap" || resp.Normalized != "example.com" || resp.QueryType != "domain" || resp.Query != "https://www.Example.com/x" {
		t.Errorf("resp = %+v", resp)
	}
	if resp.Summary.Registrar != "Test Registrar" || resp.Raw.RDAP == nil || resp.Raw.WhoisText != nil || len(w.calls) != 0 {
		t.Errorf("summary = %+v", resp.Summary)
	}
}

func TestCacheHitAndNotFoundCached(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 200, Body: []byte(rdapOK)}}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, &fakeWhois{})
	if _, err := e.Lookup(context.Background(), "example.com"); err != nil {
		t.Fatal(err)
	}
	resp, err := e.Lookup(context.Background(), "www.example.com")
	if err != nil || r.calls != 1 || resp.Query != "www.example.com" {
		t.Fatalf("calls=%d err=%v", r.calls, err)
	}

	r2 := &fakeRDAP{resp: &rdap.Response{Status: 404}}
	e2 := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r2, &fakeWhois{})
	for i := 0; i < 2; i++ {
		if _, err := e2.Lookup(context.Background(), "nope.example.com"); code(t, err) != "not_found" {
			t.Fatalf("got %v", err)
		}
	}
	if r2.calls != 1 {
		t.Fatalf("not_found must be cached, calls=%d", r2.calls)
	}
}

func TestBootstrapMissFallsBackToWhois(t *testing.T) {
	w := &fakeWhois{answers: map[string]string{
		"whois.iana.org":    "refer:        whois.nic.example\n",
		"whois.nic.example": "Domain Name: EXAMPLE.TEST\nRegistrar: Whois Registrar\nName Server: ns1.example.test\n",
	}}
	r := &fakeRDAP{}
	e := newEngine(fakeBoot{}, r, w)

	resp, err := e.Lookup(context.Background(), "example.test")
	if err != nil {
		t.Fatal(err)
	}
	if r.calls != 0 {
		t.Fatal("rdap must not be called without bootstrap")
	}
	if resp.Source != "whois" || resp.WhoisHost != "whois.nic.example" || resp.Summary.Registrar != "Whois Registrar" {
		t.Errorf("resp = %+v", resp)
	}
	if !hasWarn(resp, "bootstrap_miss") || !hasWarn(resp, "whois_fallback") || hasWarn(resp, "partial_data") {
		t.Errorf("warnings = %v", resp.Warnings)
	}
	if resp.Raw.WhoisText == nil || resp.Raw.RDAP != nil {
		t.Error("raw mismatch")
	}
}

func TestRDAP5xxFallsBackToWhois(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 503}}
	w := &fakeWhois{answers: map[string]string{"whois.verisign-grs.com": "Registrar: X\n", "whois.iana.org": ""}}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)
	resp, err := e.Lookup(context.Background(), "example.com")
	if err != nil {
		t.Fatal(err)
	}
	if !hasWarn(resp, "rdap_unavailable") || !hasWarn(resp, "whois_fallback") || resp.Summary.Registrar != "X" {
		t.Errorf("resp = %+v", resp)
	}
}

func TestRDAPTimeoutFallsBackAndTimeoutWhenBothFail(t *testing.T) {
	r := &fakeRDAP{err: context.DeadlineExceeded}
	w := &fakeWhois{err: errors.New("connection refused")}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)
	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "timeout" {
		t.Fatalf("got %v", err)
	}
	if len(w.calls) == 0 {
		t.Fatal("whois fallback expected")
	}
}

func TestRDAPEmptyCardFallsBackMixed(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 200, Body: []byte(`{"objectClassName":"domain","ldhName":"example.com"}`)}}
	w := &fakeWhois{answers: map[string]string{"whois.iana.org": "refer: whois.verisign-grs.com\n", "whois.verisign-grs.com": "Welcome.\nSomething: else\n"}}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)
	resp, err := e.Lookup(context.Background(), "example.com")
	if err != nil {
		t.Fatal(err)
	}
	if resp.Source != "mixed" || !hasWarn(resp, "rdap_unavailable") || !hasWarn(resp, "whois_fallback") || !hasWarn(resp, "partial_data") {
		t.Errorf("source=%s warnings=%v", resp.Source, resp.Warnings)
	}
	if resp.Summary.LDHName != "example.com" || resp.Raw.RDAP == nil || resp.Raw.WhoisText == nil {
		t.Errorf("summary=%+v", resp.Summary)
	}
}

func TestWhoisNoMatchIsNotFound(t *testing.T) {
	w := &fakeWhois{answers: map[string]string{
		"whois.iana.org":         "refer: whois.verisign-grs.com\n",
		"whois.verisign-grs.com": "No match for \"EXAMPLE.COM\".\n",
	}}
	e := newEngine(fakeBoot{}, &fakeRDAP{}, w)
	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "not_found" {
		t.Fatalf("got %v", err)
	}
}

func TestRDAPBlockedTarget(t *testing.T) {
	r := &fakeRDAP{err: ssrf.ErrBlocked}
	w := &fakeWhois{}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)
	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "blocked_target" || len(w.calls) != 0 {
		t.Fatalf("got %v calls=%v", err, w.calls)
	}
}

func TestRDAP4xxNoFallback(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 429}}
	w := &fakeWhois{}
	e := newEngine(fakeBoot{domainBase: "https://rdap.example/"}, r, w)
	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "upstream_error" || len(w.calls) != 0 {
		t.Fatalf("got %v", err)
	}
}

func TestPrivateIPRejectedBeforeUpstream(t *testing.T) {
	r := &fakeRDAP{}
	w := &fakeWhois{}
	e := newEngine(fakeBoot{ipBase: "https://rdap.example/"}, r, w)
	_, err := e.Lookup(context.Background(), "10.1.2.3")
	if code(t, err) != "invalid_query" || r.calls != 0 || len(w.calls) != 0 {
		t.Fatalf("got %v", err)
	}
}

func TestIPRDAPURL(t *testing.T) {
	r := &fakeRDAP{resp: &rdap.Response{Status: 404}}
	e := newEngine(fakeBoot{ipBase: "https://rdap.example/"}, r, &fakeWhois{})
	_, _ = e.Lookup(context.Background(), "8.8.8.8")
	_, _ = e.Lookup(context.Background(), "8.8.4.0/24")
	if len(r.urls) != 2 || r.urls[0] != "https://rdap.example/ip/8.8.8.8" || r.urls[1] != "https://rdap.example/ip/8.8.4.0/24" {
		t.Fatalf("urls = %v", r.urls)
	}
}

func TestWhoisBlockedReferral(t *testing.T) {
	w := &blockingWhois{}
	e := newEngine(fakeBoot{}, &fakeRDAP{}, w)
	_, err := e.Lookup(context.Background(), "example.com")
	if code(t, err) != "blocked_target" {
		t.Fatalf("got %v", err)
	}
}

type blockingWhois struct{}

func (blockingWhois) Query(ctx context.Context, host, query string) (string, error) {
	switch host {
	case "whois.iana.org":
		return "refer: internal.corp.example\n", nil
	}
	return "", ssrf.ErrBlocked
}

func TestTimeoutNetError(t *testing.T) {
	if !isTimeout(&net.DNSError{IsTimeout: true}) {
		t.Fatal("dns timeout must be timeout")
	}
}

func TestDefaultDeadline(t *testing.T) {
	e := NewEngine(fakeBoot{}, &fakeRDAP{}, &fakeWhois{})
	if e.Deadline != defaultDeadline || defaultDeadline.Seconds() != 5 {
		t.Fatalf("deadline=%s", e.Deadline)
	}
}

func hasWarn(r *Response, w string) bool {
	for _, x := range r.Warnings {
		if x == w {
			return true
		}
	}
	return false
}
