import assert from "node:assert/strict";
import test from "node:test";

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
  withBlogCtaCampaign,
} from "../src/components/landing/data/attribution.ts";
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

test("falls back safely when session storage access is blocked", () => {
  const blockedStorage = {
    getItem(): string | null {
      throw new DOMException("Blocked", "SecurityError");
    },
    setItem(): void {
      throw new DOMException("Blocked", "SecurityError");
    },
  };

  withBrowser(
    {
      search: "?utm_source=search-ad",
      referrer: "https://www.partner.example/path?view=detail",
      sessionStorage: blockedStorage,
    },
    (location) => {
      assert.doesNotThrow(() => rememberLandingAttribution());
      location.search = "";
      assert.deepEqual(currentAttribution(), { utm_source: "partner.example", utm_medium: "referral" });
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

const blogSlug = "article-a";
const blogNoticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
const blogDefaults = { utm_source: "blog", utm_medium: "owned", utm_campaign: blogSlug, utm_content: "blog_cta" };
const blogCta = `https://app.docshunt.ai/f/template?detailNoticeId=${blogNoticeId}&${new URLSearchParams(blogDefaults)}`;
const blogParams = (searches: string[]) => {
  const href = visit(searches, () => withBlogCtaCampaign(blogCta, blogSlug, currentCampaign()));
  assert.ok(href);
  return Object.fromEntries(new URL(href).searchParams);
};

test("an authored blog fallback follows the visit across articles and keeps the fixed notice ID", () => {
  const query =
    "?utm_source=naver_blog&utm_medium=organic&utm_campaign=example&utm_id=42&atTrackId=track&detailNoticeId=wrong&input=ignored";
  assert.deepEqual(blogParams([query, "", "?utm_medium=owned&utm_campaign=another-article", "?utm_source=%20"]), {
    detailNoticeId: blogNoticeId,
    utm_source: "naver_blog",
    utm_medium: "organic",
    utm_campaign: "example",
    utm_id: "42",
    atTrackId: "track",
  });
});

test("direct or blank tags keep blog defaults, and a tracking ID alone adds to them", () => {
  assert.deepEqual(blogParams([""]), { detailNoticeId: blogNoticeId, ...blogDefaults });
  assert.deepEqual(blogParams(["?utm_source=%20&utm_medium=&input=ignored"]), { detailNoticeId: blogNoticeId, ...blogDefaults });
  assert.deepEqual(blogParams(["?atTrackId=track"]), { detailNoticeId: blogNoticeId, ...blogDefaults, atTrackId: "track" });
});

test("an explicit campaign or guide CTA is not treated as a blog fallback", () => {
  for (const href of [
    blogCta.replace("utm_campaign=article-a", "utm_campaign=editorial"),
    blogCta.replace("utm_content=blog_cta", "utm_content=special-cta"),
    blogCta.replace("utm_source=blog", "utm_source=guide"),
    blogCta + "&utm_id=explicit",
  ]) {
    assert.equal(withBlogCtaCampaign(href, blogSlug, ad), undefined);
    assert.equal(withCampaign(href, ad), href);
  }
  assert.equal(withBlogCtaCampaign(blogCta, "article-b", ad), undefined);
});

test("a search visit without a campaign adds nothing outside the home entry", () => {
  const google = "https://www.google.com/";
  assert.equal(
    visit([""], () => withCampaign(PRICING, currentCampaign()), google),
    PRICING,
  );
  assert.equal(visit([""], campaignSearch, google), "");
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
    unsubscribe();
  } finally {
    restoreDocument();
    restoreWindow();
  }
});
