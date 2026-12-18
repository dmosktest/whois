package rate

import (
	"sync"
	"time"
)

type entry struct {
	times  []time.Time
	window time.Duration
}

type Limiter struct {
	mu    sync.Mutex
	items map[string]*entry
	calls int
}

func New() *Limiter {
	return &Limiter{items: map[string]*entry{}}
}

func (l *Limiter) Allow(key string, max int, window time.Duration) (bool, time.Duration) {
	now := time.Now()
	l.mu.Lock()
	defer l.mu.Unlock()

	l.calls++
	if l.calls%512 == 0 {
		l.sweep(now)
	}

	e := l.items[key]
	if e == nil {
		e = &entry{window: window}
		l.items[key] = e
	}
	e.window = window
	e.prune(now)

	if len(e.times) >= max {
		retry := e.times[0].Add(window).Sub(now)
		if retry < time.Second {
			retry = time.Second
		}
		return false, retry
	}
	e.times = append(e.times, now)
	return true, 0
}

func (e *entry) prune(now time.Time) {
	cut := now.Add(-e.window)
	i := 0
	for i < len(e.times) && !e.times[i].After(cut) {
		i++
	}
	if i > 0 {
		e.times = append(e.times[:0], e.times[i:]...)
	}
}

func (l *Limiter) sweep(now time.Time) {
	for k, e := range l.items {
		e.prune(now)
		if len(e.times) == 0 {
			delete(l.items, k)
		}
	}
}
