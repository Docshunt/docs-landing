import assert from "node:assert/strict";
import test from "node:test";

import type * as AttributionModule from "../src/components/landing/data/attribution.ts";
import {
  appendAttribution,
  attributionFromReferrer,
  attributionFromParams,
  ATTRIBUTION_KEYS,
  campaignSearch,
  currentAttribution,
  currentCampaign,
  rememberLandingAttribution,
  resolveAttribution,
  subscribeLocationSearch,
  withCampaign,
  withVisitSource,
} from "../src/components/landing/data/attribution.ts";
import { landingStartUrl } from "../src/components/landing/data/start-url.ts";
import { buildGuideAppUrl } from "../src/components/site/molecules/guide/guide-app-url.ts";

function replaceGlobal(name: "window" | "document", value: unknown) {
  const original = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, value });
  return () => {
    if (original) {
      Object.defineProperty(globalThis, name, original);
    } else {
      Reflect.deleteProperty(globalThis, name);
    }
  };
}

function withBrowser(
  input: {
    search: string;
    referrer: string;
    sessionStorage: Pick<Storage, "getItem" | "setItem">;
  },
  run: (location: { search: string }) => void,
) {
  const location = { search: input.search };
  const restoreWindow = replaceGlobal("window", { location, sessionStorage: input.sessionStorage });
  const restoreDocument = replaceGlobal("document", { referrer: input.referrer });
  try {
    run(location);
  } finally {
    restoreDocument();
    restoreWindow();
  }
}

test("keeps the campaign in the link the visitor opened", () => {
  assert.deepEqual(
    resolveAttribution({
      search: "?utm_source=search-ad&utm_medium=cpc&utm_campaign=campaign-alpha",
      stored: { utm_source: "social-ad", utm_medium: "paid_social" },
      referrer: "https://www.google.com/",
    }),
    { utm_source: "search-ad", utm_medium: "cpc", utm_campaign: "campaign-alpha" },
  );
});

test("uses the campaign seen earlier in the visit after moving to another page", () => {
  assert.deepEqual(
    resolveAttribution({
      search: "",
      stored: { utm_source: "search-ad", utm_medium: "cpc", utm_campaign: "campaign-alpha" },
      referrer: "https://docshunt.ai/pricing",
    }),
    { utm_source: "search-ad", utm_medium: "cpc", utm_campaign: "campaign-alpha" },
  );
});

test("marks search engine visits as organic", () => {
  assert.deepEqual(attributionFromReferrer("https://www.google.co.kr/"), { utm_source: "google", utm_medium: "organic" });
  assert.deepEqual(attributionFromReferrer("https://m.search.naver.com/search.naver?query=x"), {
    utm_source: "naver",
    utm_medium: "organic",
  });
});

test("marks other sites as referrals and ignores this site and direct visits", () => {
  assert.deepEqual(attributionFromReferrer("https://www.partner.example/private/path?view=detail"), {
    utm_source: "partner.example",
    utm_medium: "referral",
  });
  assert.deepEqual(attributionFromReferrer("https://docshunt.ai/blog_list"), {});
  assert.deepEqual(attributionFromReferrer(""), {});
});

test("adds the source to the app link without replacing its own parameters", () => {
  assert.equal(
    appendAttribution("https://app.docshunt.ai/?utm_source=owned&utm_campaign=destination", {
      utm_source: "search-ad",
      utm_medium: "cpc",
      utm_campaign: "campaign-alpha",
    }),
    "https://app.docshunt.ai/?utm_source=owned&utm_campaign=destination&utm_medium=cpc",
  );
  assert.equal(appendAttribution("https://app.docshunt.ai", {}), "https://app.docshunt.ai/");
});

test("does not access browser globals during server rendering", () => {
  assert.deepEqual(currentAttribution(), {});
});

