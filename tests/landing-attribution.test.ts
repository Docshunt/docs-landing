import assert from "node:assert/strict";
import test from "node:test";

import {
  appendAttribution,
  attributionFromReferrer,
  attributionFromParams,
  ATTRIBUTION_KEYS,
  currentAttribution,
  rememberLandingAttribution,
  resolveAttribution,
} from "../src/components/landing/data/attribution.ts";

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
