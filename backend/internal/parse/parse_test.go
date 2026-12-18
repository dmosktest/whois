package parse

import (
	"encoding/json"
	"testing"
)

const verisignText = `   Domain Name: EXAMPLE.COM
   Registry Domain ID: 2336799_DOMAIN_COM-VRSN
   Registrar WHOIS Server: whois.iana.org
   Updated Date: 2024-08-14T07:01:34Z
   Creation Date: 1995-08-14T04:00:00Z
   Registry Expiry Date: 2025-08-13T04:00:00Z
   Registrar: RESERVED-Internet Assigned Numbers Authority
   Registrar IANA ID: 376
   Domain Status: clientDeleteProhibited https://icann.org/epp#clientDeleteProhibited
   Domain Status: clientTransferProhibited https://icann.org/epp#clientTransferProhibited
   Name Server: A.IANA-SERVERS.NET
   Name Server: B.IANA-SERVERS.NET
   DNSSEC: signedDelegation
>>> Last update of whois database: 2024-10-01T00:00:00Z <<<
`

func TestWhoisRegistrarKeys(t *testing.T) {
	s, found := Whois(verisignText, KindDomain)
	if !found {
		t.Fatal("expected found")
	}
	if s.Registrar != "RESERVED-Internet Assigned Numbers Authority" {
		t.Errorf("registrar = %q", s.Registrar)
	}
	if s.RegistrarIANAID != "376" {
		t.Errorf("iana id = %q", s.RegistrarIANAID)
	}
	if s.Created != "1995-08-14T04:00:00Z" || s.Expires != "2025-08-13T04:00:00Z" || s.Updated != "2024-08-14T07:01:34Z" {
		t.Errorf("dates = %q %q %q", s.Created, s.Expires, s.Updated)
	}
	if len(s.Nameservers) != 2 || s.Nameservers[0] != "a.iana-servers.net" {
		t.Errorf("ns = %v", s.Nameservers)
	}
	if len(s.Statuses) != 2 || s.Statuses[0] != "clientDeleteProhibited" {
		t.Errorf("statuses = %v", s.Statuses)
	}
	if s.DNSSEC == nil || !*s.DNSSEC {
		t.Errorf("dnssec = %v", s.DNSSEC)
	}
	if s.Handle != "2336799_DOMAIN_COM-VRSN" {
		t.Errorf("handle = %q", s.Handle)
	}
}

func TestWhoisNotFound(t *testing.T) {
	cases := []string{
		"No match for \"EXAMPLE-NOPE.COM\".\n>>> Last update of whois database <<<\n",
		"%ERROR:101: no entries found\n",
		"No entries found for the selected source(s).\n",
		"Domain: nope.de\nStatus: free\n",
		"NOT FOUND\n",
	}
	for _, c := range cases {
		if !NotFound(c) {
			t.Errorf("expected not found: %q", c)
		}
	}
	if NotFound(verisignText) {
		t.Error("registered domain must not be not-found")
	}
}

func TestWhoisMultilineNameServers(t *testing.T) {
	s, found := Whois("Domain Name: x.example\nRegistrar: Test Registrar\nName Servers:\n   ns1.x.example\n   NS2.x.example.\n\nOther: y\n", KindDomain)
	if !found || len(s.Nameservers) != 2 || s.Nameservers[1] != "ns2.x.example" {
		t.Fatalf("found=%v ns=%v", found, s.Nameservers)
	}
}

func TestWhoisNothingRecognized(t *testing.T) {
	_, found := Whois("Welcome to the registry.\nSomething: else\n", KindDomain)
	if found {
		t.Fatal("expected nothing recognized")
	}
}

func TestWhoisRedacted(t *testing.T) {
	s, found := Whois("Registrar: R\nRegistrant Organization: REDACTED FOR PRIVACY\n", KindDomain)
	if !found || !s.Redacted || s.RegistrantOrg != "" {
		t.Fatalf("found=%v redacted=%v org=%q", found, s.Redacted, s.RegistrantOrg)
	}
}

func TestWhoisIP(t *testing.T) {
	s, found := Whois("NetRange:       8.8.8.0 - 8.8.8.255\nCIDR:           8.8.8.0/24\nNetName:        LVLT-GOGL-8-8-8\nNetHandle:      NET-8-8-8-0-2\nOrgName:        Google LLC\nCountry:        US\n", KindIP)
	if !found || s.Network == nil {
		t.Fatalf("found=%v", found)
	}
	if s.Network.Start != "8.8.8.0" || s.Network.End != "8.8.8.255" || s.Network.CIDR != "8.8.8.0/24" || s.Network.Name != "LVLT-GOGL-8-8-8" || s.RegistrantOrg != "Google LLC" {
		t.Errorf("network = %+v org=%q", s.Network, s.RegistrantOrg)
	}
}

