import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

import type { CalendarItem } from "../src/data/support-calendar/types.ts";

register("../scripts/tests/src-alias-loader.mjs", import.meta.url);
const { CALENDAR_NOTICES, CALENDAR_PROGRAMS, calendarItems, noticeStatus, plannedMonthLabel, regionsFromText, startMonth } =
  await import("../src/data/support-calendar/index.ts");
const { CALENDAR_GUIDES, calendarAction } = await import("../src/data/support-calendar/actions.ts");
const {
  FIELD_OPTIONS,
  STAGE_OPTIONS,
  calendarSummary,
  filterCalendar,
  groupByMonth,
  initiallyOpen,
  readCalendarFilters,
  writeCalendarFilters,
} = await import("../src/data/support-calendar/filters.ts");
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
  unsure: [],
  excludedStages: [],
  youthOnly: false,
  regions: [],
  regionNote: null,
  direct: true,
  applicantNote: null,
  isLoan: false,
  hasGuarantee: false,
  page: 5,
  status: "planned",
  noticeUrl: null,
  opensLabel: null,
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
    item({ id: "pre-or-more", stages: ["예비"], unsure: ["stages"] }),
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
  const mixed = [
    item({ id: "by-part", stages: ["3년 이내", "제한 없음"], unsure: ["stages"] }),
    item({ id: "never-pre", stages: [], excludedStages: ["예비"] }),
  ];
  const pre = filterCalendar(mixed, readCalendarFilters("?stage=pre"));
  assert.deepEqual([ids(pre.matched), ids(pre.unsure)], [[], ["by-part"]]);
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

test("나이와 지역도 원문으로 확실하지 않으면 숨기지 않고 따로 돌려준다", () => {
  const items = [
    item({ id: "all" }),
    item({ id: "youth", youthOnly: true }),
    item({ id: "youth-unsure", youthOnly: true, unsure: ["ageLimit"] }),
    item({ id: "busan", regions: ["부산"] }),
    item({ id: "busan-unsure", regions: ["부산"], unsure: ["regionLimit"] }),
    item({ id: "somewhere", unsure: ["regionLimit"] }),
  ];
  const split = (search: string) => {
    const { matched, unsure } = filterCalendar(items, readCalendarFilters(search));
    return [ids(matched), ids(unsure)];
  };
  assert.deepEqual(split("?region=seoul"), [
    ["all", "youth", "youth-unsure"],
    ["busan-unsure", "somewhere"],
  ]);
  assert.deepEqual(split("?region=busan"), [["all", "youth", "youth-unsure", "busan", "busan-unsure"], ["somewhere"]]);
  assert.deepEqual(split("?age=40plus"), [["all", "busan", "busan-unsure", "somewhere"], ["youth-unsure"]]);
  assert.deepEqual(split("?age=youth"), [["youth", "youth-unsure"], []]);
  // 대표자가 청년 또는 중년인 보증은 어느 나이를 골라도 숨기지 않는다.
  for (const age of ["youth", "40plus"]) {
    const { unsure } = filterCalendar(calendarItems(), readCalendarFilters(`?age=${age}`));
    assert.ok(ids(unsure).includes("kodit-youth-midlife"), age);
  }
});

test("모집 중인 것이 융자뿐이면 접어 두고, 지원금 공고가 열리면 펴고 융자를 뒤에 둔다", () => {
  const loan = item({ id: "loan", status: "open", isLoan: true });
  const grant = item({ id: "grant", status: "open" });
  const january = item({ id: "jan" });
  const opened = (items: CalendarItem[]) => initiallyOpen(groupByMonth(items, "2027-01"));
  assert.deepEqual(opened([loan, january]), ["2027-01"]);
  assert.deepEqual(opened([loan, grant, january]), ["open", "2027-01"]);
  assert.deepEqual(opened([loan, item({ id: "guarantee", months: [], field: "융자·보증" })]), ["open", "undated"]);
  assert.deepEqual(ids(groupByMonth([loan, grant], "2027-01")[0]?.items ?? []), ["grant", "loan"]);
});

