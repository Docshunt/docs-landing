import assert from "node:assert/strict";
import test from "node:test";

import { isSupportProgramClosed, supportProgramSitemapUrls } from "../../src/seo/support-programs-xml.ts";

const now = new Date("2026-11-22T12:00:00+09:00");
const program = (id, deadline, extra = {}) => ({
  productFileId: id,
  title: id,
  deadline,
  supportTypes: [],
  businessFields: [],
  supportContent: [],
  ...extra,
});

test("마감 시각이 지난 공고만 닫힌 것으로 본다", () => {
  assert.equal(isSupportProgramClosed(program("a", "2026-11-22T11:59", { deadlineDateOnly: false }), now), true);
  assert.equal(isSupportProgramClosed(program("b", "2026-11-22T12:30", { deadlineDateOnly: false }), now), false);
  assert.equal(isSupportProgramClosed(program("c", "2026-11-22", { deadlineDateOnly: true }), now), false);
  assert.equal(isSupportProgramClosed(program("d", "2026-11-21", { deadlineDateOnly: true }), now), true);
  assert.equal(isSupportProgramClosed(program("e", null), now), false);
  assert.equal(isSupportProgramClosed(program("f", "마감 시"), now), false);
});

test("사이트맵에는 마감 전 공고만 lastmod와 함께 들어간다", () => {
  const urls = supportProgramSitemapUrls(
    [
      program("open", "2026-12-01T22:00", { deadlineDateOnly: false, createdAt: "2026-11-20T19:28:24.023228" }),
      program("closed", "2026-11-01T18:00", { deadlineDateOnly: false }),
      program("none", null),
    ],
    now,
  );
  assert.deepEqual(
    urls.map((url) => [url.loc, url.lastmod]),
    [
      ["/support-programs/open", "2026-11-20"],
      ["/support-programs/none", undefined],
    ],
  );
});

test("마감일을 한국어 날짜로 보여준다", async () => {
  const { formatSupportProgramDeadline } = await import("../../src/server/support-programs.ts");
  assert.equal(formatSupportProgramDeadline({ deadline: "2026-12-03T18:00", deadlineDateOnly: false }), "2026년 12월 3일(목) 18:00");
  assert.equal(formatSupportProgramDeadline({ deadline: "2026-11-24T23:59:59", deadlineDateOnly: false }), "2026년 11월 24일(화)");
  assert.equal(formatSupportProgramDeadline({ deadline: "2026-11-24", deadlineDateOnly: true }), "2026년 11월 24일(화)");
  assert.equal(formatSupportProgramDeadline({ deadline: "상시", deadlineDateOnly: true }), "상시");
  assert.equal(formatSupportProgramDeadline({ deadline: null }), undefined);
});

test("공고 출처를 화면 이름으로 보여주고, 직접 올린 공고는 숨기고, 모르는 값은 그대로 둔다", async () => {
  const { supportProgramSourceLabel } = await import("../../src/server/support-programs.ts");
  assert.equal(supportProgramSourceLabel("kstartup"), "K-Startup");
  assert.equal(supportProgramSourceLabel("bizinfo"), "기업마당");
  assert.equal(supportProgramSourceLabel("manual_template"), undefined);
  assert.equal(supportProgramSourceLabel("new_source"), "new_source");
});
