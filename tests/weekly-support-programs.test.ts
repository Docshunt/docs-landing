import assert from "node:assert/strict";
import test from "node:test";

import {
  buildWeeklyNoticesData,
  inferAudience,
  normalizeRegions,
  normalizeSupportTypes,
  parseDeadlineKst,
} from "../src/server/weekly-support-programs-model.ts";

test("parseDeadlineKst formats timed and date-only deadlines in KST", () => {
  const timed = parseDeadlineKst("2026-12-18T14:00", false);
  assert.equal(timed?.dateKey, "2026-12-18");
  assert.equal(timed?.timeLabel, "14시까지");

  const dateOnly = parseDeadlineKst("2026-12-18T23:59", true);
  assert.equal(dateOnly?.dateKey, "2026-12-18");
  assert.equal(dateOnly?.timeLabel, undefined);
});

test("normalizeRegions extracts canonical provinces and preserves 전국", () => {
  assert.deepEqual(normalizeRegions("서울 중구, 서울"), { regions: ["서울"], regionLabel: "서울" });
  assert.deepEqual(normalizeRegions("경기, 인천"), { regions: ["경기", "인천"], regionLabel: "경기·인천" });
  assert.deepEqual(normalizeRegions("-"), { regions: ["전국"], regionLabel: "전국" });
});

test("normalizeSupportTypes maps raw categories into canonical filter buckets", () => {
  const result = normalizeSupportTypes(["공간 · 입주", "교육 · 멘토링", "행사 · 네트워킹"], "공간 · 입주");
  assert.deepEqual(result.supportTypes, ["공간 · 입주", "교육 · 멘토링"]);
  assert.equal(result.supportTypeLabel, "공간·입주");
});

test("inferAudience distinguishes pre-startup, existing business, and both", () => {
  assert.deepEqual(inferAudience({ title: "예비창업자 창업 아카데미 모집", conditions: [], announcementSummary: null }), ["pre"]);
  assert.deepEqual(inferAudience({ title: "중소기업 수출 바우처 지원사업", conditions: [], announcementSummary: null }), ["biz"]);
  assert.deepEqual(inferAudience({ title: "(예비)창업기업 사업화 지원", conditions: [], announcementSummary: null }), ["pre", "biz"]);
});

test("buildWeeklyNoticesData splits this week and next week in KST and filters expired items", () => {
  // 2026-12-18 10:00 KST (Friday) -> this week ends Sunday 2026-12-20, next week ends Sunday 2026-12-27
  const now = new Date("2026-12-18T01:00:00Z");
  const data = buildWeeklyNoticesData(
    [
      {
        productFileId: "expired",
        title: "이미 마감된 공고",
        deadline: "2026-12-18T09:00",
        deadlineDateOnly: false,
        region: "서울",
        supportTypes: ["사업화 자금"],
        hasApplicationForm: true,
      },
      {
        productFileId: "today-1",
        title: "오늘 14시 마감 공고",
        organizingAgency: "중소벤처기업부",
        deadline: "2026-12-18T14:00",
        deadlineDateOnly: false,
        region: "서울",
        supportTypes: ["사업화 자금"],
        supportAmount: "최대 1억원",
        hasApplicationForm: true,
      },
      {
        productFileId: "tomorrow-1",
        title: "내일 마감 공고",
        deadline: "2026-12-19",
        deadlineDateOnly: true,
        region: "전국",
        supportTypes: ["R&D"],
        hasApplicationForm: false,
      },
      {
        productFileId: "next-week-1",
        title: "다음 주 마감 공고",
        deadline: "2026-12-23T18:00",
        deadlineDateOnly: false,
        region: "부산",
        supportTypes: ["판로 · 마케팅"],
        hasApplicationForm: true,
      },
      {
        productFileId: "too-far",
        title: "다다음 주 마감 공고",
        deadline: "2026-12-30",
        deadlineDateOnly: true,
        region: "서울",
        supportTypes: ["사업화 자금"],
        hasApplicationForm: true,
      },
    ],
    now,
  );

  assert.equal(data.thisWeekEndLabel, "12월 20일(일)");
  assert.equal(data.thisWeekCount, 2);
  assert.equal(data.nextWeekCount, 1);
  assert.equal(data.thisWeek[0]?.heading, "오늘 마감");
  assert.equal(data.thisWeek[0]?.isToday, true);
  assert.equal(data.thisWeek[0]?.items[0]?.timeLabel, "14시까지");
  assert.equal(data.thisWeek[0]?.items[0]?.hasApplicationForm, true);
  assert.equal(data.thisWeek[1]?.heading, "내일 마감");
  assert.equal(data.thisWeek[1]?.items[0]?.hasApplicationForm, false);
  assert.equal(data.nextWeek[0]?.heading, "12월 23일(수) 마감");
  assert.equal(data.nextWeek[0]?.subLabel, "5일 남음");
});
