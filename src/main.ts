import "./style.css";
import { ApiError, lookupWhois, type WhoisResponse } from "./api";
import { detectLocale, t } from "./i18n";
import { MESSAGE_KEYS, type MessageKey } from "./i18n-keys";
import { nameserverSiteUrl, registrarSiteUrl } from "./known-links";
import { registerServiceWorker } from "./register-sw";
import { isLocale, type Locale } from "./site-config";

const APP_VERSION = "1.0.0";
const HISTORY_KEY = "whois:recent";
const HISTORY_MAX = 8;

const NSLOOK_ORIGIN = "https://nslook.dmosk.net";

type AppState = {
  locale: Locale;
  busy: boolean;
  lastResult: WhoisResponse | null;
};

const state: AppState = {
  locale: "ru",
  busy: false,
  lastResult: null,
};
const KEY_SET: ReadonlySet<string> = new Set(MESSAGE_KEYS);

function byId<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function fmt(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (m, name: string) =>
    name in vars ? String(vars[name]) : m,
  );
}

function tr(key: MessageKey, vars?: Record<string, string | number>): string {
  return fmt(t(state.locale, key), vars);
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setFormError(message: string): void {
  const node = byId<HTMLElement>("form-error");
  node.textContent = message;
  node.hidden = !message;
}

const copyFlashTimers = new WeakMap<HTMLElement, number>();

function flashCopied(host: HTMLElement, ok: boolean): void {
  let tip = host.querySelector<HTMLElement>(".copy-flash");
  if (!tip) {
    tip = el("span", "copy-flash");
    host.append(tip);
  }
  tip.textContent = ok ? tr("copied") : tr("copyError");
  tip.classList.toggle("is-error", !ok);
  tip.hidden = false;
  const prev = copyFlashTimers.get(host);
  if (prev) window.clearTimeout(prev);
  const id = window.setTimeout(() => {
    tip!.hidden = true;
    tip!.textContent = "";
  }, 2000);
  copyFlashTimers.set(host, id);
}

async function copyText(text: string, host: HTMLElement): Promise<void> {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    flashCopied(host, true);
  } catch {
    flashCopied(host, false);
  }
}

function bindLangMenu(): void {
  const langRoot = document.querySelector<HTMLDetailsElement>(".lang");
  if (!langRoot) return;
  document.addEventListener("click", (event) => {
    if (!langRoot.open) return;
    const target = event.target;
    if (target instanceof Node && !langRoot.contains(target)) langRoot.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && langRoot.open) langRoot.open = false;
  });
}

function applyChrome(): void {
  byId("heading").textContent = tr("heading");
  byId("lead").textContent = tr("lead");
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key && KEY_SET.has(key)) node.textContent = tr(key as MessageKey);
  });
  const version = document.getElementById("app-version");
  if (version) version.textContent = APP_VERSION;
  fillApiExamples();
  syncLangLinks(currentShareQuery());
  byId<HTMLInputElement>("input-query").placeholder = tr("phQuery");
  const clear = byId<HTMLButtonElement>("clear-query");
  clear.title = tr("clearField");
  clear.setAttribute("aria-label", tr("clearField"));
}

function syncClearButton(): void {
  byId<HTMLButtonElement>("clear-query").hidden =
    byId<HTMLInputElement>("input-query").value.length === 0;
}

function mapError(err: unknown): string {
  if (!(err instanceof ApiError)) return tr("err_unknown", { code: "unknown" });
  const key = `err_${err.code}`;
  if (!KEY_SET.has(key)) return tr("err_unknown", { code: err.code });
  const vars = err.code === "rate_limited" ? { n: err.retryAfter ?? 2 } : undefined;
  return tr(key as MessageKey, vars);
}

const INTL_LOCALE: Partial<Record<Locale, string>> = {
  zh: "zh-CN",
  no: "nb-NO",
  pt: "pt-BR",
  pa: "pa-IN",
  jv: "jv-ID",
  tlh: "en",
  he: "he-IL",
  fa: "fa-IR",
  bn: "bn-BD",
  mr: "mr-IN",
  hi: "hi-IN",
  ta: "ta-IN",
  te: "te-IN",
};

function intlLocale(): string {
  return INTL_LOCALE[state.locale] ?? state.locale;
}

function parseInstant(value: string): number | null {
  const raw = value.trim();
  if (!raw) return null;
  const candidates = [
    raw,
    raw.includes(" ") && !raw.includes("T") ? raw.replace(" ", "T") : "",
    /[zZ]|[+-]\d{2}:?\d{2}$/.test(raw) ? "" : `${raw.replace(" ", "T")}Z`,
  ];
  for (const c of candidates) {
    if (!c) continue;
    const at = Date.parse(c);
    if (!Number.isNaN(at)) return at;
  }
  return null;
}

