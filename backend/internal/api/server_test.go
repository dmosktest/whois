package api

import (
	"context"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"whois/internal/lookup"
)

type fakeLooker struct {
	resp *lookup.Response
	err  error
}

func (f fakeLooker) Lookup(ctx context.Context, q string) (*lookup.Response, error) {
	return f.resp, f.err
}

func post(h http.Handler, body, ip string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(http.MethodPost, "/api/v1/lookup", strings.NewReader(body))
	req.Header.Set("X-Forwarded-For", ip+", 10.0.0.1")
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

func getLookup(h http.Handler, query, ip string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(http.MethodGet, "/api/v1/lookup?q="+query, nil)
	req.Header.Set("X-Forwarded-For", ip+", 10.0.0.1")
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, req)
	return rec
}

func TestHealthAndNoStore(t *testing.T) {
	h := New(fakeLooker{}).Handler()
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/health", nil))
	if rec.Code != 200 || rec.Header().Get("Cache-Control") != "no-store" {
		t.Fatalf("code=%d cc=%q", rec.Code, rec.Header().Get("Cache-Control"))
	}
}

func TestInvalidBody(t *testing.T) {
	h := New(fakeLooker{}).Handler()
	if rec := post(h, "{not json", "1.1.1.1"); rec.Code != 400 || !strings.Contains(rec.Body.String(), "invalid_body") {
		t.Fatalf("code=%d body=%s", rec.Code, rec.Body.String())
	}
	big := `{"query":"` + strings.Repeat("a", 17<<10) + `"}`
	if rec := post(h, big, "1.1.1.2"); rec.Code != 400 {
		t.Fatalf("code=%d", rec.Code)
	}
}

func TestGETLookup(t *testing.T) {
	h := New(fakeLooker{resp: &lookup.Response{Normalized: "example.com", Source: "rdap"}}).Handler()
	rec := getLookup(h, "example.com", "8.8.8.8")
	if rec.Code != 200 || !strings.Contains(rec.Body.String(), `"normalized":"example.com"`) {
		t.Fatalf("code=%d body=%s", rec.Code, rec.Body.String())
	}
	empty := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/api/v1/lookup", nil)
	req.Header.Set("X-Forwarded-For", "8.8.4.4")
	h.ServeHTTP(empty, req)
	if empty.Code != 400 || !strings.Contains(empty.Body.String(), "invalid_query") {
		t.Fatalf("empty code=%d body=%s", empty.Code, empty.Body.String())
	}
}

func TestRateLimitBurst(t *testing.T) {
	h := New(fakeLooker{err: &lookup.Error{Code: "not_found"}}).Handler()
	if rec := post(h, `{"query":"example.com"}`, "2.2.2.2"); rec.Code != 404 {
		t.Fatalf("first code=%d", rec.Code)
	}
	rec := post(h, `{"query":"example.com"}`, "2.2.2.2")
	if rec.Code != 429 || rec.Header().Get("Retry-After") == "" || !strings.Contains(rec.Body.String(), "rate_limited") {
		t.Fatalf("code=%d body=%s", rec.Code, rec.Body.String())
	}
}

func TestErrorStatuses(t *testing.T) {
	cases := map[string]int{
		"invalid_query":    400,
		"unsupported_type": 400,
		"blocked_target":   403,
		"timeout":          502,
		"upstream_error":   502,
		"internal":         500,
	}
	i := 0
	for code, want := range cases {
		i++
		h := New(fakeLooker{err: &lookup.Error{Code: code}}).Handler()
		rec := post(h, `{"query":"x"}`, "3.3.3."+string(rune('0'+i)))
		if rec.Code != want {
			t.Errorf("%s: code=%d want %d", code, rec.Code, want)
		}
	}
}
