import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const COMMON = JSON.parse(fs.readFileSync(path.join(__dirname, "i18n-common.json"), "utf8"));

const LOCALES = [
  "ar","bn","bg","zh","hr","cs","nl","en","et","fi","fr","de","el","he","hi",
  "hu","id","it","ja","jv","ko","mr","no","fa","pl","pt","pa","ro","ru","es",
  "sv","ta","te","tr","uk","vi","tlh",
];

/** @type {Record<string, Record<string, string>>} */
const M = {};

function all(en, ru, extras = {}) {
  const out = {};
  for (const loc of LOCALES) out[loc] = extras[loc] ?? (loc === "en" ? en : loc === "ru" ? ru : en);
  return out;
}

function common(key) {
  M[key] = Object.fromEntries(LOCALES.map((loc) => [loc, COMMON[key][loc] ?? COMMON[key].en]));
}

const UI_ORDER = [
  "noscript",
  "heading",
  "lead",
  "panelTitle",
  "labelQuery",
  "clearField",
  "btnCheck",
  "btnChecking",
  "copied",
  "copyError",
  "summaryTitle",
  "metaName",
  "metaSource",
  "metaRegistrar",
  "metaNetwork",
  "metaNetName",
  "metaCountry",
  "metaDates",
  "metaCreated",
  "metaUpdated",
  "metaExpires",
  "metaStatuses",
  "metaNs",
  "metaOrg",
  "dnssecYes",
  "dnssecNo",
  "badgeRedacted",
  "badgeFallback",
  "badgePartial",
  "hintRedacted",
  "hintPartial",
  "expireWarnSoon",
  "expireWarnToday",
  "expireWarnPast",
  "missingValue",
  "rawTitle",
  "copyBtn",
  "dnsLink",
  "err_query_required",
  "err_invalid_body",
  "err_invalid_query",
  "err_unsupported_type",
  "err_rate_limited",
  "err_not_found",
  "err_timeout",
  "err_upstream_error",
  "err_blocked_target",
  "err_internal",
  "err_network",
  "err_bad_response",
  "err_unknown",
  "apiTitle",
  "apiLead",
  "apiLimits",
  "apiGetLabel",
  "apiPostLabel",
  "btnExport",
  "btnShare",
  "historyTitle",
  "historyClear",
];

const SEO_LAYOUT = {
  title: 0,
  description: 1,
  benefitsTitle: 2,
  benefits: [3, 7],
  howTitle: 7,
  howSteps: [8, 12],
  strongTitle: 12,
  strongLead: 13,
  tipsLabel: 14,
  strongTips: [15, 18],
  usesTitle: 18,
  uses: [19, 22],
  faqTitle: 22,
  faq: [23, 35],
};
const SEO_LENGTH = 35;

const COPY_DIR = path.join(__dirname, "copy");
const COPY = {};
for (const file of fs.readdirSync(COPY_DIR).filter((f) => f.endsWith(".json")).sort()) {
  Object.assign(COPY, JSON.parse(fs.readFileSync(path.join(COPY_DIR, file), "utf8")));
}
for (const loc of LOCALES) {
  const pack = COPY[loc];
  if (!pack) throw new Error(`missing copy for ${loc}`);
  if (pack.ui.length !== UI_ORDER.length) throw new Error(`${loc}.ui length ${pack.ui.length}, expected ${UI_ORDER.length}`);
  if (pack.seo.length !== SEO_LENGTH) throw new Error(`${loc}.seo length ${pack.seo.length}, expected ${SEO_LENGTH}`);
  for (const s of [...pack.ui, ...pack.seo]) {
    if (typeof s !== "string" || s.trim() === "") throw new Error(`empty string in ${loc}`);
  }
}

common("langSwitch");
M.phQuery = all("example.com", "example.com");
M.footVersion = all("whois", "whois");
common("footLocales");
M.footLicense = all("MIT", "MIT");
common("footSource");
UI_ORDER.forEach((key, i) => {
  M[key] = Object.fromEntries(LOCALES.map((loc) => [loc, COPY[loc].ui[i]]));
});

