package bootstrap

import (
	"context"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/netip"
	"sort"
	"strings"
	"sync"
	"time"
)

//go:embed data/dns.json data/ipv4.json data/ipv6.json
var files embed.FS

const (
	baseURL         = "https://data.iana.org/rdap/"
	RefreshInterval = 24 * time.Hour
)

type Getter func(ctx context.Context, url string) ([]byte, error)

type ipEntry struct {
	prefix netip.Prefix
	url    string
}

type tables struct {
	dns map[string]string
	ip  []ipEntry
}

type Registry struct {
	mu sync.RWMutex
	t  *tables
}

type document struct {
	Services [][][]string `json:"services"`
}

func Embedded() (*Registry, error) {
	var raw [3][]byte
	for i, name := range []string{"dns", "ipv4", "ipv6"} {
		b, err := files.ReadFile("data/" + name + ".json")
		if err != nil {
			return nil, err
		}
		raw[i] = b
	}
	t, err := parse(raw[0], raw[1], raw[2])
	if err != nil {
		return nil, err
	}
	return &Registry{t: t}, nil
}

func (r *Registry) Domain(name string) (string, bool) {
	r.mu.RLock()
	t := r.t
	r.mu.RUnlock()
	labels := strings.Split(strings.ToLower(strings.TrimSuffix(name, ".")), ".")
	for i := range labels {
		if u, ok := t.dns[strings.Join(labels[i:], ".")]; ok {
			return u, true
		}
	}
	return "", false
}

func (r *Registry) IP(p netip.Prefix) (string, bool) {
	r.mu.RLock()
	t := r.t
	r.mu.RUnlock()
	addr := p.Addr()
	for _, e := range t.ip {
		if e.prefix.Bits() <= p.Bits() && e.prefix.Contains(addr) {
			return e.url, true
		}
	}
	return "", false
}

func (r *Registry) Refresh(ctx context.Context, get Getter) error {
	var raw [3][]byte
	for i, name := range []string{"dns", "ipv4", "ipv6"} {
		b, err := get(ctx, baseURL+name+".json")
		if err != nil {
			return fmt.Errorf("fetch %s: %w", name, err)
		}
		raw[i] = b
	}
	t, err := parse(raw[0], raw[1], raw[2])
	if err != nil {
		return err
	}
	r.mu.Lock()
	r.t = t
	r.mu.Unlock()
	return nil
}

func (r *Registry) Run(ctx context.Context, get Getter, interval time.Duration) {
	ticker := time.NewTicker(interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			rctx, cancel := context.WithTimeout(ctx, time.Minute)
			err := r.Refresh(rctx, get)
			cancel()
			if err != nil {
				log.Printf("bootstrap refresh: %v", err)
			}
		}
	}
}

func parse(dnsRaw, v4Raw, v6Raw []byte) (*tables, error) {
	t := &tables{dns: map[string]string{}}
	var doc document
	if err := json.Unmarshal(dnsRaw, &doc); err != nil {
		return nil, fmt.Errorf("dns bootstrap: %w", err)
	}
	for _, svc := range doc.Services {
		if len(svc) != 2 {
			continue
		}
		u := pickURL(svc[1])
		if u == "" {
			continue
		}
		for _, tld := range svc[0] {
			t.dns[strings.ToLower(tld)] = u
		}
	}
	if len(t.dns) == 0 {
		return nil, errors.New("dns bootstrap is empty")
	}
	for _, raw := range [][]byte{v4Raw, v6Raw} {
		var d document
		if err := json.Unmarshal(raw, &d); err != nil {
			return nil, fmt.Errorf("ip bootstrap: %w", err)
		}
		for _, svc := range d.Services {
			if len(svc) != 2 {
				continue
			}
			u := pickURL(svc[1])
			if u == "" {
				continue
			}
			for _, s := range svc[0] {
				p, err := netip.ParsePrefix(s)
				if err != nil {
					continue
				}
				t.ip = append(t.ip, ipEntry{prefix: p.Masked(), url: u})
			}
		}
	}
	if len(t.ip) == 0 {
		return nil, errors.New("ip bootstrap is empty")
	}
	sort.SliceStable(t.ip, func(i, j int) bool { return t.ip[i].prefix.Bits() > t.ip[j].prefix.Bits() })
	return t, nil
}

func pickURL(urls []string) string {
	for _, u := range urls {
		if strings.HasPrefix(u, "https://") {
			if !strings.HasSuffix(u, "/") {
				u += "/"
			}
			return u
		}
	}
	return ""
}
