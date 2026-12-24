import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

import type { CalendarItem } from "../src/data/support-calendar/types.ts";

register("../scripts/tests/src-alias-loader.mjs", import.meta.url);
const { CALENDAR_NOTICES, CALENDAR_PROGRAMS, calendarItems, noticeStatus, plannedMonthLabel, regionsFromText } =
  await import("../src/data/support-calendar/index.ts");
const { CALENDAR_ACTIONS } = await import("../src/data/support-calendar/actions.ts");
const { FIELD_OPTIONS, filterCalendar, groupByMonth, readCalendarFilters, writeCalendarFilters } =
  await import("../src/data/support-calendar/filters.ts");
const { GUIDE_PAGES } = await import("../src/data/guides/index.ts");

const item = (patch: Partial<CalendarItem>): CalendarItem => ({
  id: "a",
  name: "사업",
  noticeName: null,
  ministry: "중소벤처기업부",
  field: "사업화",
  target: null,
  months: ["2027-01"],
  monthLabel: "1월",
  alwaysOpen: false,
  stages: ["예비"],
  stagesUnsure: false,
  youthOnly: false,
  regions: [],
  regionNote: null,
  direct: true,
  applicant: "창업기업·예비창업자",
  isLoan: false,
  page: 5,
  status: "planned",
  noticeUrl: null,
  closesLabel: null,
  action: null,
  ...patch,
});
const ids = (items: CalendarItem[]) => items.map(({ id }) => id);

test("거른 상태를 주소에 남기고 utm은 그대로 둔다", () => {
  const search = writeCalendarFilters("?utm_source=instagram&utm_medium=dm", { stage: "pre", view: "list", all: true });
  assert.equal(search, "?utm_source=instagram&utm_medium=dm&stage=pre&view=list&all=1");
  assert.deepEqual(readCalendarFilters(search), { stage: "pre", age: "", region: "", field: "", all: true, view: "list" });
  assert.equal(writeCalendarFilters(search, { stage: "", view: "month", all: false }), "?utm_source=instagram&utm_medium=dm");
  assert.equal(readCalendarFilters("?stage=nope&view=x").stage, "");
});

test("단계로 거르면 제한 없음은 넣고, 단계를 알 수 없는 사업은 따로 돌려준다", () => {
  const items = [
    item({ id: "pre" }),
    item({ id: "any", stages: ["제한 없음"] }),
    item({ id: "y3", stages: ["3년 이내"] }),
    item({ id: "unknown", stages: [] }),
    item({ id: "pre-or-more", stages: ["예비"], stagesUnsure: true }),
    item({ id: "host", stages: [], direct: false }),
  ];
  const result = filterCalendar(items, readCalendarFilters("?stage=pre"));
  assert.deepEqual([ids(result.matched), ids(result.unsure)], [["pre", "any", "pre-or-more"], ["unknown"]]);
  const y3 = filterCalendar(items, readCalendarFilters("?stage=y3"));
  assert.deepEqual(
    [ids(y3.matched), ids(y3.unsure)],
    [
      ["any", "y3"],
      ["unknown", "pre-or-more"],
    ],
  );
  assert.equal(filterCalendar(items, readCalendarFilters("")).matched.length, 5);
  assert.equal(filterCalendar(items, readCalendarFilters("?all=1")).matched.length, 6);
});

test("지역을 고르면 지역 제한이 없는 사업과 그 지역 사업만 남긴다", () => {
  const items = [item({ id: "all" }), item({ id: "busan", regions: ["부산"] }), item({ id: "incheon", regions: ["인천"] })];
  assert.deepEqual(ids(filterCalendar(items, readCalendarFilters("?region=busan")).matched), ["all", "busan"]);
  assert.deepEqual(regionsFromText("충청남도 소재"), ["충남"]);
  assert.equal(regionsFromText("비수도권 소재").includes("서울"), false);
  assert.equal(regionsFromText("비수도권 소재").length, 14);
  assert.deepEqual(regionsFromText(null), []);
});

