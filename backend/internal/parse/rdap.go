package parse

import (
	"strconv"
	"strings"
)

const (
	maxNotices      = 20
	maxNoticeLines  = 10
	maxNoticeLen    = 2000
	maxEntityDepth  = 3
	maxEntitiesList = 50
)

type RDAPResult struct {
	Summary  Summary
	Entities []Entity
	Notices  []Notice
	Warnings []string
	Port43   string
}

func RDAP(obj map[string]any) RDAPResult {
	class := str(obj, "objectClassName")
	s := NewSummary(class)
	res := RDAPResult{Entities: []Entity{}, Notices: []Notice{}, Warnings: []string{}}
	redacted := isRedactedList(obj["redacted"]) || remarksRedacted(obj)

	s.Handle = str(obj, "handle")
	s.LDHName = str(obj, "ldhName")
	s.UnicodeName = str(obj, "unicodeName")
	res.Port43 = str(obj, "port43")

	s.Statuses = append(s.Statuses, strList(obj["status"])...)

	for _, ev := range objList(obj["events"]) {
		date := str(ev, "eventDate")
		switch strings.ToLower(str(ev, "eventAction")) {
		case "registration":
			if s.Created == "" {
				s.Created = date
			}
		case "last changed":
			if s.Updated == "" {
				s.Updated = date
			}
		case "expiration":
			if s.Expires == "" {
				s.Expires = date
			}
		}
	}

	for _, ns := range objList(obj["nameservers"]) {
		if n := strings.ToLower(strings.TrimSuffix(str(ns, "ldhName"), ".")); n != "" {
			s.Nameservers = append(s.Nameservers, n)
		}
	}

	if sd, ok := obj["secureDNS"].(map[string]any); ok {
		if v, ok := sd["delegationSigned"].(bool); ok {
			s.DNSSEC = &v
		}
	}

	if class == "ip network" {
		n := &Network{
			Start:        str(obj, "startAddress"),
			End:          str(obj, "endAddress"),
			Name:         str(obj, "name"),
			Country:      str(obj, "country"),
			ParentHandle: str(obj, "parentHandle"),
		}
		for _, c := range objList(obj["cidr0_cidrs"]) {
			p := str(c, "v4prefix")
			if p == "" {
				p = str(c, "v6prefix")
			}
			if l, ok := c["length"].(float64); ok && p != "" {
				n.CIDR = p + "/" + strconv.Itoa(int(l))
				break
			}
		}
		if n.Start != "" || n.End != "" || n.CIDR != "" {
			s.Network = n
		}
	}

	var flat []Entity
	walkEntities(objList(obj["entities"]), 0, &flat, &redacted)
	for _, e := range flat {
		for _, r := range e.Roles {
			switch r {
			case "registrar":
				if s.Registrar == "" {
					s.Registrar = firstNonEmpty(e.Name, e.Org)
				}
			case "registrant":
				if s.RegistrantOrg == "" {
					s.RegistrantOrg = firstNonEmpty(e.Org, e.Name)
				}
			}
		}
	}
	s.RegistrarIANAID = registrarIANAID(objList(obj["entities"]), 0)

	for _, e := range flat {
		if len(res.Entities) >= maxEntitiesList {
			break
		}
		if len(e.Roles) > 0 || e.Handle != "" {
			res.Entities = append(res.Entities, e)
		}
	}

	for _, n := range objList(obj["notices"]) {
		if len(res.Notices) >= maxNotices {
			break
		}
		notice := Notice{Title: str(n, "title"), Description: []string{}}
		for _, d := range strList(n["description"]) {
			if len(notice.Description) >= maxNoticeLines {
				break
			}
			if len(d) > maxNoticeLen {
				d = d[:maxNoticeLen]
			}
			notice.Description = append(notice.Description, d)
		}
		if notice.Title != "" || len(notice.Description) > 0 {
			res.Notices = append(res.Notices, notice)
		}
	}

	s.Redacted = redacted
	if redacted {
		res.Warnings = append(res.Warnings, WarnFieldsRedacted)
	}
	res.Summary = s
	return res
}

func walkEntities(list []map[string]any, depth int, out *[]Entity, redacted *bool) {
	if depth >= maxEntityDepth {
		return
	}
	for _, e := range list {
		if remarksRedacted(e) || isRedactedList(e["redacted"]) {
			*redacted = true
		}
		ent := Entity{Roles: strList(e["roles"]), Handle: str(e, "handle")}
		if ent.Roles == nil {
			ent.Roles = []string{}
		}
		ent.Name = vcardValue(e, "fn")
		ent.Org = vcardValue(e, "org")
		if looksRedacted(ent.Name) {
			ent.Name = ""
			*redacted = true
		}
		if looksRedacted(ent.Org) {
			ent.Org = ""
			*redacted = true
		}
		*out = append(*out, ent)
		walkEntities(objList(e["entities"]), depth+1, out, redacted)
	}
}

func registrarIANAID(list []map[string]any, depth int) string {
	if depth >= maxEntityDepth {
		return ""
	}
	for _, e := range list {
		for _, r := range strList(e["roles"]) {
			if r != "registrar" {
				continue
			}
			for _, p := range objList(e["publicIds"]) {
				if strings.Contains(strings.ToLower(str(p, "type")), "iana registrar id") {
					if id := str(p, "identifier"); id != "" {
						return id
					}
				}
			}
		}
		if id := registrarIANAID(objList(e["entities"]), depth+1); id != "" {
			return id
		}
	}
	return ""
}

func vcardValue(e map[string]any, field string) string {
	arr, ok := e["vcardArray"].([]any)
	if !ok || len(arr) < 2 {
		return ""
	}
	props, ok := arr[1].([]any)
	if !ok {
		return ""
	}
	for _, p := range props {
		prop, ok := p.([]any)
		if !ok || len(prop) < 4 {
			continue
		}
		if name, _ := prop[0].(string); name != field {
			continue
		}
		switch v := prop[3].(type) {
		case string:
			if t := strings.TrimSpace(v); t != "" {
				return t
			}
		case []any:
			for _, item := range v {
				if sv, ok := item.(string); ok && strings.TrimSpace(sv) != "" {
					return strings.TrimSpace(sv)
				}
			}
		}
	}
	return ""
}

func remarksRedacted(obj map[string]any) bool {
	for _, r := range objList(obj["remarks"]) {
		text := strings.ToLower(str(r, "title") + " " + str(r, "type") + " " + strings.Join(strList(r["description"]), " "))
		if strings.Contains(text, "redact") {
			return true
		}
	}
	return false
}

func isRedactedList(v any) bool {
	l, ok := v.([]any)
	return ok && len(l) > 0
}

func looksRedacted(s string) bool {
	return strings.Contains(strings.ToLower(s), "redacted")
}

func str(m map[string]any, k string) string {
	s, _ := m[k].(string)
	return strings.TrimSpace(s)
}

func strList(v any) []string {
	l, ok := v.([]any)
	if !ok {
		return nil
	}
	var out []string
	for _, x := range l {
		if s, ok := x.(string); ok && strings.TrimSpace(s) != "" {
			out = append(out, strings.TrimSpace(s))
		}
	}
	return out
}

func objList(v any) []map[string]any {
	l, ok := v.([]any)
	if !ok {
		return nil
	}
	out := make([]map[string]any, 0, len(l))
	for _, x := range l {
		if m, ok := x.(map[string]any); ok {
			out = append(out, m)
		}
	}
	return out
}

func firstNonEmpty(vals ...string) string {
	for _, v := range vals {
		if v != "" {
			return v
		}
	}
	return ""
}
