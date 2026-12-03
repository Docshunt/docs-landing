import assert from "node:assert/strict";
import test from "node:test";

import { appendAttribution, attributionFromReferrer, resolveAttribution } from "../src/components/landing/data/attribution.ts";

test("keeps the campaign in the link the visitor opened", () => {
  assert.deepEqual(
    resolveAttribution({
      search: "?utm_source=google&utm_medium=cpc&utm_campaign=24545967532",
      stored: { utm_source: "ig", utm_medium: "paid" },
      referrer: "https://www.google.com/",
    }),
    { utm_source: "google", utm_medium: "cpc", utm_campaign: "24545967532" },
  );
});

test("uses the campaign seen earlier in the visit after moving to another page", () => {
  assert.deepEqual(
    resolveAttribution({
      search: "",
      stored: { utm_source: "naver", utm_medium: "cpc", utm_campaign: "docshunt_powerlink" },
      referrer: "https://docshunt.ai/pricing",
    }),
    { utm_source: "naver", utm_medium: "cpc", utm_campaign: "docshunt_powerlink" },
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
  assert.deepEqual(attributionFromReferrer("https://www.k-startup.go.kr/notice"), {
    utm_source: "k-startup.go.kr",
    utm_medium: "referral",
  });
  assert.deepEqual(attributionFromReferrer("https://docshunt.ai/blog_list"), {});
  assert.deepEqual(attributionFromReferrer(""), {});
});

test("adds the source to the app link without replacing its own parameters", () => {
  assert.equal(
    appendAttribution("https://app.docshunt.ai/?utm_source=blog", { utm_source: "google", utm_medium: "organic" }),
    "https://app.docshunt.ai/?utm_source=blog&utm_medium=organic",
  );
  assert.equal(appendAttribution("https://app.docshunt.ai", {}), "https://app.docshunt.ai/");
});
