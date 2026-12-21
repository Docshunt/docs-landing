// The app (app.docshunt.ai) records the signup source from the URL it opens with.
// Visitors who reach this site from search or another site arrive without UTM
// parameters, and the app then only sees docshunt.ai as the referrer. These
// helpers carry the campaign (or, without one, the external referrer) into the
// app link.

export const ATTRIBUTION_KEYS = ["atTrackId", "utm_id", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const STORAGE_KEY = "docshunt:landing-attribution";

export type Attribution = Record<string, string>;

export function isAttributionKey(key: string): boolean {
  return key === "atTrackId" || (key.startsWith("utm_") && key.length > 4);
}

export function hasUtm(attribution: Attribution): boolean {
  return Object.keys(attribution).some((key) => key.startsWith("utm_") && Boolean(attribution[key]));
}

const SEARCH_ENGINES: ReadonlyArray<[RegExp, string]> = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)naver\.com$/, "naver"],
  [/(^|\.)daum\.net$/, "daum"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)yahoo\./, "yahoo"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
];

const OWN_HOST = /(^|\.)docshunt\.ai$/;

export function attributionFromParams(params: Record<string, string | string[] | undefined>): Attribution {
  const result: Attribution = {};
  for (const [key, raw] of Object.entries(params)) {
    if (!isAttributionKey(key) || Object.hasOwn(result, key)) continue;
    const candidates = Array.isArray(raw) ? raw : [raw];
    const value = candidates.map((item) => item?.trim()).find(Boolean);
    if (value) result[key] = value;
  }
  return result;
}

/** Collects non-empty utm_* and atTrackId values using a single rule: the first non-empty value wins for duplicate keys. */
export function attributionFromSearch(search: string): Attribution {
  const result: Attribution = {};
  for (const [key, raw] of new URLSearchParams(search)) {
    if (!isAttributionKey(key) || Object.hasOwn(result, key)) continue;
    const value = raw.trim();
    if (value) result[key] = value;
  }
  return result;
}

/** A source for visits without a campaign: search engines count as organic. */
export function attributionFromReferrer(referrer: string): Attribution {
  let host: string;
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return {};
  }
  if (!host || OWN_HOST.test(host)) return {};
  const engine = SEARCH_ENGINES.find(([pattern]) => pattern.test(host))?.[1];
  return engine ? { utm_source: engine, utm_medium: "organic" } : { utm_source: host.replace(/^www\./, ""), utm_medium: "referral" };
}

const hasCampaign = (attribution: Attribution) =>
  Object.keys(attribution).some((key) => isAttributionKey(key) && Boolean(attribution[key]));

// Same rule as isWeakTouch in the app (docs-front marketingAttribution.ts): search, other sites and our own
// buttons never replace a campaign. Our organic posts carry a utm_campaign, so they count as a campaign.
const isWeakTouch = ({ utm_medium = "", utm_campaign }: Attribution) =>
  /^owned$/i.test(utm_medium) || (/^(organic|referral)$/i.test(utm_medium) && !utm_campaign);

/** The campaign of this visit: the newest tagged address wins over the one seen earlier. */
export function visitCampaign(input: { search: string; stored: Attribution }): Attribution {
  const fromUrl = attributionFromSearch(input.search);
  if (!hasCampaign(fromUrl)) return input.stored;
  return isWeakTouch(fromUrl) && hasCampaign(input.stored) && !isWeakTouch(input.stored) ? input.stored : fromUrl;
}

/** The visit's campaign, then the external referrer. A direct visit adds nothing. */
export function resolveAttribution(input: { search: string; stored: Attribution; referrer: string }): Attribution {
  const campaign = visitCampaign(input);
  return hasCampaign(campaign) ? campaign : attributionFromReferrer(input.referrer);
}

export function appendAttribution(appUrl: string, attribution: Attribution): string {
  const url = new URL(appUrl);
  for (const [key, value] of Object.entries(attribution)) {
    if (isAttributionKey(key) && value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

function readStored(): Attribution {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: Attribution = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isAttributionKey(key) && typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed) result[key] = trimmed;
      }
    }
    return result;
  } catch {
    return {};
  }
}

/** The campaign this visit arrived with. Unlike currentAttribution, it never guesses from the referrer. */
export function currentCampaign(): Attribution {
  if (typeof window === "undefined") return {};
  return visitCampaign({ search: window.location.search, stored: readStored() });
}

/** Keeps a campaign from the entry URL after the visitor moves to another page here. */
export function rememberLandingAttribution() {
  const campaign = currentCampaign();
  if (!hasCampaign(campaign)) return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(campaign));
  } catch {
    // Storage can be blocked; the current URL and referrer still apply.
  }
}

/** The page's own query, or the campaign seen earlier in this visit when that one decides. */
export function campaignSearch(): string {
  const stored = readStored();
  const { search } = window.location;
  return hasCampaign(stored) && visitCampaign({ search, stored }) === stored ? new URLSearchParams(stored).toString() : search;
}

const LOCATION_CHANGE_EVENT = "docshunt:location-change";
let historyPatched = false;

function patchHistoryEvents() {
  if (typeof window === "undefined" || historyPatched || !window.history) return;
  historyPatched = true;
  for (const method of ["pushState", "replaceState"] as const) {
    const original = window.history[method];
    if (typeof original !== "function") continue;
    window.history[method] = function patchedHistoryMethod(...args) {
      const result = original.apply(this, args);
      window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
      return result;
    };
  }
}

/** Re-syncs session attribution and notifies listeners whenever location.search changes on the same page. */
export function subscribeLocationSearch(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  patchHistoryEvents();
  let lastSearch = window.location.search;
  const handleLocationChange = () => {
    if (window.location.search === lastSearch) return;
    lastSearch = window.location.search;
    rememberLandingAttribution();
    onChange();
  };
  window.addEventListener("popstate", handleLocationChange);
  window.addEventListener(LOCATION_CHANGE_EVENT, handleLocationChange);
  return () => {
    window.removeEventListener("popstate", handleLocationChange);
    window.removeEventListener(LOCATION_CHANGE_EVENT, handleLocationChange);
  };
}

/** Adds the visit's campaign to an app link. A link that names its own source stays as it is. */
export function withCampaign(appUrl: string, campaign: Attribution): string {
  const namesSource = [...new URL(appUrl).searchParams.keys()].some((key) => key.startsWith("utm_"));
  return namesSource || !hasCampaign(campaign) ? appUrl : appendAttribution(appUrl, campaign);
}

/** Replaces only a blog post's own default tags. Explicit link campaigns and non-UTM parameters keep their meaning. */
export function withBlogCtaCampaign(appUrl: string, slug: string, campaign: Attribution): string | undefined {
  const url = new URL(appUrl);
  const defaults = {
    utm_source: "blog",
    utm_medium: "owned",
    utm_campaign: slug,
    utm_content: "blog_cta",
  };
  const tags = [...url.searchParams.keys()].filter(isAttributionKey);
  if (
    tags.length !== Object.keys(defaults).length ||
    !Object.entries(defaults).every(([key, value]) => url.searchParams.get(key) === value)
  ) {
    return undefined;
  }

  if (hasUtm(campaign)) {
    for (const key of Object.keys(defaults)) url.searchParams.delete(key);
  }
  return appendAttribution(url.href, campaign);
}

export function currentAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return resolveAttribution({
    search: window.location.search,
    stored: readStored(),
    referrer: document.referrer,
  });
}
