package main

import (
	"context"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"whois/internal/api"
	"whois/internal/bootstrap"
	"whois/internal/lookup"
	"whois/internal/rdap"
	"whois/internal/ssrf"
	"whois/internal/whois43"
)

func main() {
	port := env("PORT", "8080")

	boot, err := bootstrap.Embedded()
	if err != nil {
		log.Fatalf("bootstrap: %v", err)
	}

	dialer := ssrf.NewDialer()
	rdapClient := rdap.NewClient(dialer)
	whoisClient := whois43.NewClient(dialer)
	engine := lookup.NewEngine(boot, rdapClient, whoisClient)

	ctx, stopCtx := context.WithCancel(context.Background())
	defer stopCtx()
	go boot.Run(ctx, bootstrapGetter(rdapClient), bootstrap.RefreshInterval)

	srv := api.New(engine)
	httpSrv := &http.Server{
		Addr:              ":" + port,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
		WriteTimeout:      30 * time.Second,
	}

	go func() {
		log.Printf("whois-api listening on %s", httpSrv.Addr)
		if err := httpSrv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("listen: %v", err)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop
	stopCtx()
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	_ = httpSrv.Shutdown(shutdownCtx)
}

func bootstrapGetter(c *rdap.Client) bootstrap.Getter {
	return func(ctx context.Context, url string) ([]byte, error) {
		req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
		if err != nil {
			return nil, err
		}
		resp, err := c.HTTP.Do(req)
		if err != nil {
			return nil, err
		}
		defer resp.Body.Close()
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("unexpected status %d", resp.StatusCode)
		}
		return io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	}
}

func env(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return def
}