const DATE_FMT: Intl.DateTimeFormatOptions = {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
};

const TIME_FMT: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
};

function formatDateTime(locale: string | undefined, at: number): string {
  const d = new Date(at);
  const date = new Intl.DateTimeFormat(locale, DATE_FMT).format(d);
  const time = new Intl.DateTimeFormat(locale, TIME_FMT).format(d);
  return `${date} ${time}`;
}

function fmtDate(value: string): string {
  const at = parseInstant(value);
  if (at === null) return value;
  try {
    return formatDateTime(intlLocale(), at);
  } catch {
    return formatDateTime(undefined, at);
  }
}

function parseExpiry(value: string): { at: number; daysLeft: number } | null {
  const at = parseInstant(value);
  if (at === null) return null;
  const msDay = 24 * 60 * 60 * 1000;
  const daysLeft = Math.ceil((at - Date.now()) / msDay);
  return { at, daysLeft };
}

type ExpiryWarn = "soon" | "today" | "past";

function expiryWarn(daysLeft: number): ExpiryWarn | null {
  if (daysLeft < 0) return "past";
  if (daysLeft === 0) return "today";
  if (daysLeft <= 30) return "soon";
  return null;
}

function expiryWarnText(kind: ExpiryWarn, daysLeft: number): string {
  if (kind === "past") return tr("expireWarnPast");
  if (kind === "today") return tr("expireWarnToday");
  return tr("expireWarnSoon", { n: daysLeft });
}

type Row = { label: string; value: string };

function secondaryRows(res: WhoisResponse): Row[] {
  const s = res.summary;
  const rows: Row[] = [];
  const name = s.unicode_name || s.ldh_name || res.normalized;
  rows.push({ label: tr("metaName"), value: name });
  const source = res.source === "mixed" ? "RDAP + Whois" : res.source === "rdap" ? "RDAP" : "Whois";
  rows.push({ label: tr("metaSource"), value: source });
  const net = s.network;
  if (net) {
    const range = [net.start, net.end].filter(Boolean).join(" – ");
    const cidr = net.cidr ? ` (${net.cidr})` : "";
    if (range || cidr) rows.push({ label: tr("metaNetwork"), value: `${range}${cidr}`.trim() });
    if (net.name) rows.push({ label: tr("metaNetName"), value: net.name });
    if (net.country) rows.push({ label: tr("metaCountry"), value: net.country });
  }
  if (s.statuses?.length) rows.push({ label: tr("metaStatuses"), value: s.statuses.join(", ") });
  if (s.registrant_org) rows.push({ label: tr("metaOrg"), value: s.registrant_org });
  if (typeof s.dnssec === "boolean") {
    rows.push({ label: "DNSSEC", value: tr(s.dnssec ? "dnssecYes" : "dnssecNo") });
  }
  return rows;
}

function highlightCard(label: string, className = ""): HTMLElement {
  const card = el("article", `hl-card${className ? ` ${className}` : ""}`);
  card.append(el("h3", "hl-label", label));
  return card;
}

function siteLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return url;
  }
}

