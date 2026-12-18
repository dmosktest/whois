export type WhoisNetwork = {
  start: string;
  end: string;
  cidr?: string;
  name?: string;
  country?: string;
  parent_handle?: string;
};

export type WhoisSummary = {
  object_class: string;
  handle?: string;
  ldh_name?: string;
  unicode_name?: string;
  registrar?: string;
  registrar_iana_id?: string;
  statuses: string[];
  created?: string;
  updated?: string;
  expires?: string;
  nameservers: string[];
  dnssec: boolean | null;
  registrant_org?: string;
  redacted: boolean;
  network?: WhoisNetwork;
};

export type WhoisResponse = {
  query: string;
  query_type: "domain" | "ip";
  normalized: string;
  source: "rdap" | "whois" | "mixed";
  rdap_url?: string;
  whois_host?: string;
  summary: WhoisSummary;
  warnings: string[];
  raw: {
    rdap: Record<string, unknown> | null;
    whois_text: string | null;
  };
};

export class ApiError extends Error {
  code: string;
  retryAfter?: number;

  constructor(code: string, retryAfter?: number) {
    super(code);
    this.name = "ApiError";
    this.code = code;
    if (typeof retryAfter === "number" && retryAfter > 0) this.retryAfter = retryAfter;
  }
}

type FetchFn = typeof fetch;

async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await res.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function retryAfterSeconds(res: Response, data: Record<string, unknown>): number | undefined {
  if (typeof data.retry_after === "number") return data.retry_after;
  const header = Number(res.headers.get("Retry-After"));
  return Number.isFinite(header) && header > 0 ? header : undefined;
}

function fail(res: Response, data: Record<string, unknown>): ApiError {
  const code = typeof data.error === "string" && data.error ? data.error : `http_${res.status}`;
  return new ApiError(code, retryAfterSeconds(res, data));
}

const LOOKUP_TIMEOUT_MS = 6500;

export async function lookupWhois(
  query: string,
  fetchImpl: FetchFn = fetch,
): Promise<WhoisResponse> {
  let res: Response;
  try {
    res = await fetchImpl("/api/v1/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
      signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "TimeoutError") {
      throw new ApiError("timeout");
    }
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("timeout");
    }
    throw new ApiError("network");
  }
  const data = await readJson(res);
  if (!res.ok) throw fail(res, data);
  const summary = data.summary;
  if (
    typeof data.normalized !== "string" ||
    typeof data.source !== "string" ||
    !summary ||
    typeof summary !== "object"
  ) {
    throw new ApiError("bad_response");
  }
  return data as unknown as WhoisResponse;
}
