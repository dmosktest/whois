package lookup

import (
	"sync"
	"time"
)

const (
	cacheTTL        = 10 * time.Minute
	cacheMaxEntries = 5000
)

type cacheEntry struct {
	resp     *Response
	notFound bool
	expires  time.Time
}

type cache struct {
	mu    sync.Mutex
	items map[string]cacheEntry
}

func newCache() *cache {
	return &cache{items: map[string]cacheEntry{}}
}

func (c *cache) get(key string, now time.Time) (cacheEntry, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	e, ok := c.items[key]
	if !ok {
		return cacheEntry{}, false
	}
	if !now.Before(e.expires) {
		delete(c.items, key)
		return cacheEntry{}, false
	}
	return e, true
}

func (c *cache) put(key string, e cacheEntry, now time.Time) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if len(c.items) >= cacheMaxEntries {
		for k, v := range c.items {
			if !now.Before(v.expires) {
				delete(c.items, k)
			}
		}
		for k := range c.items {
			if len(c.items) < cacheMaxEntries {
				break
			}
			delete(c.items, k)
		}
	}
	e.expires = now.Add(cacheTTL)
	c.items[key] = e
}
