package normalize

import "testing"

func TestParseDomains(t *testing.T) {
	cases := []struct{ in, want string }{
		{"example.com", "example.com"},
		{"  EXAMPLE.com. ", "example.com"},
		{"https://www.Example.com/path?q=1", "example.com"},
		{"user.github.io", "github.io"},
		{"a.b.user.github.io", "github.io"},
		{"foo.blogspot.com", "blogspot.com"},
		{"www.example.co.uk", "example.co.uk"},
		{"http://user:pw@sub.example.org:8080/x", "example.org"},
		{"пример.рф", "xn--e1afmkfd.xn--p1ai"},
		{"www.пример.рф", "xn--e1afmkfd.xn--p1ai"},
	}
	for _, c := range cases {
		got, err := Parse(c.in)
		if err != nil {
			t.Errorf("Parse(%q): %v", c.in, err)
			continue
		}
		if got.Type != TypeDomain || got.Normalized != c.want {
			t.Errorf("Parse(%q) = %s %q, want %q", c.in, got.Type, got.Normalized, c.want)
		}
	}
}

func TestParseIPs(t *testing.T) {
	cases := []struct{ in, want string }{
		{"8.8.8.8", "8.8.8.8"},
		{"2606:4700:4700::1111", "2606:4700:4700::1111"},
		{"https://8.8.8.8/x", "8.8.8.8"},
		{"8.8.4.0/24", "8.8.4.0/24"},
		{"8.8.4.7/24", "8.8.4.0/24"},
		{"[2606:4700::1]:443", "2606:4700::1"},
		{"::ffff:8.8.8.8", "8.8.8.8"},
	}
	for _, c := range cases {
		got, err := Parse(c.in)
		if err != nil {
			t.Errorf("Parse(%q): %v", c.in, err)
			continue
		}
		if got.Type != TypeIP || got.Normalized != c.want {
			t.Errorf("Parse(%q) = %s %q, want %q", c.in, got.Type, got.Normalized, c.want)
		}
	}
}

func TestParseErrors(t *testing.T) {
	cases := []struct{ in, code string }{
		{"", "invalid_query"},
		{"   ", "invalid_query"},
		{"10.0.0.1", "invalid_query"},
		{"192.168.1.1", "invalid_query"},
		{"127.0.0.1", "invalid_query"},
		{"169.254.169.254", "invalid_query"},
		{"100.64.0.1", "invalid_query"},
		{"::1", "invalid_query"},
		{"fd00::1", "invalid_query"},
		{"fe80::1", "invalid_query"},
		{"::ffff:10.0.0.1", "invalid_query"},
		{"10.0.0.0/8", "invalid_query"},
		{"192.168.0.0/16", "invalid_query"},
		{"8.8.8.8/33", "invalid_query"},
		{"com", "invalid_query"},
		{"co.uk", "invalid_query"},
		{"localhost", "invalid_query"},
		{"exa_mple.com", "invalid_query"},
		{"a..com", "invalid_query"},
		{"ftp://example.com", "invalid_query"},
		{"1.2.3.example.123", "invalid_query"},
		{"AS15169", "unsupported_type"},
	}
	for _, c := range cases {
		_, err := Parse(c.in)
		e, ok := err.(*Error)
		if !ok || e.Code != c.code {
			t.Errorf("Parse(%q) err = %v, want %s", c.in, err, c.code)
		}
	}
}
