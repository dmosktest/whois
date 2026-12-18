package bootstrap

import (
	"net/netip"
	"testing"
)

func TestEmbedded(t *testing.T) {
	r, err := Embedded()
	if err != nil {
		t.Fatal(err)
	}
	if u, ok := r.Domain("example.com"); !ok || u == "" {
		t.Fatalf("com bootstrap missing: %q %v", u, ok)
	}
	if _, ok := r.Domain("example.invalidtld"); ok {
		t.Fatal("unexpected bootstrap for unknown tld")
	}
	if u, ok := r.IP(netip.MustParsePrefix("8.8.8.0/24")); !ok || u == "" {
		t.Fatalf("ipv4 bootstrap missing: %q %v", u, ok)
	}
	if u, ok := r.IP(netip.MustParsePrefix("2606:4700::/32")); !ok || u == "" {
		t.Fatalf("ipv6 bootstrap missing: %q %v", u, ok)
	}
}
