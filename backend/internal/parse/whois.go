package parse

import (
	"net/netip"
	"regexp"
	"strings"
)

var (
	notFoundRe = regexp.MustCompile(`(?im)(^|[\s%>])(no match( for| found)?|not found|no entries found|no data found|no object found|nothing found|domain not found|no such domain|status:\s*(free|available))\b`)
	hostRe     = regexp.MustCompile(`^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$`)
)

func ValidHost(h string) bool {
	if len(h) > 253 || !hostRe.MatchString(h) {
		return false
	}
	last := h[strings.LastIndexByte(h, '.')+1:]
	return strings.Trim(last, "0123456789") != ""
}

func Whois(text, kind string) (Summary, bool) {
	class := "domain"
	if kind == KindIP {
		class = "ip network"
	}
	s := NewSummary(class)
	var found bool
	nsSeen := map[string]bool{}
	inNS := false

	addNS := func(v string) {
		f := strings.Fields(v)
		if len(f) == 0 {
			return
		}
		n := strings.ToLower(strings.TrimSuffix(f[0], "."))
		if n == "" || nsSeen[n] {
			return
		}
		nsSeen[n] = true
		s.Nameservers = append(s.Nameservers, n)
		found = true
	}
	setOnce := func(dst *string, v string) {
		if *dst == "" && v != "" {
			*dst = v
			found = true
		}
	}
	network := func() *Network {
		if s.Network == nil {
			s.Network = &Network{}
		}
		return s.Network
	}

	for _, line := range strings.Split(strings.ReplaceAll(text, "\r\n", "\n"), "\n") {
		t := strings.TrimSpace(line)
		if t == "" {
			inNS = false
			continue
		}
		if t[0] == '%' || t[0] == '#' || t[0] == '>' {
			continue
		}
		if inNS && !strings.Contains(t, ":") {
			addNS(t)
			continue
		}
		inNS = false
		k, v, ok := strings.Cut(t, ":")
		if !ok {
			continue
		}
		key := strings.ToLower(strings.TrimSpace(k))
		val := strings.TrimSpace(v)
		if looksRedacted(val) {
			s.Redacted = true
			continue
		}
		if val == "" && !isNSKey(key) {
			continue
		}
		switch key {
		case "registrar", "sponsoring registrar", "registrar name", "sponsored by", "registrar organization", "registrar organisation":
			setOnce(&s.Registrar, val)
		case "registrar iana id":
			setOnce(&s.RegistrarIANAID, val)
		case "creation date", "created", "created on", "created date", "registered", "registered on", "registration date", "domain registration date", "domain create date":
			setOnce(&s.Created, val)
		case "registry expiry date", "expiry date", "expiration date", "expires", "expires on", "expire", "paid-till", "registrar registration expiration date", "registry expiration date", "domain expiration date":
			setOnce(&s.Expires, val)
		case "updated date", "last updated", "last update", "last modified", "last-modified", "modified", "changed":
			setOnce(&s.Updated, val)
		case "name server", "name servers", "nserver", "nameserver", "nameservers":
			if val == "" {
				inNS = true
			} else {
				addNS(val)
			}
		case "domain status", "status", "state":
			addStatuses(&s, val, kind)
		case "domain name":
			if s.LDHName == "" {
				s.LDHName = strings.ToLower(strings.TrimSuffix(val, "."))
			}
		case "registry domain id", "nethandle":
			setOnce(&s.Handle, val)
		case "dnssec":
			switch strings.ToLower(val) {
			case "signeddelegation", "signed", "yes":
				yes := true
				s.DNSSEC = &yes
			case "unsigned", "no":
				no := false
				s.DNSSEC = &no
			}
		case "registrant organization", "registrant organisation", "orgname", "org-name", "organization", "organisation", "owner":
			setOnce(&s.RegistrantOrg, val)
		case "org":
			if kind == KindDomain {
				setOnce(&s.RegistrantOrg, val)
			}
		case "netname", "net-name":
			if kind == KindIP {
				setOnce(&network().Name, val)
			}
		case "cidr":
			if kind == KindIP {
				first, _, _ := strings.Cut(val, ",")
				setOnce(&network().CIDR, strings.TrimSpace(first))
			}
		case "country":
			if kind == KindIP {
				setOnce(&network().Country, val)
			}
		case "parent", "parent handle":
			if kind == KindIP {
				setOnce(&network().ParentHandle, val)
			}
		case "inetnum", "inet6num", "netrange":
			if kind == KindIP {
				applyRange(network(), val)
				found = true
			}
		}
	}
	if s.Network != nil && s.Network.Start == "" && s.Network.End == "" && s.Network.CIDR == "" {
		s.Network = nil
	}
	if s.Network != nil && s.Network.CIDR != "" && s.Network.Start == "" {
		if p, err := netip.ParsePrefix(s.Network.CIDR); err == nil {
			s.Network.Start, s.Network.End = PrefixRange(p)
		}
	}
	return s, found
}

func isNSKey(k string) bool {
	switch k {
	case "name server", "name servers", "nserver", "nameserver", "nameservers":
		return true
	}
	return false
}

func addStatuses(s *Summary, val, kind string) {
	if kind == KindIP {
		s.Statuses = append(s.Statuses, val)
		return
	}
	for _, part := range strings.Split(val, ",") {
		if f := strings.Fields(part); len(f) > 0 {
			s.Statuses = append(s.Statuses, f[0])
		}
	}
}

func applyRange(n *Network, val string) {
	if strings.Contains(val, "/") {
		if n.CIDR == "" {
			n.CIDR = val
		}
		return
	}
	a, b, ok := strings.Cut(val, " - ")
	if !ok {
		return
	}
	if n.Start == "" {
		n.Start = strings.TrimSpace(a)
		n.End = strings.TrimSpace(b)
	}
}

func PrefixRange(p netip.Prefix) (start, end string) {
	p = p.Masked()
	b := p.Addr().AsSlice()
	for i := p.Bits(); i < len(b)*8; i++ {
		b[i/8] |= 0x80 >> (i % 8)
	}
	last, _ := netip.AddrFromSlice(b)
	return p.Addr().String(), last.String()
}

func NotFound(text string) bool {
	if !notFoundRe.MatchString(text) {
		return false
	}
	s, _ := Whois(text, KindDomain)
	return s.Registrar == "" && s.Created == "" && s.Expires == "" && len(s.Nameservers) == 0
}

var referralKeys = map[string]bool{
	"registrar whois server": true,
	"whois server":           true,
	"refer":                  true,
	"whois":                  true,
	"referralserver":         true,
}

func ReferralHost(text string) string {
	for _, line := range strings.Split(text, "\n") {
		k, v, ok := strings.Cut(strings.TrimSpace(line), ":")
		if !ok || !referralKeys[strings.ToLower(strings.TrimSpace(k))] {
			continue
		}
		v = strings.ToLower(strings.TrimSpace(v))
		v = strings.TrimPrefix(v, "whois://")
		if i := strings.IndexAny(v, "/:"); i >= 0 {
			v = v[:i]
		}
		if ValidHost(v) {
			return v
		}
	}
	return ""
}