function buildSeo(loc) {
  const s = COPY[loc].seo;
  const one = (idx) => s[idx];
  const range = ([from, to]) => s.slice(from, to);
  const [faqFrom, faqTo] = SEO_LAYOUT.faq;
  const faq = [];
  for (let i = faqFrom; i < faqTo; i += 2) faq.push({ q: s[i], a: s[i + 1] });
  return {
    title: one(SEO_LAYOUT.title),
    description: one(SEO_LAYOUT.description),
    heading: M.heading[loc],
    leadHtml: M.lead[loc],
    benefitsTitle: one(SEO_LAYOUT.benefitsTitle),
    benefits: range(SEO_LAYOUT.benefits),
    howTitle: one(SEO_LAYOUT.howTitle),
    howSteps: range(SEO_LAYOUT.howSteps),
    strongTitle: one(SEO_LAYOUT.strongTitle),
    strongLead: one(SEO_LAYOUT.strongLead),
    strongTips: range(SEO_LAYOUT.strongTips),
    usesTitle: one(SEO_LAYOUT.usesTitle),
    uses: range(SEO_LAYOUT.uses),
    faqTitle: one(SEO_LAYOUT.faqTitle),
    faq,
    appName: "whois",
    tipsLabel: one(SEO_LAYOUT.tipsLabel),
  };
}

const NOT_FOUND = {
  en: ["404 — page not found", "Page not found", "Home"],
  ru: ["404 — страница не найдена", "Страница не найдена", "На главную"],
  uk: ["404 — сторінку не знайдено", "Сторінку не знайдено", "На головну"],
  de: ["404 — Seite nicht gefunden", "Seite nicht gefunden", "Zur Startseite"],
  fr: ["404 — page introuvable", "Page introuvable", "Accueil"],
  es: ["404 — página no encontrada", "Página no encontrada", "Inicio"],
  zh: ["404 — 未找到页面", "未找到页面", "首页"],
  ar: ["404 — الصفحة غير موجودة", "الصفحة غير موجودة", "الرئيسية"],
  bn: ["404 — পৃষ্ঠা পাওয়া যায়নি", "পৃষ্ঠা পাওয়া যায়নি", "হোম"],
  bg: ["404 — страницата не е намерена", "Страницата не е намерена", "Начало"],
  hr: ["404 — stranica nije pronađena", "Stranica nije pronađena", "Početna"],
  cs: ["404 — stránka nenalezena", "Stránka nenalezena", "Domů"],
  nl: ["404 — pagina niet gevonden", "Pagina niet gevonden", "Home"],
  et: ["404 — lehte ei leitud", "Lehte ei leitud", "Avaleht"],
  fi: ["404 — sivua ei löytynyt", "Sivua ei löytynyt", "Etusivu"],
  el: ["404 — η σελίδα δεν βρέθηκε", "Η σελίδα δεν βρέθηκε", "Αρχική"],
  he: ["404 — הדף לא נמצא", "הדף לא נמצא", "דף הבית"],
  hi: ["404 — पृष्ठ नहीं मिला", "पृष्ठ नहीं मिला", "होम"],
  hu: ["404 — az oldal nem található", "Az oldal nem található", "Kezdőlap"],
  id: ["404 — halaman tidak ditemukan", "Halaman tidak ditemukan", "Beranda"],
  it: ["404 — pagina non trovata", "Pagina non trovata", "Home"],
  ja: ["404 — ページが見つかりません", "ページが見つかりません", "ホーム"],
  jv: ["404 — kaca ora ditemokake", "Kaca ora ditemokake", "Ngarep"],
  ko: ["404 — 페이지를 찾을 수 없음", "페이지를 찾을 수 없음", "홈"],
  mr: ["404 — पृष्ठ सापडले नाही", "पृष्ठ सापडले नाही", "मुख्य"],
  no: ["404 — siden ble ikke funnet", "Siden ble ikke funnet", "Hjem"],
  fa: ["404 — صفحه پیدا نشد", "صفحه پیدا نشد", "خانه"],
  pl: ["404 — nie znaleziono strony", "Nie znaleziono strony", "Strona główna"],
  pt: ["404 — página não encontrada", "Página não encontrada", "Início"],
  pa: ["404 — ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ", "ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ", "ਘਰ"],
  ro: ["404 — pagina nu a fost găsită", "Pagina nu a fost găsită", "Acasă"],
  sv: ["404 — sidan hittades inte", "Sidan hittades inte", "Hem"],
  ta: ["404 — பக்கம் காணப்படவில்லை", "பக்கம் காணப்படவில்லை", "முகப்பு"],
  te: ["404 — పేజీ కనబడలేదు", "పేజీ కనబడలేదు", "హోమ్"],
  tr: ["404 — sayfa bulunamadı", "Sayfa bulunamadı", "Ana sayfa"],
  vi: ["404 — không tìm thấy trang", "Không tìm thấy trang", "Trang chủ"],
  tlh: ["404 — jaj vISambe'", "jaj vISambe'", "juH"],
};