func TestReferralHost(t *testing.T) {
	cases := map[string]string{
		"refer:        whois.verisign-grs.com\n":             "whois.verisign-grs.com",
		"Registrar WHOIS Server: whois.markmonitor.com\n":    "whois.markmonitor.com",
		"ReferralServer: whois://whois.ripe.net:43\n":        "whois.ripe.net",
		"Registrar WHOIS Server: http://x.example\n":         "",
		"Registrar WHOIS Server:\n":                          "",
		"Domain Name: example.com\n":                         "",
		"whois:        whois.nic.io\nstatus:       ACTIVE\n": "whois.nic.io",
		"Registrar WHOIS Server: 10.0.0.1\n":                 "",
	}
	for in, want := range cases {
		if got := ReferralHost(in); got != want {
			t.Errorf("ReferralHost(%q) = %q, want %q", in, got, want)
		}
	}
}

const rdapDomain = `{
  "objectClassName": "domain",
  "handle": "2336799_DOMAIN_COM-VRSN",
  "ldhName": "EXAMPLE.COM",
  "status": ["client delete prohibited"],
  "events": [
    {"eventAction": "registration", "eventDate": "1995-08-14T04:00:00Z"},
    {"eventAction": "expiration", "eventDate": "2025-08-13T04:00:00Z"},
    {"eventAction": "last changed", "eventDate": "2024-08-14T07:01:34Z"}
  ],
  "nameservers": [{"ldhName": "A.IANA-SERVERS.NET"}],
  "secureDNS": {"delegationSigned": true},
  "entities": [
    {
      "roles": ["registrar"],
      "handle": "376",
      "publicIds": [{"type": "IANA Registrar ID", "identifier": "376"}],
      "vcardArray": ["vcard", [["version", {}, "text", "4.0"], ["fn", {}, "text", "RESERVED-Internet Assigned Numbers Authority"]]]
    },
    {
      "roles": ["registrant"],
      "vcardArray": ["vcard", [["fn", {}, "text", "REDACTED FOR PRIVACY"], ["org", {}, "text", "REDACTED FOR PRIVACY"]]]
    }
  ],
  "notices": [{"title": "Terms of Use", "description": ["Service subject to Terms of Use."]}]
}`

func TestRDAPDomain(t *testing.T) {
	var obj map[string]any
	if err := json.Unmarshal([]byte(rdapDomain), &obj); err != nil {
		t.Fatal(err)
	}
	r := RDAP(obj)
	s := r.Summary
	if s.ObjectClass != "domain" || s.Handle != "2336799_DOMAIN_COM-VRSN" {
		t.Errorf("summary = %+v", s)
	}
	if s.Registrar != "RESERVED-Internet Assigned Numbers Authority" || s.RegistrarIANAID != "376" {
		t.Errorf("registrar = %q %q", s.Registrar, s.RegistrarIANAID)
	}
	if s.Created == "" || s.Expires == "" || s.Updated == "" || len(s.Nameservers) != 1 || s.Nameservers[0] != "a.iana-servers.net" {
		t.Errorf("dates/ns = %+v", s)
	}
	if s.DNSSEC == nil || !*s.DNSSEC {
		t.Error("dnssec")
	}
	if !s.Redacted || s.RegistrantOrg != "" {
		t.Errorf("redacted=%v org=%q", s.Redacted, s.RegistrantOrg)
	}
	if len(r.Warnings) != 1 || r.Warnings[0] != WarnFieldsRedacted {
		t.Errorf("warnings = %v", r.Warnings)
	}
	if !s.HasCard() || len(r.Notices) != 1 || len(r.Entities) != 2 {
		t.Errorf("card=%v notices=%d entities=%d", s.HasCard(), len(r.Notices), len(r.Entities))
	}
}

func TestRDAPEmptyCard(t *testing.T) {
	r := RDAP(map[string]any{"objectClassName": "domain", "ldhName": "x.example"})
	if r.Summary.HasCard() {
		t.Fatal("card must be empty")
	}
}

func TestRDAPIPNetwork(t *testing.T) {
	var obj map[string]any
	raw := `{"objectClassName":"ip network","handle":"NET-8-8-8-0-2","startAddress":"8.8.8.0","endAddress":"8.8.8.255","name":"GOGL","country":"US","parentHandle":"NET-8-0-0-0-1","cidr0_cidrs":[{"v4prefix":"8.8.8.0","length":24}]}`
	if err := json.Unmarshal([]byte(raw), &obj); err != nil {
		t.Fatal(err)
	}
	s := RDAP(obj).Summary
	if s.Network == nil || s.Network.CIDR != "8.8.8.0/24" || s.Network.ParentHandle != "NET-8-0-0-0-1" || !s.HasCard() {
		t.Fatalf("network = %+v", s.Network)
	}
}
