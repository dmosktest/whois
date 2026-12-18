package ssrf

import (
	"context"
	"errors"
	"net"
	"time"
)

var ErrBlocked = errors.New("blocked_target")

type Dialer struct {
	Resolve func(ctx context.Context, host string) ([]net.IP, error)
	Allow   func(ip net.IP) bool
	Dial    func(ctx context.Context, network, addr string) (net.Conn, error)
	Timeout time.Duration
}

func NewDialer() *Dialer {
	return &Dialer{Timeout: 5 * time.Second}
}

func (d *Dialer) DialContext(ctx context.Context, network, addr string) (net.Conn, error) {
	host, port, err := net.SplitHostPort(addr)
	if err != nil {
		return nil, err
	}
	ips, err := d.lookup(ctx, host)
	if err != nil {
		return nil, err
	}
	var allowed []net.IP
	for _, ip := range ips {
		if d.allowed(ip) {
			allowed = append(allowed, ip)
		}
	}
	if len(allowed) == 0 {
		return nil, ErrBlocked
	}
	var lastErr error
	for _, ip := range allowed {
		conn, err := d.dial(ctx, network, net.JoinHostPort(ip.String(), port))
		if err == nil {
			return conn, nil
		}
		lastErr = err
		if ctx.Err() != nil {
			break
		}
	}
	return nil, lastErr
}

func (d *Dialer) allowed(ip net.IP) bool {
	if d.Allow != nil {
		return d.Allow(ip)
	}
	return !IsBlockedIP(ip)
}

func (d *Dialer) lookup(ctx context.Context, host string) ([]net.IP, error) {
	if ip := net.ParseIP(host); ip != nil {
		return []net.IP{ip}, nil
	}
	if d.Resolve != nil {
		return d.Resolve(ctx, host)
	}
	addrs, err := net.DefaultResolver.LookupIPAddr(ctx, host)
	if err != nil {
		return nil, err
	}
	ips := make([]net.IP, 0, len(addrs))
	for _, a := range addrs {
		ips = append(ips, a.IP)
	}
	return ips, nil
}

func (d *Dialer) dial(ctx context.Context, network, addr string) (net.Conn, error) {
	if d.Dial != nil {
		return d.Dial(ctx, network, addr)
	}
	nd := net.Dialer{Timeout: d.Timeout}
	return nd.DialContext(ctx, network, addr)
}