const keys = Object.keys(M);
for (const key of keys) {
  for (const loc of LOCALES) {
    if (typeof M[key][loc] !== "string" || M[key][loc] === "") throw new Error(`missing ${key}.${loc}`);
  }
}
for (const loc of LOCALES) {
  if (!NOT_FOUND[loc]) throw new Error(`missing notfound.${loc}`);
}

const q = (s) => JSON.stringify(s);

const keysTs = `export const MESSAGE_KEYS = [\n${keys.map((key) => `  ${q(key)},`).join("\n")}\n] as const;\n\nexport type MessageKey = (typeof MESSAGE_KEYS)[number];\n`;

let messagesTs = `import type { MessageKey } from "./i18n-keys";
import { localeNames, type Locale } from "./site-config";

function pack(
  rows: Record<MessageKey, Partial<Record<Locale, string>> & { en: string }>,
): Record<Locale, Record<MessageKey, string>> {
  const keys = Object.keys(rows) as MessageKey[];
  const out = {} as Record<Locale, Record<MessageKey, string>>;
  for (const key of keys) {
    const byLocale = localeNames(rows[key]);
    for (const locale of Object.keys(byLocale) as Locale[]) {
      if (!out[locale]) out[locale] = {} as Record<MessageKey, string>;
      out[locale][key] = byLocale[locale];
    }
  }
  return out;
}

export const UI_MESSAGES = pack({\n`;
for (const key of keys) {
  messagesTs += `  ${q(key)}: {\n`;
  for (const loc of LOCALES) messagesTs += `    ${loc}: ${q(M[key][loc])},\n`;
  messagesTs += `  },\n`;
}
messagesTs += "});\n";

let seoTs = `import type { Locale } from "./site-config";

export type SeoFaq = { q: string; a: string };

export type SeoCopy = {
  title: string;
  description: string;
  heading: string;
  leadHtml: string;
  benefitsTitle: string;
  benefits: string[];
  howTitle: string;
  howSteps: string[];
  strongTitle: string;
  strongLead: string;
  strongTips: string[];
  usesTitle: string;
  uses: string[];
  faqTitle: string;
  faq: SeoFaq[];
  appName: string;
  tipsLabel: string;
};

export const SEO_COPY: Record<Locale, SeoCopy> = {\n`;
for (const loc of LOCALES) seoTs += `  ${loc}: ${JSON.stringify(buildSeo(loc), null, 2).replace(/\n/g, "\n  ")},\n`;
seoTs += "};\n";

let nfTs = `import type { Locale } from "./site-config";

export type NotFoundCopy = { title: string; message: string; home: string };

export const NOT_FOUND_COPY: Record<Locale, NotFoundCopy> = {\n`;
for (const loc of LOCALES) {
  const [title, message, home] = NOT_FOUND[loc];
  nfTs += `  ${loc}: { title: ${q(title)}, message: ${q(message)}, home: ${q(home)} },\n`;
}
nfTs += "};\n";

fs.writeFileSync(path.join(root, "src", "i18n-keys.ts"), keysTs);
fs.writeFileSync(path.join(root, "src", "i18n-messages.ts"), messagesTs);
fs.writeFileSync(path.join(root, "src", "seo-messages.ts"), seoTs);
fs.writeFileSync(path.join(root, "src", "notfound-messages.ts"), nfTs);
console.log("keys", keys.length, "locales", LOCALES.length);