test("바로 앞 달을 맨 위에 두고 시작하는 달부터 놓는다. 상시, 미정, 더 지난 달은 뒤에 둔다. 두 달에 걸친 사업은 두 달 모두에 넣는다", () => {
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
  assert.deepEqual(order("2027-01"), [december, january, february, ...undated]);
  assert.deepEqual(order("2027-02"), [january, february, ...undated, december]);
  assert.deepEqual(order("2027-03"), [february, ...undated, december, january]);
  // 모집 중인 사업은 지난 달이나 두 달에 걸친 사업이라도 맨 위에 한 번만 나온다.
  const open = groupByMonth(
    [
      ...items,
      item({ id: "old", months: ["2026-12"], status: "open" }),
      item({ id: "two", months: ["2027-02", "2027-03"], status: "open" }),
    ],
    "2027-02",
  );
  assert.deepEqual([open[0]?.title, ids(open[0]?.items ?? [])], ["지금 모집 중", ["old", "two"]]);
  assert.deepEqual(
    open.slice(1).map(({ month }) => month),
    ["2027-01", "2027-02", "always", "undated", "2026-12"],
  );
  assert.equal(startMonth(Date.parse("2026-12-24T00:00:00Z")), "2027-01");
  assert.equal(startMonth(Date.parse("2027-01-31T15:00:00Z")), "2027-02");
});