function externalLink(href: string, text: string, className?: string): HTMLAnchorElement {
  const a = el("a", className, text);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

function renderHighlights(res: WhoisResponse): void {
  const root = byId("result-highlights");
  root.replaceChildren();
  const s = res.summary;

  const registrarCard = highlightCard(tr("metaRegistrar"));
  const registrarValue =
    s.registrar ||
    s.registrant_org ||
    s.network?.name ||
    "";
  const registrarText = registrarValue
    ? s.registrar && s.registrar_iana_id
      ? `${s.registrar} (IANA ${s.registrar_iana_id})`
      : registrarValue
    : tr("missingValue");
  const registrarUrl = registrarValue
    ? registrarSiteUrl(s.registrar || registrarValue, s.registrar_iana_id)
    : null;
  const registrarNode = el("p", `hl-value${registrarValue ? "" : " hl-empty"}`, registrarText);
  registrarCard.append(registrarNode);
  if (registrarUrl) {
    const site = el("p", "hl-site");
    site.append(externalLink(registrarUrl, siteLabel(registrarUrl), "hl-link"));
    registrarCard.append(site);
  }
  root.append(registrarCard);

  const datesCard = highlightCard(tr("metaDates"));
  const datesBody = el("div", "hl-dates");
  if (s.created) {
    const row = el("div", "hl-date-row");
    row.append(el("span", "hl-date-k", tr("metaCreated")), el("span", "hl-date-v", fmtDate(s.created)));
    datesBody.append(row);
  }
  if (s.updated) {
    const row = el("div", "hl-date-row");
    row.append(el("span", "hl-date-k", tr("metaUpdated")), el("span", "hl-date-v", fmtDate(s.updated)));
    datesBody.append(row);
  }
  if (s.expires) {
    const parsed = parseExpiry(s.expires);
    const warn = parsed ? expiryWarn(parsed.daysLeft) : null;
    const row = el("div", `hl-date-row hl-expires${warn ? " is-warn" : ""}`);
    row.append(el("span", "hl-date-k", tr("metaExpires")), el("span", "hl-date-v", fmtDate(s.expires)));
    datesBody.append(row);
    if (warn && parsed) {
      datesCard.classList.add("hl-card-warn");
      datesBody.append(el("p", "hl-expire-warn", expiryWarnText(warn, parsed.daysLeft)));
    }
  } else {
    datesBody.append(el("p", "hl-value hl-empty", tr("missingValue")));
  }
  datesCard.append(datesBody);
  root.append(datesCard);

  const nsCard = highlightCard(tr("metaNs"));
  if (s.nameservers?.length) {
    const list = el("ul", "hl-ns-list");
    const urls: string[] = [];
    const seen = new Set<string>();
    for (const ns of s.nameservers) {
      const item = el("li", "hl-ns-item");
      const name = el("button", "hl-ns-name", ns);
      name.type = "button";
      item.append(name);
      item.addEventListener("click", () => void copyText(ns, item));
      list.append(item);
      const url = nameserverSiteUrl(ns);
      if (url && !seen.has(url)) {
        seen.add(url);
        urls.push(url);
      }
    }
    nsCard.append(list);
    if (urls.length) {
      const site = el("p", "hl-site");
      urls.forEach((url, i) => {
        if (i) site.append(document.createTextNode(" · "));
        site.append(externalLink(url, siteLabel(url), "hl-link"));
      });
      nsCard.append(site);
    }
  } else {
    nsCard.append(el("p", "hl-value hl-empty", tr("missingValue")));
  }
  root.append(nsCard);
}

function renderSummary(res: WhoisResponse): void {
  renderHighlights(res);
  const grid = byId("result-summary");
  grid.replaceChildren();
  for (const row of secondaryRows(res)) {
    const wrap = el("div");
    wrap.append(el("dt", undefined, row.label));
    const dd = el("dd", undefined, row.value);
    wrap.append(dd);
    grid.append(wrap);
  }
  grid.hidden = grid.childElementCount === 0;
}

function renderBadges(res: WhoisResponse): void {
  const warnings = new Set(res.warnings ?? []);
  const redacted = res.summary.redacted || warnings.has("fields_redacted");
  const fallback =
    warnings.has("whois_fallback") ||
    warnings.has("rdap_unavailable") ||
    warnings.has("bootstrap_miss");
  const partial = warnings.has("partial_data");

  const badges = byId("result-badges");
  const hints = byId("result-hints");
  badges.replaceChildren();
  hints.replaceChildren();

  const items: Array<[boolean, MessageKey, MessageKey | null, string]> = [
    [redacted, "badgeRedacted", "hintRedacted", "badge-redacted"],
    [fallback, "badgeFallback", null, "badge-fallback"],
    [partial, "badgePartial", "hintPartial", "badge-partial"],
  ];
  for (const [on, badgeKey, hintKey, cls] of items) {
    if (!on) continue;
    badges.append(el("span", `badge ${cls}`, tr(badgeKey)));
    if (hintKey) hints.append(el("p", "hint", tr(hintKey)));
  }
  badges.hidden = badges.childElementCount === 0;
  hints.hidden = hints.childElementCount === 0;
}

function renderRawPart(label: string, text: string): HTMLElement {
  const part = el("div", "raw-part");
  const head = el("div", "raw-head");
  head.append(el("span", "raw-label", label));
  const btn = el("button", "btn btn-tiny", tr("copyBtn"));
  btn.type = "button";
  btn.addEventListener("click", () => void copyText(text, head));
  head.append(btn);
  part.append(head, el("pre", "raw-pre", text));
  return part;
}

function renderRaw(res: WhoisResponse): void {
  const body = byId("raw-body");
  body.replaceChildren();
  const details = byId<HTMLDetailsElement>("raw-details");
  details.open = false;
  const { rdap, whois_text: whoisText } = res.raw ?? { rdap: null, whois_text: null };
  if (rdap) body.append(renderRawPart("RDAP (JSON)", JSON.stringify(rdap, null, 2)));
  if (whoisText) body.append(renderRawPart("Whois", whoisText));
  details.hidden = body.childElementCount === 0;
}

function renderDnsLink(res: WhoisResponse): void {
  const link = byId<HTMLAnchorElement>("dns-link");
  const params = new URLSearchParams({ q: res.normalized });
  link.href = `${NSLOOK_ORIGIN}/${state.locale}/#${params.toString()}`;
}

function renderResult(res: WhoisResponse): void {
  state.lastResult = res;
  renderBadges(res);
  renderSummary(res);
  renderDnsLink(res);
  renderRaw(res);
  byId("result-panel").hidden = false;
}

function sharePath(query: string): string {
  return `/${state.locale}/${encodeURIComponent(query)}`;
}

function writeSharePath(query: string): void {
  history.replaceState(null, "", sharePath(query));
  syncLangLinks(query);
}

function clearSharePath(): void {
  history.replaceState(null, "", `/${state.locale}/`);
  syncLangLinks("");
}

function readHashQuery(): string {
  const hash = location.hash.replace(/^#/, "");
  if (!hash) return "";
  return new URLSearchParams(hash).get("q")?.trim() ?? "";
}

function readPathQuery(): string {
  const parts = location.pathname.split("/").filter(Boolean);
  if (parts.length < 2 || !isLocale(parts[0].toLowerCase())) return "";
  const raw = parts.slice(1).join("/");
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

function currentShareQuery(): string {
  return readHashQuery() || readPathQuery();
}

function syncLangLinks(query: string): void {
  document.querySelectorAll<HTMLAnchorElement>(".lang-option").forEach((link) => {
    const loc = link.dataset.locale;
    if (!loc || !isLocale(loc)) return;
    link.href = query ? `/${loc}/${encodeURIComponent(query)}` : `/${loc}/`;
  });
}

function fillApiExamples(): void {
  const origin = location.origin;
  const get = byId("api-get");
  const post = byId("api-post");
  get.textContent = `curl -sS "${origin}/api/v1/lookup?q=example.com"`;
  post.textContent = `curl -sS -X POST "${origin}/api/v1/lookup" -H "Content-Type: application/json" -d "{\\"query\\":\\"example.com\\"}"`;
}

function readHistory(): string[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [];
  } catch {
    return [];
  }
}

function writeHistory(items: string[]): void {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, HISTORY_MAX)));
}

