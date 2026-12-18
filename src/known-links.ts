/** Curated links for well-known registrars and DNS operators. Unknown → null. */

const REGISTRAR_BY_IANA: Record<string, string> = {
  "2": "https://www.networksolutions.com/",
  "48": "https://www.enom.com/",
  "69": "https://www.tucows.com/",
  "81": "https://www.gandi.net/",
  "146": "https://www.godaddy.com/",
  "292": "https://www.markmonitor.com/",
  "299": "https://www.cscdbs.com/",
  "376": "https://www.iana.org/",
  "420": "https://www.wildwestdomains.com/",
  "433": "https://www.ovhcloud.com/",
  "468": "https://registrar.amazon.com/",
  "472": "https://www.dynadot.com/",
  "625": "https://www.name.com/",
  "895": "https://domains.google/",
  "1007": "https://www.hover.com/",
  "1068": "https://www.namecheap.com/",
  "1326": "https://domains.squarespace.com/",
  "1416": "https://www.hostinger.com/",
  "1443": "https://www.ionos.com/",
  "1606": "https://www.reg.ru/",
  "1636": "https://www.beget.com/",
  "1861": "https://porkbun.com/",
  "1910": "https://www.cloudflare.com/products/registrar/",
  "1923": "https://www.timeweb.ru/",
  "2287": "https://nic.ru/",
};

const REGISTRAR_BY_NAME: Array<{ re: RegExp; url: string }> = [
  { re: /\bcloudflare\b/i, url: "https://www.cloudflare.com/products/registrar/" },
  { re: /\bgodaddy\b/i, url: "https://www.godaddy.com/" },
  { re: /\bnamecheap\b/i, url: "https://www.namecheap.com/" },
  { re: /\bporkbun\b/i, url: "https://porkbun.com/" },
  { re: /\bgandi\b/i, url: "https://www.gandi.net/" },
  { re: /\bovh\b/i, url: "https://www.ovhcloud.com/" },
  { re: /\bamazon\b|\baws\b/i, url: "https://registrar.amazon.com/" },
  { re: /\bgoogle\b/i, url: "https://domains.google/" },
  { re: /\bsquarespace\b/i, url: "https://domains.squarespace.com/" },
  { re: /\bname\.com\b/i, url: "https://www.name.com/" },
  { re: /\bdynadot\b/i, url: "https://www.dynadot.com/" },
  { re: /\bhover\b/i, url: "https://www.hover.com/" },
  { re: /\bhostinger\b/i, url: "https://www.hostinger.com/" },
  { re: /\bionos\b|\b1&1\b|\b1and1\b/i, url: "https://www.ionos.com/" },
  { re: /\bmarkmonitor\b/i, url: "https://www.markmonitor.com/" },
  { re: /\bnetwork\s*solutions\b/i, url: "https://www.networksolutions.com/" },
  { re: /\btucows\b/i, url: "https://www.tucows.com/" },
  { re: /\benom\b/i, url: "https://www.enom.com/" },
  { re: /\breg\.ru\b|\bregru\b/i, url: "https://www.reg.ru/" },
  { re: /\bbeget\b/i, url: "https://www.beget.com/" },
  { re: /\btimeweb\b/i, url: "https://www.timeweb.ru/" },
  { re: /\bnic\.ru\b|\bru-center\b|\bру-центр\b/i, url: "https://nic.ru/" },
  { re: /\biana\b/i, url: "https://www.iana.org/" },
];

const NS_BY_SUFFIX: Array<{ suffix: string; url: string }> = [
  { suffix: "registrar-servers.com", url: "https://www.namecheap.com/" },
  { suffix: "domaincontrol.com", url: "https://www.godaddy.com/" },
  { suffix: "googledomains.com", url: "https://domains.google/" },
  { suffix: "cloudflare.com", url: "https://www.cloudflare.com/" },
  { suffix: "awsdns.org", url: "https://aws.amazon.com/route53/" },
  { suffix: "awsdns.co.uk", url: "https://aws.amazon.com/route53/" },
  { suffix: "awsdns.com", url: "https://aws.amazon.com/route53/" },
  { suffix: "awsdns.net", url: "https://aws.amazon.com/route53/" },
  { suffix: "azure-dns.com", url: "https://azure.microsoft.com/products/dns/" },
  { suffix: "azure-dns.net", url: "https://azure.microsoft.com/products/dns/" },
  { suffix: "azure-dns.org", url: "https://azure.microsoft.com/products/dns/" },
  { suffix: "azure-dns.info", url: "https://azure.microsoft.com/products/dns/" },
  { suffix: "nsone.net", url: "https://ns1.com/" },
  { suffix: "dnsimple.com", url: "https://dnsimple.com/" },
  { suffix: "digitalocean.com", url: "https://www.digitalocean.com/" },
  { suffix: "ultradns.com", url: "https://www.digicert.com/tls-ssl/ultradns" },
  { suffix: "ultradns.net", url: "https://www.digicert.com/tls-ssl/ultradns" },
  { suffix: "ultradns.org", url: "https://www.digicert.com/tls-ssl/ultradns" },
  { suffix: "ultradns.biz", url: "https://www.digicert.com/tls-ssl/ultradns" },
  { suffix: "worldnic.com", url: "https://www.networksolutions.com/" },
  { suffix: "name-services.com", url: "https://www.enom.com/" },
  { suffix: "dnsowl.com", url: "https://porkbun.com/" },
  { suffix: "hetzner.com", url: "https://www.hetzner.com/" },
  { suffix: "your-server.de", url: "https://www.hetzner.com/" },
  { suffix: "reg.ru", url: "https://www.reg.ru/" },
  { suffix: "beget.com", url: "https://www.beget.com/" },
  { suffix: "beget.ru", url: "https://www.beget.com/" },
  { suffix: "timeweb.ru", url: "https://www.timeweb.ru/" },
  { suffix: "nic.ru", url: "https://nic.ru/" },
  { suffix: "hostinger.com", url: "https://www.hostinger.com/" },
  { suffix: "gandi.net", url: "https://www.gandi.net/" },
  { suffix: "ovh.net", url: "https://www.ovhcloud.com/" },
];

export function registrarSiteUrl(name?: string, ianaId?: string): string | null {
  const id = ianaId?.trim();
  if (id && REGISTRAR_BY_IANA[id]) return REGISTRAR_BY_IANA[id];
  const n = name?.trim() ?? "";
  if (!n) return null;
  for (const row of REGISTRAR_BY_NAME) {
    if (row.re.test(n)) return row.url;
  }
  return null;
}

export function nameserverSiteUrl(host: string): string | null {
  const h = host.trim().toLowerCase().replace(/\.$/, "");
  if (!h) return null;
  if (h.includes(".awsdns-") || /(^|\.)awsdns\./.test(h)) {
    return "https://aws.amazon.com/route53/";
  }
  for (const row of NS_BY_SUFFIX) {
    if (h === row.suffix || h.endsWith(`.${row.suffix}`)) return row.url;
  }
  return null;
}