test("위쪽 문장의 개수는 어떤 단계를 골라도 월 줄의 개수와 같다", () => {
  for (const [now, month] of [
    ["2026-12-24T00:00:00Z", "2027-01"],
    ["2027-01-05T00:00:00Z", "2027-01"],
    ["2027-03-02T00:00:00Z", "2027-03"],
  ] as const) {
    for (const stage of ["", ...STAGE_OPTIONS.map(({ value }) => value)]) {
      const { matched, unsure } = filterCalendar(calendarItems(Date.parse(now)), readCalendarFilters(`?stage=${stage}`));
      const groups = groupByMonth([...matched, ...unsure], month);
      const counted = groups.find(({ isOpenNow }) => isOpenNow) ?? groups.find((group) => group.month >= month && group.month < "2028");
      const [total, count] = calendarSummary(groups).match(/\d+(?=개)/g) ?? [];
      assert.deepEqual([Number(total), Number(count)], [matched.length + unsure.length, counted?.items.length], `${now} ${stage}`);
    }
  }
  assert.equal(calendarSummary([]), "맞는 사업이 없어요.");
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

test("접수 시작, 마감, 지난 예정 월에 맞춰 상태가 저절로 바뀐다", () => {
  const at = (text: string) => Date.parse(text);
  const notice = { status: "open", url: "https://www.k-startup.go.kr/", closesAt: "2027-02-13T16:00:00+09:00" };
  assert.equal(noticeStatus(notice, [], at("2027-02-13T06:59:59Z")), "open");
  assert.equal(noticeStatus(notice, [], at("2027-02-13T07:00:00Z")), "closed");
  assert.equal(noticeStatus({ status: "open", url: notice.url }, []), "open");
  assert.equal(noticeStatus({ status: "closed" }, []), "closed");
  assert.equal(noticeStatus({ status: "planned", url: notice.url }, ["2026-12"], at("2027-03-01T00:00:00Z")), "announced");
  const dated = { status: "planned", url: notice.url, opensAt: "2026-12-29T00:00:00+09:00", closesAt: "2027-01-13T16:00:00+09:00" };
  assert.equal(noticeStatus(dated, [], at("2026-12-28T14:59:59Z")), "scheduled");
  assert.equal(noticeStatus(dated, [], at("2026-12-28T15:00:00Z")), "open");
  assert.equal(noticeStatus(dated, [], at("2027-01-13T07:00:00Z")), "closed");
  // 두 달에 걸친 사업은 뒤의 달까지 지나야 확인 중이 된다.
  assert.equal(noticeStatus(undefined, ["2027-01", "2027-02"], at("2027-02-28T14:59:59Z")), "planned");
  assert.equal(noticeStatus(undefined, ["2027-01", "2027-02"], at("2027-02-28T15:00:00Z")), "checking");
  assert.equal(noticeStatus(undefined, [], at("2027-12-31T00:00:00Z")), "planned");
});

test("확인한 공고는 날짜와 원문 주소가 화면에 나온다", () => {
  const loan = (now: string) => calendarItems(Date.parse(now)).find(({ id }) => id === "startup-fund-loan");
  assert.deepEqual(
    ["2026-12-24T00:00:00Z", "2027-01-04T00:00:00Z"].map((now) => [loan(now)?.status, loan(now)?.opensLabel, loan(now)?.closesLabel]),
    [
      ["scheduled", "1월 4일부터 접수", "예산 소진 시까지"],
      ["open", "1월 4일부터 접수", "예산 소진 시까지"],
    ],
  );
  assert.ok(loan("2026-12-24T00:00:00Z")?.noticeUrl?.startsWith("https://www.mss.go.kr/"));
});

test("자료와 버튼·공고 표의 id가 맞고 안내 주소가 실제로 있다", () => {
  const known = new Set(CALENDAR_PROGRAMS.map(({ id }) => id));
  assert.equal(known.size, CALENDAR_PROGRAMS.length);
  for (const id of [...Object.keys(CALENDAR_GUIDES), ...Object.keys(CALENDAR_NOTICES)]) assert.ok(known.has(id), `모르는 id: ${id}`);
  for (const [id, notice] of Object.entries(CALENDAR_NOTICES)) {
    const { status, url, opensAt, closesAt } = notice;
    assert.ok(["planned", "open", "closed"].includes(status), `${id}: 모르는 상태 ${status}`);
    assert.ok(status === "closed" || url?.startsWith("https://"), `${id}: 공고 주소가 있어야 한다`);
    for (const time of [opensAt, closesAt]) {
      assert.ok(!time || (/[+-]\d{2}:\d{2}$/.test(time) && Date.parse(time)), `${id}: 시각에 시간대가 없다`);
    }
    // 화면에 쓰지 않는 칸은 저장소에 넣지 않는다.
    const allowed = ["status", "url", "opensAt", "closesAt", "closesText"];
    assert.deepEqual(
      Object.keys(notice).filter((key) => !allowed.includes(key)),
      [],
    );
  }
  for (const href of Object.values(CALENDAR_GUIDES)) {
    const [path, hash] = href.split("#");
    const guide = GUIDE_PAGES.find(({ slug }) => path === `/guides/${slug}`);
    assert.ok(guide, `없는 안내: ${href}`);
    if (hash)
      assert.ok(
        guide.sections.some((section) => section.id === hash),
        `없는 위치: ${href}`,
      );
  }
  // 양식 링크는 안내 페이지의 시작 버튼과 같다. 양식이 없는 모두의 창업에는 넣지 않는다.
  assert.match(calendarAction("early-startup-package")?.form?.path ?? "", /^\/f\/template\?detailNoticeId=8a7e3c98/);
  assert.equal(calendarAction("modoo-startup")?.form, null);
  assert.equal(calendarAction("unicorn-bridge"), null);
  // 직접 신청하지 않는 사업에는 무엇을 뽑는 공고인지 빠짐없이 적는다.
  for (const { id, direct, applicantNote } of calendarItems()) assert.equal(applicantNote === null, direct, id);
  const fields = FIELD_OPTIONS.map(({ label }) => label);
  for (const { id, field, months, monthLabel } of calendarItems()) {
    assert.ok(fields.includes(field), `${id}: 분야 거르기에 없는 분류 ${field}`);
    assert.ok(monthLabel && !/['’‘]/.test(monthLabel), `${id}: 예정 월 표시 ${monthLabel}`);
    for (const month of months) assert.match(month, /^202[67]-\d{2}$/);
  }
});
