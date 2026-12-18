package ssrf

import (
	"context"
	"errors"
	"net"
	"testing"
)

func TestDialAllBlocked(t *testing.T) {
	d := &Dialer{
		Resolve: func(ctx context.Context, host string) ([]net.IP, error) {
			return []net.IP{net.ParseIP("10.0.0.1")}, nil
		},
	}
	_, err := d.DialContext(context.Background(), "tcp", "evil.example:443")
	if !errors.Is(err, ErrBlocked) {
		t.Fatalf("got %v", err)
	}
}

func TestDialLiteralPrivateBlocked(t *testing.T) {
	d := NewDialer()
	_, err := d.DialContext(context.Background(), "tcp", "127.0.0.1:43")
	if !errors.Is(err, ErrBlocked) {
		t.Fatalf("got %v", err)
	}
}

func TestDialUsesVerifiedIP(t *testing.T) {
	var got string
	d := &Dialer{
		Resolve: func(ctx context.Context, host string) ([]net.IP, error) {
			return []net.IP{net.ParseIP("10.0.0.1"), net.ParseIP("1.2.3.4")}, nil
		},
		Dial: func(ctx context.Context, network, addr string) (net.Conn, error) {
			got = addr
			return nil, errors.New("stop")
		},
	}
	_, _ = d.DialContext(context.Background(), "tcp", "host.example:443")
	if got != "1.2.3.4:443" {
		t.Fatalf("dialed %q", got)
	}
}
