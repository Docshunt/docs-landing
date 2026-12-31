// The app (app.docshunt.ai) records the signup source from the URL it opens with.
// Visitors who reach this site from search or another site arrive without UTM
// parameters, and the app then only sees docshunt.ai as the referrer. These
// helpers carry the campaign (or, without one, the external referrer) into the
// app link.

export const ATTRIBUTION_KEYS = ["atTrackId", "utm_id", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const STORAGE_KEY = "docshunt:landing-attribution";
const ENTRY_KEY = "docshunt:landing-entry-source";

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

// Added by the ad services we use: Google Ads, and Naver search ads with automatic tracking.
const AD_CLICK = ["gclid", "gbraid", "wbraid", "n_media", "n_ad"];
const META_CLICK = ["fbclid"];

const hasParam = (search: string, names: string[]) =>
  [...new URLSearchParams(search)].some(([key, value]) => names.includes(key.toLowerCase()) && Boolean(value.trim()));

type EntryInput = { search: string; referrer: string; entry?: Attribution | null };

/**
 * The search engine or site this visit first came from. An address with an ad click ID never counts as search,
 * even without a utm. Meta adds fbclid to unpaid links too, so the site it names is kept.
 */
function entrySource({ search, referrer, entry }: EntryInput): Attribution {
  if (hasParam(search, AD_CLICK)) return {};
  const source = attributionFromReferrer(referrer);
  if (hasParam(search, META_CLICK)) return source.utm_medium === "organic" ? {} : source;
  return entry ?? source;
}

/** The visit's campaign, then the site it first came from. A direct visit adds nothing. */
export function resolveAttribution(input: EntryInput & { stored: Attribution }): Attribution {
  const campaign = visitCampaign(input);
  return hasCampaign(campaign) ? campaign : entrySource(input);
}

export function appendAttribution(appUrl: string, attribution: Attribution): string {
  const url = new URL(appUrl);
  for (const [key, value] of Object.entries(attribution)) {
    if (isAttributionKey(key) && value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

// Used only while storage is blocked, so moving inside the site does not read the referrer again.
const pageMemory = new Map<string, string>();

function store(key: string, value: Attribution) {
  const raw = JSON.stringify(value);
  try {
    window.sessionStorage.setItem(key, raw);
    pageMemory.delete(key);
  } catch {
    pageMemory.set(key, raw);
  }
}

function readStored(key: string): Attribution | null {
  try {
    const raw = pageMemory.get(key) ?? window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const result: Attribution = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isAttributionKey(key) && typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed) result[key] = trimmed;
      }
    }
    return result;
  } catch {
    return null;
  }
}

/** The campaign this visit arrived with. Unlike currentAttribution, it never guesses from the referrer. */
export function currentCampaign(): Attribution {
  if (typeof window === "undefined") return {};
  return visitCampaign({ search: window.location.search, stored: readStored(STORAGE_KEY) ?? {} });
}

/** Keeps the campaign and the first source of this visit after the visitor moves to another page here. */
export function rememberLandingAttribution() {
  const campaign = currentCampaign();
  if (hasCampaign(campaign)) return store(STORAGE_KEY, campaign);
  const { search } = window.location;
  const source = entrySource({ search, referrer: document.referrer, entry: readStored(ENTRY_KEY) });
  // An ad click is kept as an empty source: the referrer stays a search engine on the next pages.
  if (hasCampaign(source) || hasParam(search, [...AD_CLICK, ...META_CLICK])) store(ENTRY_KEY, source);
}

/** The page's own query, or the campaign seen earlier in this visit when that one decides. */
export function campaignSearch(): string {
  const stored = readStored(STORAGE_KEY) ?? {};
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

/**
 * utm_content of the blog buttons that open a specific form: the one near the end of the post and the one near the top.
 * Like guide buttons, their own utm is only a default.
 */
const BLOG_FORM_BUTTONS = ["blog_form_cta", "blog_form_top"];

/**
 * Adds where the visit came from to an app link: its campaign, or else the attribution guessed from the referrer.
 * A link that names its own source stays as it is, except the blog form buttons, which give way to a campaign
 * the visitor arrived with.
 */
export function withCampaign(appUrl: string, campaign: Attribution, attribution = campaign): string {
  const url = new URL(appUrl);
  const ownUtmKeys = [...url.searchParams.keys()].filter((key) => key.startsWith("utm_"));
  if (BLOG_FORM_BUTTONS.includes(url.searchParams.get("utm_content") ?? "") && hasUtm(campaign)) {
    for (const key of ownUtmKeys) url.searchParams.delete(key);
    return appendAttribution(url.toString(), campaign);
  }
  return ownUtmKeys.length > 0 || !hasCampaign(attribution) ? appUrl : appendAttribution(appUrl, attribution);
}

export function currentAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return resolveAttribution({
    search: window.location.search,
    stored: readStored(STORAGE_KEY) ?? {},
    referrer: document.referrer,
    entry: readStored(ENTRY_KEY),
  });
}

/** The one rule for every button and link that opens the app, except the guide buttons, which add their own source. */
export function withVisitSource(appUrl: string): string {
  return withCampaign(appUrl, currentCampaign(), currentAttribution());
}