test("uses the original document referrer after client navigation without exposing its path or query", () => {
  withBrowser(
    {
      search: "",
      referrer: "https://www.partner.example/private/path?view=detail",
      sessionStorage: { getItem: () => null, setItem: () => undefined },
    },
    () => {
      const attribution = currentAttribution();
      assert.deepEqual(attribution, { utm_source: "partner.example", utm_medium: "referral" });
      assert.equal(
        appendAttribution("https://app.docshunt.ai", attribution),
        "https://app.docshunt.ai/?utm_source=partner.example&utm_medium=referral",
      );
    },
  );
});

test("keeps entry campaign parameters after a client-side URL change", () => {
  const values = new Map<string, string>();
  withBrowser(
    {
      search: "?utm_source=search-ad&utm_medium=cpc&utm_campaign=campaign-alpha",
      referrer: "https://www.google.com/",
      sessionStorage: {
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
      },
    },
    (location) => {
      rememberLandingAttribution();
      location.search = "";
      assert.deepEqual(currentAttribution(), {
        utm_source: "search-ad",
        utm_medium: "cpc",
        utm_campaign: "campaign-alpha",
      });
    },
  );
});

test("each campaign key works on its own in server and browser entry URLs", () => {
  for (const key of ATTRIBUTION_KEYS) {
    const expected = { [key]: "봄 & 여름" };
    assert.deepEqual(attributionFromParams({ [key]: [" 봄 & 여름 ", "ignored"], private: "ignored" }), expected);
    const search = new URLSearchParams(expected).toString();
    const values = new Map<string, string>();
    withBrowser(
      {
        search,
        referrer: "https://www.google.com/",
        sessionStorage: { getItem: (name) => values.get(name) ?? null, setItem: (name, value) => values.set(name, value) },
      },
      (location) => {
        assert.deepEqual(currentAttribution(), expected);
        rememberLandingAttribution();
        location.search = "";
        assert.deepEqual(currentAttribution(), expected);
      },
    );
  }
});

const ad = { utm_source: "google", utm_medium: "cpc", utm_campaign: "campaign-alpha" };
const PRICING = "https://app.docshunt.ai/d?pricing=true&pricingCycle=MONTHLY";

/** Opens each address in turn within one visit and returns what the last page sees. */
function visit<T>(pages: string[], read: () => T, referrer = ""): T {
  const values = new Map<string, string>();
  let result!: T;
  for (const search of pages) {
    withBrowser(
      { search, referrer, sessionStorage: { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) } },
      () => {
        rememberLandingAttribution();
        result = read();
      },
    );
  }
  return result;
}

test("an ad visit keeps its campaign on app links of later pages", () => {
  const link = visit([`?${new URLSearchParams(ad)}`, ""], () => withCampaign(PRICING, currentCampaign()), "https://docshunt.ai/");
  assert.equal(link, `${PRICING}&${new URLSearchParams(ad)}`);
});

test("a newer campaign wins, but organic and referral values do not replace an ad", () => {
  const adPage = `?${new URLSearchParams(ad)}`;
  assert.deepEqual(visit([adPage, "?utm_source=naver&utm_medium=cpc"], currentCampaign), { utm_source: "naver", utm_medium: "cpc" });
  for (const medium of ["organic", "referral"]) {
    const unpaid = `?utm_source=naver&utm_medium=${medium}`;
    assert.deepEqual(visit([adPage, unpaid], currentCampaign), ad);
    assert.deepEqual(visit([adPage, unpaid, ""], currentCampaign), ad);
    assert.deepEqual(visit([unpaid, adPage], currentCampaign), ad);
    assert.deepEqual(visit([unpaid, ""], currentCampaign), { utm_source: "naver", utm_medium: medium });
  }
});

test("our organic post with a campaign replaces an ad, and search does not replace the post", () => {
  const adPage = `?${new URLSearchParams(ad)}`;
  const post = { utm_source: "threads", utm_medium: "organic", utm_campaign: "newgrowth2027" };
  const postPage = `?${new URLSearchParams(post)}`;
  const search = "?utm_source=google&utm_medium=organic";
  const guide = () => buildGuideAppUrl("https://app.docshunt.ai/f/template", "startup-integrated-notice", campaignSearch());
  assert.equal(visit([adPage, postPage, ""], guide), `https://app.docshunt.ai/f/template${postPage}`);
  assert.equal(visit([postPage, search, ""], guide), `https://app.docshunt.ai/f/template${postPage}`);
  assert.equal(visit([adPage, search, ""], guide), `https://app.docshunt.ai/f/template${adPage}`);
});

