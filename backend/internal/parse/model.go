package parse

const (
	WarnFieldsRedacted  = "fields_redacted"
	WarnRDAPUnavailable = "rdap_unavailable"
	WarnWhoisFallback   = "whois_fallback"
	WarnPartialData     = "partial_data"
	WarnBootstrapMiss   = "bootstrap_miss"

	KindDomain = "domain"
	KindIP     = "ip"
)

type Network struct {
	Start        string `json:"start"`
	End          string `json:"end"`
	CIDR         string `json:"cidr,omitempty"`
	Name         string `json:"name,omitempty"`
	Country      string `json:"country,omitempty"`
	ParentHandle string `json:"parent_handle,omitempty"`
}

type Summary struct {
	ObjectClass     string   `json:"object_class"`
	Handle          string   `json:"handle,omitempty"`
	LDHName         string   `json:"ldh_name,omitempty"`
	UnicodeName     string   `json:"unicode_name,omitempty"`
	Registrar       string   `json:"registrar,omitempty"`
	RegistrarIANAID string   `json:"registrar_iana_id,omitempty"`
	Statuses        []string `json:"statuses"`
	Created         string   `json:"created,omitempty"`
	Updated         string   `json:"updated,omitempty"`
	Expires         string   `json:"expires,omitempty"`
	Nameservers     []string `json:"nameservers"`
	DNSSEC          *bool    `json:"dnssec"`
	RegistrantOrg   string   `json:"registrant_org,omitempty"`
	Redacted        bool     `json:"redacted"`
	Network         *Network `json:"network,omitempty"`
}

type Entity struct {
	Roles  []string `json:"roles"`
	Handle string   `json:"handle,omitempty"`
	Name   string   `json:"name,omitempty"`
	Org    string   `json:"org,omitempty"`
}

type Notice struct {
	Title       string   `json:"title,omitempty"`
	Description []string `json:"description"`
}

func NewSummary(objectClass string) Summary {
	return Summary{ObjectClass: objectClass, Statuses: []string{}, Nameservers: []string{}}
}

func (s Summary) HasCard() bool {
	if s.Handle != "" || s.Registrar != "" || s.Created != "" || s.Updated != "" || s.Expires != "" || len(s.Nameservers) > 0 {
		return true
	}
	return s.Network != nil && (s.Network.Start != "" || s.Network.End != "" || s.Network.CIDR != "")
}
