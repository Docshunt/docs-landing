import assert from "node:assert/strict";
import test from "node:test";

import { buildGuideAppUrl } from "../../src/components/site/molecules/guide/guide-app-url.ts";

const APP = "https://app.docshunt.ai/business-plan";

test("utm 없이 들어오면 페이지 값을 붙인다", () => {
  assert.equal(
    buildGuideAppUrl(APP, "startup-integrated-notice"),
    `${APP}?utm_source=guide&utm_medium=owned&utm_campaign=startup-integrated-notice`,
  );
});

test("들어온 utm은 그대로 넘기고 페이지 값으로 채우지 않는다", () => {
  const url = new URL(
    buildGuideAppUrl(APP, "startup-integrated-notice", "?utm_source=naver&utm_medium=cpc&utm_term=통합공고&utm_id=42&x=1"),
  );
  assert.equal(url.origin + url.pathname, APP);
  assert.deepEqual(Object.fromEntries(url.searchParams), { utm_source: "naver", utm_medium: "cpc", utm_term: "통합공고", utm_id: "42" });
});

test("atTrackId는 utm이 없어도 넘기고 페이지 값을 함께 붙인다", () => {
  const url = new URL(buildGuideAppUrl(APP, "startup-integrated-notice", "?atTrackId=abc"));
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    atTrackId: "abc",
    utm_source: "guide",
    utm_medium: "owned",
    utm_campaign: "startup-integrated-notice",
  });
});
