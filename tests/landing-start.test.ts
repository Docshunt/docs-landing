import assert from "node:assert/strict";
import test from "node:test";

import { landingStartUrl, limitBusinessLine } from "../src/components/landing/data/start-url.ts";

test("적은 사업은 기본 사업계획서 폼으로 그대로 전달한다", () => {
  const url = new URL(landingStartUrl("https://app.docshunt.ai", "  매장 & 재고 #1 "));
  assert.equal(url.pathname, "/start");
  assert.deepEqual(Object.fromEntries(url.searchParams), { mode: "basic", line: "매장 & 재고 #1" });
});

test("빈 칸으로 시작하면 사업 글 없이 폼만 연다", () => {
  assert.equal(landingStartUrl("https://app.docshunt.ai", "  "), "https://app.docshunt.ai/start?mode=basic");
});

test("500자를 글자 단위로 자른다", () => {
  assert.equal(limitBusinessLine("🧑".repeat(501)), "🧑".repeat(500));
});
