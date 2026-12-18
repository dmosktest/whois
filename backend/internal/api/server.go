package api

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net"
	"net/http"
	"strconv"
	"strings"
	"time"

	"whois/internal/lookup"
	"whois/internal/rate"
)

const (
	maxBodyBytes = 16 << 10

	burstWindow = 2 * time.Second
	hourlyLimit = 30
)

type Looker interface {
	Lookup(ctx context.Context, query string) (*lookup.Response, error)
}

type Server struct {
	Engine  Looker
	Limiter *rate.Limiter
}

func New(eng Looker) *Server {
	return &Server{Engine: eng, Limiter: rate.New()}
}

func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", s.handleHealth)
	mux.HandleFunc("GET /api/v1/lookup", s.handleLookupGET)
	mux.HandleFunc("POST /api/v1/lookup", s.handleLookupPOST)
	return withNoStore(mux)
}

func withNoStore(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		next.ServeHTTP(w, r)
	})
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func writeErr(w http.ResponseWriter, status int, code string, retryAfter time.Duration) {
	payload := map[string]any{"error": code}
	if retryAfter > 0 {
		sec := int(retryAfter.Round(time.Second).Seconds())
		if sec < 1 {
			sec = 1
		}
		w.Header().Set("Retry-After", strconv.Itoa(sec))
		payload["retry_after"] = sec
	}
	writeJSON(w, status, payload)
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		parts := strings.Split(xff, ",")
		return strings.TrimSpace(parts[0])
	}
	if xri := r.Header.Get("X-Real-IP"); xri != "" {
		return xri
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

type lookupBody struct {
	Query string `json:"query"`
}

func (s *Server) handleLookupGET(w http.ResponseWriter, r *http.Request) {
	q := strings.TrimSpace(r.URL.Query().Get("q"))
	if q == "" {
		q = strings.TrimSpace(r.URL.Query().Get("query"))
	}
	if q == "" {
		writeErr(w, http.StatusBadRequest, "invalid_query", 0)
		return
	}
	s.runLookup(w, r, q)
}

func (s *Server) handleLookupPOST(w http.ResponseWriter, r *http.Request) {
	body, err := io.ReadAll(io.LimitReader(r.Body, maxBodyBytes+1))
	if err != nil || len(body) > maxBodyBytes {
		writeErr(w, http.StatusBadRequest, "invalid_body", 0)
		return
	}
	var req lookupBody
	if err := json.Unmarshal(body, &req); err != nil {
		writeErr(w, http.StatusBadRequest, "invalid_body", 0)
		return
	}
	s.runLookup(w, r, req.Query)
}

func (s *Server) runLookup(w http.ResponseWriter, r *http.Request, query string) {
	key := "lookup:" + clientIP(r)
	if ok, retry := s.Limiter.Allow(key+":burst", 1, burstWindow); !ok {
		writeErr(w, http.StatusTooManyRequests, "rate_limited", retry)
		return
	}
	if ok, retry := s.Limiter.Allow(key+":hour", hourlyLimit, time.Hour); !ok {
		writeErr(w, http.StatusTooManyRequests, "rate_limited", retry)
		return
	}

	resp, err := s.Engine.Lookup(r.Context(), query)
	if err != nil {
		var le *lookup.Error
		if errors.As(err, &le) {
			log.Printf("lookup normalized=%q error=%s", le.Normalized, le.Code)
			writeErr(w, statusFor(le.Code), le.Code, 0)
			return
		}
		log.Printf("lookup error=internal")
		writeErr(w, http.StatusInternalServerError, "internal", 0)
		return
	}
	log.Printf("lookup normalized=%q type=%s source=%s", resp.Normalized, resp.QueryType, resp.Source)
	writeJSON(w, http.StatusOK, resp)
}

func statusFor(code string) int {
	switch code {
	case "not_found":
		return http.StatusNotFound
	case "timeout", "upstream_error":
		return http.StatusBadGateway
	case "blocked_target":
		return http.StatusForbidden
	case "invalid_query", "unsupported_type", "invalid_body":
		return http.StatusBadRequest
	}
	return http.StatusInternalServerError
}
