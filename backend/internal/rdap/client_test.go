package rdap

import (
	"context"
	"errors"
	"net"
	"net/http"
	"net/http/httptest"
	"testing"

	"whois/internal/ssrf"
)

func TestRedirectToPrivateBlocked(t *testing.T) {
	srv := httptest.NewTLSServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "https://internal.example/secret", http.StatusFound)
	}))
	defer srv.Close()
	host, _, _ := net.SplitHostPort(srv.Listener.Addr().String())

	d := &ssrf.Dialer{
		Resolve: func(ctx context.Context, h string) ([]net.IP, error) {
			if h == "internal.example" {
				return []net.IP{net.ParseIP("10.0.0.5")}, nil
			}
			return []net.IP{net.ParseIP(host)}, nil
		},
		Allow: func(ip net.IP) bool { return ip.String() == host },
	}
	c := NewClient(d)
	c.HTTP.Transport.(*http.Transport).TLSClientConfig = srv.Client().Transport.(*http.Transport).TLSClientConfig

	_, err := c.Get(context.Background(), "https://"+srv.Listener.Addr().String()+"/domain/example.com")
	if !errors.Is(err, ssrf.ErrBlocked) {
		t.Fatalf("got %v", err)
	}
}

func TestNonHTTPSRejected(t *testing.T) {
	c := NewClient(ssrf.NewDialer())
	if _, err := c.Get(context.Background(), "http://rdap.example/domain/x.com"); !errors.Is(err, ErrNotHTTPS) {
		t.Fatalf("got %v", err)
	}
}

func TestRedirectToHTTPBlocked(t *testing.T) {
	if err := checkRedirect(mustReq(t, "http://rdap.example/x"), nil); !errors.Is(err, ssrf.ErrBlocked) {
		t.Fatalf("got %v", err)
	}
	if err := checkRedirect(mustReq(t, "https://rdap.example:8443/x"), nil); !errors.Is(err, ssrf.ErrBlocked) {
		t.Fatalf("got %v", err)
	}
	if err := checkRedirect(mustReq(t, "https://rdap.example/x"), make([]*http.Request, 4)); !errors.Is(err, ErrTooManyRedirects) {
		t.Fatalf("got %v", err)
	}
}

func mustReq(t *testing.T, u string) *http.Request {
	t.Helper()
	r, err := http.NewRequest(http.MethodGet, u, nil)
	if err != nil {
		t.Fatal(err)
	}
	return r
}