function rememberQuery(query: string): void {
  const next = [query, ...readHistory().filter((item) => item !== query)].slice(0, HISTORY_MAX);
  writeHistory(next);
  renderHistory();
}

function renderHistory(): void {
  const panel = byId("history-panel");
  const list = byId("history-list");
  const items = readHistory();
  list.replaceChildren();
  for (const item of items) {
    const btn = el("button", "history-item", item);
    btn.type = "button";
    btn.addEventListener("click", () => {
      byId<HTMLInputElement>("input-query").value = item;
      syncClearButton();
      void runLookup();
    });
    list.append(btn);
  }
  panel.hidden = items.length === 0;
}

function downloadJson(): void {
  const res = state.lastResult;
  if (!res) return;
  const blob = new Blob([`${JSON.stringify(res, null, 2)}\n`], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const safe = res.normalized.replace(/[^\w.-]+/g, "_") || "whois";
  a.href = url;
  a.download = `whois-${safe}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function setBusy(busy: boolean): void {
  state.busy = busy;
  const btn = byId<HTMLButtonElement>("btn-check");
  btn.disabled = busy;
  btn.textContent = tr(busy ? "btnChecking" : "btnCheck");
}

async function runLookup(): Promise<void> {
  if (state.busy) return;
  setFormError("");
  const query = byId<HTMLInputElement>("input-query").value.trim();
  if (!query) {
    setFormError(tr("err_query_required"));
    return;
  }
  setBusy(true);
  try {
    const res = await lookupWhois(query);
    renderResult(res);
    writeSharePath(res.normalized || query);
    rememberQuery(query);
  } catch (err) {
    state.lastResult = null;
    byId("result-panel").hidden = true;
    setFormError(mapError(err));
  } finally {
    setBusy(false);
  }
}

function bindForm(): void {
  const input = byId<HTMLInputElement>("input-query");
  input.addEventListener("input", syncClearButton);
  byId("clear-query").addEventListener("click", () => {
    input.value = "";
    syncClearButton();
    setFormError("");
    byId("result-panel").hidden = true;
    state.lastResult = null;
    clearSharePath();
    input.focus();
  });
  byId("lookup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    void runLookup();
  });
  byId("btn-export").addEventListener("click", () => downloadJson());
  byId("btn-share").addEventListener("click", () => {
    void copyText(location.href, byId("btn-share"));
  });
  byId("history-clear").addEventListener("click", () => {
    writeHistory([]);
    renderHistory();
  });
}

function boot(): void {
  state.locale = detectLocale();
  applyChrome();
  bindLangMenu();
  bindForm();
  renderHistory();
  const input = byId<HTMLInputElement>("input-query");
  const shared = currentShareQuery();
  if (shared) input.value = shared;
  syncClearButton();
  input.focus();
  void registerServiceWorker();
  if (shared) void runLookup();
}

boot();
