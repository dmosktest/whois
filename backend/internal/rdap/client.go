package rdap

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"whois/internal/ssrf"
)

const (
	maxBody      = 2 << 20
	maxRedirects = 3
	hopTimeout   = 5 * time.Second
	userAgent    = "whois-api/1.0"
)

var (
	ErrTooManyRedirects = errors.New("too many redirects")
	ErrBodyTooLarge     = errors.New("response body too large")
	ErrNotHTTPS         = errors.New("rdap url must be https")
)

type Response struct {
	Status int
	Body   []byte
	URL    string
}

type Client struct {
	HTTP *http.Client
}

func NewClient(d *ssrf.Dialer) *Client {
	tr := &http.Transport{
		Proxy:                 nil,
		DialContext:           d.DialContext,
		TLSHandshakeTimeout:   hopTimeout,
		ResponseHeaderTimeout: hopTimeout,
		MaxIdleConns:          20,
		IdleConnTimeout:       30 * time.Second,
		ForceAttemptHTTP2:     true,
	}
	return &Client{HTTP: &http.Client{Transport: tr, CheckRedirect: checkRedirect}}
}

func checkRedirect(req *http.Request, via []*http.Request) error {
	if len(via) > maxRedirects {
		return ErrTooManyRedirects
	}
	if req.URL.Scheme != "https" {
		return fmt.Errorf("%w: redirect to %s scheme", ssrf.ErrBlocked, req.URL.Scheme)
	}
	if p := req.URL.Port(); p != "" && p != "443" {
		return fmt.Errorf("%w: redirect to port %s", ssrf.ErrBlocked, p)
	}
	return nil
}

func (c *Client) Get(ctx context.Context, rawURL string) (*Response, error) {
	u, err := url.Parse(rawURL)
	if err != nil {
		return nil, err
	}
	if u.Scheme != "https" {
		return nil, ErrNotHTTPS
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, rawURL, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/rdap+json, application/json")
	req.Header.Set("User-Agent", userAgent)
	resp, err := c.HTTP.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, maxBody+1))
	if err != nil {
		return nil, err
	}
	if len(body) > maxBody {
		return nil, ErrBodyTooLarge
	}
	return &Response{Status: resp.StatusCode, Body: body, URL: resp.Request.URL.String()}, nil
}
