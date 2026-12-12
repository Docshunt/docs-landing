import assert from "node:assert/strict";
import test from "node:test";
import { landingStartUrl } from "../src/components/landing/data/start-url.ts";

const origin = "https://app.example.org";
test("한글·특수문자를 인코딩하고 공고에서만 notice를 넘긴다", () => {
  const url = new URL(landingStartUrl(origin, "공고/1", { line: "  매장 & AI + 1  " }));
  assert.equal(url.pathname, "/start");
  assert.deepEqual(Object.fromEntries(url.searchParams), { notice: "공고/1", line: "매장 & AI + 1" });
  assert.equal(new URL(landingStartUrl(origin, undefined, { line: "" })).search, "?mode=basic&line=");
});
test("앱에 최대 500자를 전달한다", () => {
  const line = "🧑".repeat(501);
  assert.equal(new URL(landingStartUrl(origin, undefined, { line })).searchParams.get("line"), "🧑".repeat(500));
});
test("업로드 진입은 공고를 보존하고 입력 내용을 전달하지 않는다", () => {
  assert.deepEqual(Object.fromEntries(new URL(landingStartUrl(origin, "id", { upload: true })).searchParams), {
    notice: "id",
    upload: "1",
  });
});