test("medium case does not matter, and our own buttons do not replace a campaign", () => {
  const adPage = `?${new URLSearchParams(ad)}`;
  for (const weak of ["utm_medium=ORGANIC", "utm_medium=Referral", "utm_medium=Owned&utm_campaign=startup-integrated-notice"]) {
    assert.deepEqual(visit([adPage, `?utm_source=x&${weak}`], currentCampaign), ad);
    assert.deepEqual(visit([`?utm_source=x&${weak}`, adPage], currentCampaign), ad);
  }
  const post = { utm_source: "threads", utm_medium: "ORGANIC", utm_campaign: "newgrowth2027" };
  assert.deepEqual(visit([adPage, `?${new URLSearchParams(post)}`], currentCampaign), post);
});

test("links that name their own source stay as they are", () => {
  const blog = "https://app.docshunt.ai/f/template?utm_source=blog&utm_medium=owned";
  assert.equal(withCampaign(blog, ad), blog);
  assert.equal(withCampaign(PRICING, {}), PRICING);
});

test("blog form buttons keep their own values unless the visitor arrived with a campaign", () => {
  const form = "https://app.docshunt.ai/f/template?detailNoticeId=1";
  const button = `${form}&utm_source=blog&utm_medium=owned&utm_campaign=some-post&utm_content=blog_form_cta`;
  const press = () => withCampaign(button, currentCampaign());
  assert.equal(visit([""], press, "https://www.google.com/"), button);
  assert.equal(withCampaign(button, { atTrackId: "abc" }), button);

  // Landing on the post from an ad, or reaching it from another page of the same visit.
  const adPage = `?${new URLSearchParams(ad)}`;
  assert.equal(visit([adPage], press), `${form}&${new URLSearchParams(ad)}`);
  assert.equal(visit([adPage, ""], press), `${form}&${new URLSearchParams(ad)}`);
  // pointerdown and click both run; the second pass changes nothing.
  assert.equal(withCampaign(withCampaign(button, ad), ad), `${form}&${new URLSearchParams(ad)}`);

  // The button near the top of a post follows the same rule.
  const top = button.replace("blog_form_cta", "blog_form_top");
  assert.equal(withCampaign(top, {}), top);
  assert.equal(withCampaign(top, ad), `${form}&${new URLSearchParams(ad)}`);
});

type Page = { search?: string; referrer?: string };

/** Opens pages with their own referrer in one tab and returns what a plain app link, the blog buttons and a guide button open. */
function pressAll(pages: Page[]) {
  const values = new Map<string, string>();
  const sessionStorage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  const query = (href: string) => new URL(href).search;
  const form = "https://app.docshunt.ai/f/template";
  let result!: Record<"top" | "composer" | "blog" | "blogForm" | "guide", string>;
  for (const { search = "", referrer = "https://docshunt.ai/" } of pages) {
    withBrowser({ search, referrer, sessionStorage }, () => {
      // The composer renders before the entry page is remembered.
      const composer = query(withVisitSource(landingStartUrl("https://app.docshunt.ai", "")))
        .replace("?mode=basic", "")
        .replace(/^&/, "?");
      rememberLandingAttribution();
      result = {
        top: query(withVisitSource(form)),
        composer,
        blog: query(withVisitSource(`${form}?utm_source=blog&utm_medium=owned`)),
        blogForm: query(withVisitSource(`${form}?utm_source=blog&utm_medium=owned&utm_content=blog_form_cta`)),
        guide: query(buildGuideAppUrl(form, "some-guide", campaignSearch())),
      };
    });
  }
  return result;
}

