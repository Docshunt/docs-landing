import assert from "node:assert/strict";
import test from "node:test";

import { appUrlWithAttribution } from "../../src/components/landing/data/app-url.ts";

const APP = "https://app.docshunt.ai";
const naverAd = "utm_source=naver&utm_medium=cpc&utm_campaign=docshunt_powerlink&utm_content=s1";
const appParams = (search) => new URL(appUrlWithAttribution(APP, search)).searchParams;

test("utm_term이 없으면 네이버 등록 키워드(n_keyword)를 utm_term으로 넘긴다", () => {
  const params = appParams(`?${naverAd}&n_keyword=keyword_a&n_media=27758`);
  assert.equal(params.get("utm_term"), "keyword_a");
  assert.equal(params.get("utm_content"), "s1");
  assert.equal(params.has("n_keyword"), false);
  assert.equal(params.has("n_media"), false);
});

test("utm_term이 이미 있으면 n_keyword로 바꾸지 않는다", () => {
  assert.equal(appParams(`?${naverAd}&utm_term=landing_term&n_keyword=keyword_a`).get("utm_term"), "landing_term");
});

test("실제 검색어(n_query)는 넘기지 않는다", () => {
  const url = appUrlWithAttribution(APP, `?${naverAd}&n_query=raw_query`);
  assert.equal(new URL(url).searchParams.has("utm_term"), false);
  assert.equal(url.includes("raw_query"), false);
});

test("한글 키워드는 앱 주소에서 한 번만 인코딩된다", () => {
  const url = appUrlWithAttribution(APP, `?${naverAd}&n_keyword=${encodeURIComponent("AI사업계획서")}`);
  assert.equal(url, `${APP}/?${naverAd}&utm_term=${encodeURIComponent("AI사업계획서")}`);
});

test("180자를 넘는 키워드는 180자로 자른다", () => {
  assert.equal(appParams(`?n_keyword=${"가".repeat(200)}`).get("utm_term"), "가".repeat(180));
});

test("광고 값이 없으면 앱 주소를 그대로 둔다", () => {
  assert.equal(appUrlWithAttribution(APP, ""), `${APP}/`);
});
