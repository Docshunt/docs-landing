import assert from "node:assert/strict";
import test from "node:test";

import { appendAttribution } from "../src/components/landing/data/attribution.ts";
import { landingStartUrl, limitBusinessLine } from "../src/components/landing/data/start-url.ts";

test("적은 사업은 # 뒤에만 실려 앱이 읽는 방식으로 그대로 돌아온다", () => {
  const line = "매장 & 재고 #1 100% a+b=c?\n둘째 줄 🧑";
  const url = new URL(appendAttribution(landingStartUrl("https://app.docshunt.ai", `  ${line} `), { utm_source: "naver" }));
  assert.equal(url.pathname, "/start");
  assert.equal(url.search, "?mode=basic&utm_source=naver");
  // The app (docs-front apps/web/index.html) reads the line exactly like this.
  assert.equal(new URLSearchParams(url.hash.slice(1)).get("line"), line);
});

test("빈 칸으로 시작하면 사업 글 없이 폼만 연다", () => {
  assert.equal(landingStartUrl("https://app.docshunt.ai", "  "), "https://app.docshunt.ai/start?mode=basic");
});

test("500자를 글자 단위로 자른다", () => {
  assert.equal(limitBusinessLine("🧑".repeat(501)), "🧑".repeat(500));
});