const ownButtons = {
  blog: "?utm_source=blog&utm_medium=owned",
  blogForm: "?utm_source=blog&utm_medium=owned&utm_content=blog_form_cta",
  guide: "?utm_source=guide&utm_medium=owned&utm_campaign=some-guide",
};
const GOOGLE = "https://www.google.com/";
const NAVER = "https://search.naver.com/search.naver?query=private";

test("search and other sites reach every plain app link, on the first page and later ones, but not our own buttons", () => {
  for (const [referrer, expected] of [
    [GOOGLE, "?utm_source=google&utm_medium=organic"],
    [NAVER, "?utm_source=naver&utm_medium=organic"],
    ["https://chatgpt.com/", "?utm_source=chatgpt.com&utm_medium=referral"],
  ] as const) {
    const all = { top: expected, composer: expected, ...ownButtons };
    assert.deepEqual(pressAll([{ referrer }]), all);
    // Client navigation keeps the referrer; a full page load replaces it with this site.
    assert.deepEqual(pressAll([{ referrer }, { referrer }]), all);
    assert.deepEqual(pressAll([{ referrer }, {}, {}]), all);
    // The first source stays when the visitor comes back from another one in the same tab.
    assert.deepEqual(pressAll([{ referrer }, {}, { referrer: "https://www.bing.com/" }]), all);
  }
});

test("a direct visit adds nothing on any page", () => {
  assert.deepEqual(pressAll([{ referrer: "" }, {}, {}]), { top: "", composer: "", ...ownButtons });
});

test("a later visit in the same tab adds its source after a direct one, and an fbclid visit is not counted as the earlier search", () => {
  assert.equal(pressAll([{ referrer: "" }, { referrer: GOOGLE }, {}]).top, "?utm_source=google&utm_medium=organic");
  assert.equal(pressAll([{ referrer: NAVER }, { search: "?fbclid=raw", referrer: "" }, {}]).top, "");
  assert.equal(
    pressAll([{ referrer: NAVER }, { search: "?fbclid=raw", referrer: "https://l.instagram.com/" }, {}]).top,
    "?utm_source=l.instagram.com&utm_medium=referral",
  );
});

test("an ad with a utm and a click ID keeps the ad on every link except the blog's own", () => {
  const meta = "utm_source=ig&utm_medium=paid&utm_campaign=1";
  for (const [search, click, referrer] of [
    [`?${new URLSearchParams(ad)}`, "&gclid=raw", GOOGLE],
    [`?${meta}`, "&fbclid=raw", "https://l.instagram.com/"],
    ["?utm_source=ig&utm_medium=dm&utm_campaign=1", "", ""],
  ] as const) {
    const all = { top: search, composer: search, blog: ownButtons.blog, blogForm: search, guide: search };
    const entry = { search: `${search}${click}`, referrer };
    assert.deepEqual(pressAll([entry]), all);
    assert.deepEqual(pressAll([entry, { referrer }]), all);
    assert.deepEqual(pressAll([entry, {}, { referrer: NAVER }]), all);
    assert.deepEqual(pressAll([{ referrer: NAVER }, entry, {}]), all);
  }
});

test("an ad click ID without a utm never turns into search", () => {
  const none = { top: "", composer: "", ...ownButtons };
  for (const id of ["gclid", "gbraid", "wbraid", "fbclid"]) {
    const entry = { search: `?${id}=raw`, referrer: GOOGLE };
    assert.deepEqual(pressAll([entry]), none);
    assert.deepEqual(pressAll([entry, { referrer: GOOGLE }]), none);
    assert.deepEqual(pressAll([{ referrer: GOOGLE }, entry, {}]), none);
  }
  // A display ad names the site it was shown on, which is not a referral. An empty click ID is not an ad.
  assert.deepEqual(pressAll([{ search: "?gclid=raw", referrer: "https://news.example/" }]), none);
  assert.equal(pressAll([{ search: "?gclid=", referrer: GOOGLE }]).top, "?utm_source=google&utm_medium=organic");
  // Meta adds fbclid to unpaid links too, so the site stays.
  assert.equal(
    pressAll([{ search: "?fbclid=raw", referrer: "https://l.instagram.com/" }, {}]).top,
    "?utm_source=l.instagram.com&utm_medium=referral",
  );
});