test("이번 달부터 놓고 상시, 미정, 지난 달을 뒤에 둔다. 두 달에 걸친 사업은 두 달 모두에 넣는다", () => {
  const items = [
    item({ id: "none", months: [] }),
    item({ id: "always", months: [], alwaysOpen: true }),
    item({ id: "dec", months: ["2026-12"] }),
    item({ id: "both", months: ["2027-01", "2027-02"] }),
  ];
  const order = (now: string) => groupByMonth(items, now).map(({ month, title, items: rows }) => [month, title, ...ids(rows)]);
  const january = ["2027-01", "1월", "both"];
  const february = ["2027-02", "2월", "both"];
  const undated = [
    ["always", "상시·수시", "always"],
    ["undated", "예정 월 미정", "none"],
  ];
  const december = ["2026-12", "2026년 12월", "dec"];
  assert.deepEqual(order("2026-12"), [december, january, february, ...undated]);
  assert.deepEqual(order("2027-01"), [january, february, ...undated, december]);
});

test("예정 월은 원문 표기에서 연도 표시만 덜어 낸다", () => {
  const label = (plannedMonthText: string | null, plannedMonths: string[] = []) => plannedMonthLabel({ plannedMonthText, plannedMonths });
  assert.equal(label("’27.2월 또는 3월"), "2월 또는 3월");
  assert.equal(label("’27.1~2월"), "1~2월");
  assert.equal(label("’26.12월"), "2026년 12월");
  assert.equal(label("’27.2월 ’27.6월"), "2월, 6월");
  assert.equal(label("미정"), "미정");
  assert.equal(label(null), "미정");
  assert.equal(label("①(사전기획) ’27.5월 ②(성장연계) ’27.3월", ["2027-03", "2027-05"]), "3월, 5월");
});

test("공고 한 줄로 상태가 바뀌고 마감 시각이 지나면 저절로 마감이 된다", () => {
  const notice = { status: "open", url: "https://www.k-startup.go.kr/", closesAt: "2027-02-13T16:00:00+09:00" };
  assert.equal(noticeStatus(undefined), "planned");
  assert.equal(noticeStatus(notice, Date.parse("2027-02-13T06:59:59Z")), "open");
  assert.equal(noticeStatus(notice, Date.parse("2027-02-13T07:00:00Z")), "closed");
  assert.equal(noticeStatus({ status: "open", url: notice.url }), "open");
  assert.equal(noticeStatus({ status: "closed" }), "closed");
});

test("자료와 버튼·공고 표의 id가 맞고 안내 주소가 실제로 있다", () => {
  const known = new Set(CALENDAR_PROGRAMS.map(({ id }) => id));
  assert.equal(known.size, CALENDAR_PROGRAMS.length);
  for (const id of [...Object.keys(CALENDAR_ACTIONS), ...Object.keys(CALENDAR_NOTICES)]) assert.ok(known.has(id), `모르는 id: ${id}`);
  for (const [id, { status, url, closesAt }] of Object.entries(CALENDAR_NOTICES)) {
    assert.ok(["open", "closed"].includes(status), `${id}: 모르는 상태 ${status}`);
    assert.ok(status !== "open" || url?.startsWith("https://"), `${id}: 모집 중이면 공고 주소가 있어야 한다`);
    assert.ok(!closesAt || (/[+-]\d{2}:\d{2}$/.test(closesAt) && Date.parse(closesAt)), `${id}: closesAt에 시간대가 없다`);
  }
  for (const action of Object.values(CALENDAR_ACTIONS)) {
    if (!("href" in action)) continue;
    const [path, hash] = action.href.split("#");
    const guide = GUIDE_PAGES.find(({ slug }) => path === `/guides/${slug}`);
    assert.ok(guide, `없는 안내: ${action.href}`);
    if (hash) assert.ok(guide.sections.some((section) => section.id === hash) || hash === "", `없는 위치: ${action.href}`);
  }
  const fields = FIELD_OPTIONS.map(({ label }) => label);
  for (const { id, field, months, monthLabel } of calendarItems()) {
    assert.ok(fields.includes(field), `${id}: 분야 거르기에 없는 분류 ${field}`);
    assert.ok(monthLabel && !/['’‘]/.test(monthLabel), `${id}: 예정 월 표시 ${monthLabel}`);
    for (const month of months) assert.match(month, /^202[67]-\d{2}$/);
  }
});
