package whois43

import (
	"context"
	"errors"
	"io"
	"net"
	"strings"
	"time"

	"whois/internal/ssrf"
)

const (
	port     = "43"
	maxRead  = 256 << 10
	ioBudget = 5 * time.Second
)

var ErrInvalidHost = errors.New("invalid whois host")

type Client struct {
	Dialer  *ssrf.Dialer
	Timeout time.Duration
}

func NewClient(d *ssrf.Dialer) *Client {
	return &Client{Dialer: d, Timeout: ioBudget}
}

func (c *Client) Query(ctx context.Context, host, query string) (string, error) {
	host = strings.ToLower(strings.TrimSpace(host))
	if host == "" || strings.ContainsAny(host, " /:@\r\n\t") {
		return "", ErrInvalidHost
	}
	if strings.ContainsAny(query, "\r\n") {
		return "", errors.New("invalid whois query")
	}
	timeout := c.Timeout
	if timeout <= 0 {
		timeout = ioBudget
	}
	cctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	conn, err := c.Dialer.DialContext(cctx, "tcp", net.JoinHostPort(host, port))
	if err != nil {
		return "", err
	}
	defer conn.Close()
	if dl, ok := cctx.Deadline(); ok {
		_ = conn.SetDeadline(dl)
	}
	if _, err := io.WriteString(conn, query+"\r\n"); err != nil {
		return "", err
	}
	data, err := io.ReadAll(io.LimitReader(conn, maxRead))
	if err != nil && len(data) == 0 {
		return "", err
	}
	return strings.ToValidUTF8(string(data), ""), nil
}