let moduleCount = 0;
/** What a page load gets: a module that has not remembered anything yet. */
const loadModule = () => import(`../src/components/landing/data/attribution.ts?load=${moduleCount++}`) as Promise<typeof AttributionModule>;

const denied = () => {
  throw new DOMException("Blocked", "SecurityError");
};
const blockedWindows: Record<string, () => object> = {
  "reading and writing throw": () => ({ sessionStorage: { getItem: denied, setItem: denied } }),
  "only writing throws": () => ({ sessionStorage: { getItem: () => null, setItem: denied } }),
  "sessionStorage itself throws": () => Object.defineProperty({}, "sessionStorage", { get: denied }),
};

for (const [name, blockedWindow] of Object.entries(blockedWindows)) {
  test(`blocked storage: the first source and an ad survive a move inside the site (${name})`, async () => {
    for (const [search, referrer, expected] of [
      ["?gclid=abc", GOOGLE, ""],
      ["?fbclid=abc", GOOGLE, ""],
      [`?${new URLSearchParams(ad)}&gclid=abc`, GOOGLE, `?${new URLSearchParams(ad)}`],
      ["", NAVER, "?utm_source=naver&utm_medium=organic"],
      ["", "", ""],
    ] as const) {
      const page = await loadModule();
      const location = { search: search as string };
      const restoreWindow = replaceGlobal("window", Object.assign(blockedWindow(), { location }));
      const restoreDocument = replaceGlobal("document", { referrer });
      try {
        page.rememberLandingAttribution();
        // A <Link> drops the query but keeps the document and its referrer.
        location.search = "";
        page.rememberLandingAttribution();
        assert.equal(new URL(page.withVisitSource("https://app.docshunt.ai/")).search, expected, `${search} ${referrer}`);
      } finally {
        restoreDocument();
        restoreWindow();
      }
    }
  });
}

test("a value kept in memory gives way once storage works again", async () => {
  const page = await loadModule();
  const values = new Map<string, string>();
  let setItem: (key: string, value: string) => void = denied;
  const sessionStorage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => setItem(key, value),
  };
  withBrowser({ search: "", referrer: "", sessionStorage }, () => {
    const press = (search: string) => {
      Object.assign(window.location, { search });
      page.rememberLandingAttribution();
      return page.currentAttribution().utm_source;
    };
    assert.equal(press("?utm_source=first&utm_medium=cpc"), "first");
    setItem = (key, value) => values.set(key, value);
    assert.equal(press("?utm_source=second&utm_medium=cpc"), "second");
    assert.equal(press(""), "second");
  });
});

/** Everything one visit leaves in session storage, by key. */
function storedAfter(pages: Page[]) {
  const values = new Map<string, string>();
  const sessionStorage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  for (const { search = "", referrer = "" } of pages) withBrowser({ search, referrer, sessionStorage }, () => rememberLandingAttribution());
  return Object.fromEntries(values);
}

test("a visit with a campaign is not also stored as search", () => {
  const naverAd = { utm_source: "naver", utm_medium: "cpc" };
  const entry = { search: `?${new URLSearchParams(naverAd)}`, referrer: NAVER };
  for (const pages of [[entry], [entry, { referrer: NAVER }]]) {
    assert.deepEqual(storedAfter(pages), { "docshunt:landing-attribution": JSON.stringify(naverAd) });
  }
});

test("click IDs count in any case, but not when blank", () => {
  const none = { top: "", composer: "", ...ownButtons };
  for (const id of ["GCLID", "GclId", "FBCLID", "n_media", "N_AD"]) {
    assert.deepEqual(pressAll([{ search: `?${id}=raw`, referrer: GOOGLE }, { referrer: GOOGLE }]), none, id);
  }
  for (const blank of ["gclid=", "gclid=%20", "gclid=+", "fbclid=%20", "n_media=%20", "xgclid=raw", "q=gclid"]) {
    assert.equal(pressAll([{ search: `?${blank}`, referrer: GOOGLE }]).top, "?utm_source=google&utm_medium=organic", blank);
  }
});

test("a return visit with only an fbclid and no referrer adds nothing of its own", () => {
  const revisit = { search: "?fbclid=raw", referrer: "" };
  assert.equal(pressAll([revisit, {}]).top, "");
  assert.equal(pressAll([{ referrer: "" }, revisit, {}]).top, "");
  assert.equal(pressAll([{ search: `?${new URLSearchParams(ad)}` }, revisit, {}]).top, `?${new URLSearchParams(ad)}`);
});

test("only the source name is stored, never the click ID, the path or the search words", () => {
  const values = new Map<string, string>();
  const sessionStorage = { getItem: () => null, setItem: (key: string, value: string) => values.set(key, value) };
  withBrowser({ search: "", referrer: NAVER, sessionStorage }, () => rememberLandingAttribution());
  assert.deepEqual([...values.values()], ['{"utm_source":"naver","utm_medium":"organic"}']);
  withBrowser({ search: "?gclid=raw", referrer: GOOGLE, sessionStorage }, () => rememberLandingAttribution());
  assert.deepEqual([...values.values()], ["{}"]);
});

test("guide links use the page's own query first, then the campaign of this visit", () => {
  assert.equal(visit([`?${new URLSearchParams(ad)}`, ""], campaignSearch), new URLSearchParams(ad).toString());
  assert.equal(visit(["?utm_source=naver&utm_id=42"], campaignSearch), "?utm_source=naver&utm_id=42");
  assert.equal(visit(["?utm_id=42"], campaignSearch), "?utm_id=42");
});

test("utm_id is preserved across detail-page navigation on both /start and detail CTAs", () => {
  const noticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
  const detailCta = visit(["?utm_source=naver&utm_id=review-42&utm_term=before", ""], () =>
    buildGuideAppUrl(`https://app.docshunt.ai/f/template?detailNoticeId=${noticeId}`, noticeId, campaignSearch(), "support_program"),
  );
  assert.deepEqual(Object.fromEntries(new URL(detailCta).searchParams), {
    detailNoticeId: noticeId,
    utm_id: "review-42",
    utm_source: "naver",
    utm_term: "before",
  });
});

test("extended utm_* tags and duplicate keys stay consistent across direct /start and detail-page navigation", () => {
  const noticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
  const startUrl = `https://app.docshunt.ai/start?notice=${noticeId}`;
  const detailUrl = `https://app.docshunt.ai/f/template?detailNoticeId=${noticeId}`;

  // 1) ?utm_source_platform=GoogleAds alone must not fall back to guide/owned on either path.
  const directPlatform = visit(["?utm_source_platform=GoogleAds"], () =>
    buildGuideAppUrl(startUrl, "smart-factory-2027", campaignSearch(), "guide", "sf_region_general"),
  );
  const detailPlatform = visit(["?utm_source_platform=GoogleAds", ""], () =>
    buildGuideAppUrl(detailUrl, noticeId, campaignSearch(), "support_program"),
  );
  assert.deepEqual(Object.fromEntries(new URL(directPlatform).searchParams), {
    notice: noticeId,
    utm_source_platform: "GoogleAds",
  });
  assert.deepEqual(Object.fromEntries(new URL(detailPlatform).searchParams), {
    detailNoticeId: noticeId,
    utm_source_platform: "GoogleAds",
  });

  // 2) Multiple extended utm_* keys all survive on both paths.
  const multiQuery = "?utm_source=naver&utm_source_platform=GoogleAds&utm_creative_format=video&notice=wrong&detailNoticeId=wrong";
  const directMulti = visit([multiQuery], () =>
    buildGuideAppUrl(startUrl, "smart-factory-2027", campaignSearch(), "guide", "sf_region_general"),
  );
  const detailMulti = visit([multiQuery, ""], () => buildGuideAppUrl(detailUrl, noticeId, campaignSearch(), "support_program"));
  assert.deepEqual(Object.fromEntries(new URL(directMulti).searchParams), {
    notice: noticeId,
    utm_source: "naver",
    utm_source_platform: "GoogleAds",
    utm_creative_format: "video",
  });
  assert.deepEqual(Object.fromEntries(new URL(detailMulti).searchParams), {
    detailNoticeId: noticeId,
    utm_source: "naver",
    utm_source_platform: "GoogleAds",
    utm_creative_format: "video",
  });

  // 3) Duplicate keys resolve identically on direct click and detail-page navigation (first non-empty value wins).
  const dupQuery = "?utm_source=old&utm_source=new&utm_id=old-id&utm_id=new-id";
  const directDup = visit([dupQuery], () =>
    buildGuideAppUrl(startUrl, "smart-factory-2027", campaignSearch(), "guide", "sf_region_general"),
  );
  const detailDup = visit([dupQuery, ""], () => buildGuideAppUrl(detailUrl, noticeId, campaignSearch(), "support_program"));
  assert.deepEqual(Object.fromEntries(new URL(directDup).searchParams), {
    notice: noticeId,
    utm_source: "old",
    utm_id: "old-id",
  });
  assert.deepEqual(Object.fromEntries(new URL(detailDup).searchParams), {
    detailNoticeId: noticeId,
    utm_source: "old",
    utm_id: "old-id",
  });
});

test("same-page query change via history.pushState replaces stale campaign and atTrackId", () => {
  const values = new Map<string, string>();
  const listeners = new Map<string, Set<() => void>>();
  const location = { search: "?utm_content=part%26notice%3Dwrong&atTrackId=first" };
  const history = {
    pushState(_data: unknown, _title: string, url?: string | URL | null) {
      if (typeof url === "string") {
        const idx = url.indexOf("?");
        location.search = idx >= 0 ? url.slice(idx) : "";
      }
    },
    replaceState(_data: unknown, _title: string, url?: string | URL | null) {
      if (typeof url === "string") {
        const idx = url.indexOf("?");
        location.search = idx >= 0 ? url.slice(idx) : "";
      }
    },
  };
  const mockWindow = {
    location,
    history,
    sessionStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    },
    addEventListener(type: string, fn: () => void) {
      const set = listeners.get(type) ?? new Set();
      set.add(fn);
      listeners.set(type, set);
    },
    removeEventListener(type: string, fn: () => void) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(event: Event) {
      for (const fn of listeners.get(event.type) ?? []) fn();
      return true;
    },
  };
  const restoreWindow = replaceGlobal("window", mockWindow);
  const restoreDocument = replaceGlobal("document", { referrer: "" });
  try {
    rememberLandingAttribution();
    let notifications = 0;
    const unsubscribe = subscribeLocationSearch(() => {
      notifications += 1;
    });
    mockWindow.history.pushState(null, "", "/guides/smart-factory-2027?utm_source=next&atTrackId=new");
    assert.equal(notifications, 1);
    const noticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
    const nextUrl = new URL(
      buildGuideAppUrl(
        `https://app.docshunt.ai/start?notice=${noticeId}`,
        "smart-factory-2027",
        campaignSearch(),
        "guide",
        "sf_region_general",
      ),
    );
    assert.deepEqual(Object.fromEntries(nextUrl.searchParams), {
      notice: noticeId,
      utm_source: "next",
      atTrackId: "new",
    });
    // The address the home composer builds when it is submitted. The component itself is checked in the browser.
    assert.equal(
      withVisitSource(landingStartUrl("https://app.docshunt.ai", "")),
      "https://app.docshunt.ai/start?mode=basic&utm_source=next&atTrackId=new",
    );
    unsubscribe();
  } finally {
    restoreDocument();
    restoreWindow();
  }
});
