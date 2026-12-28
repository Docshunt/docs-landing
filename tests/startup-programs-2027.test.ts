import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FIELDS,
  groupByMonth,
  matchProgram,
  matchPrograms,
  noticeLabel,
  noticePeriod,
  noticeStatus,
  pickPrograms,
  REGIONS,
  STAGES,
  upcomingMonth,
  type Conditions,
  type ProgramNotice,
  type StartupProgram,
} from "../src/data/startup-programs-2027/match.ts";
import { PROGRAM_NOTICES } from "../src/data/startup-programs-2027/notices.ts";

const programs = JSON.parse(
  readFileSync(new URL("../src/data/startup-programs-2027/programs.json", import.meta.url), "utf8"),
) as StartupProgram[];
const base: Conditions = { region: "서울", district: "", stage: "2", age: 35, field: "it", restart: false };
const now = new Date("2026-12-28T10:00:00+09:00");

const announced = programs.map((program) => ({ ...program, notice: PROGRAM_NOTICES[program.id] }));

function find(name: string, list: readonly StartupProgram[] = programs) {
  const program = list.find((item) => item.name === name);
  assert.ok(program, name);
  return program;
}

function reason(name: string, patch: Partial<Conditions> = {}) {
  return matchProgram(find(name), { ...base, ...patch })?.reason;
}

function status(name: string, patch: Partial<Conditions> = {}) {
  return matchProgram(find(name), { ...base, ...patch })?.status ?? "none";
}

test("모든 사업의 지역·분야·업력 기준이 화면에서 고를 수 있는 값이다", () => {
  const regions = new Set<string>(["전국", ...REGIONS]);
  const fields = new Set<string>(FIELDS.map(({ id }) => id));
  const boundaries = new Set<number>(STAGES.flatMap(({ years }) => years ?? []));
  assert.equal(new Set(programs.map(({ id }) => id)).size, programs.length);
  for (const program of programs) {
    assert.ok(regions.has(program.region), program.name);
    assert.ok(program.pre || program.biz, program.name);
    assert.ok(program.fields?.every((field) => fields.has(field)) ?? true, program.name);
    for (const years of [program.minYears, program.maxYears, program.newIndustryYears, program.outsideYears?.until]) {
      assert.ok(!years || boundaries.has(years) || program.check, `${program.name} ${years}`);
    }
  }
});

test("업력 경계에서 3년 이내 사업과 3년 초과 사업이 갈린다", () => {
  assert.equal(status("초기창업패키지"), "fit");
  assert.equal(status("창업도약패키지"), "none");
  assert.equal(status("초기창업패키지", { stage: "3" }), "none");
  assert.equal(status("창업도약패키지", { stage: "3" }), "fit");
  assert.equal(status("초기창업패키지", { stage: "pre" }), "none");
});

test("신산업만 더 길게 받는 사업은 확인이 필요하다고 알린다", () => {
  assert.equal(status("청년창업사관학교"), "fit");
  assert.equal(status("청년창업사관학교", { stage: "3" }), "check");
  assert.equal(status("청년창업사관학교", { stage: "7" }), "none");
  assert.equal(status("청년창업사관학교", { age: 40 }), "none");
});

test("모두의 창업은 예비창업자에게만 바로 맞는 사업이다", () => {
  assert.equal(status("모두의 창업", { stage: "pre" }), "fit");
  assert.equal(status("모두의 창업"), "check");
});

test("재창업과 분야 조건이 다르면 보이지 않는다", () => {
  assert.equal(status("재도전성공패키지"), "none");
  assert.equal(status("재도전성공패키지", { restart: true }), "fit");
  assert.equal(status("농식품 벤처육성지원"), "none");
  assert.equal(status("농식품 벤처육성지원", { field: "food" }), "fit");
});

test("시·군·구를 고르지 않으면 확인 필요, 다른 곳이면 제외한다", () => {
  const where = { region: "경북", stage: "0" as const };
  assert.equal(status("창업 첫걸음 지원사업", where), "check");
  assert.equal(status("창업 첫걸음 지원사업", { ...where, district: "안동시" }), "fit");
  assert.equal(status("창업 첫걸음 지원사업", { ...where, district: "구미시" }), "none");
  assert.equal(status("창업 첫걸음 지원사업"), "none");
});

test("먼저 준비할 사업은 조건이 맞고 곧 공고가 나오는 것만 공고 순서로 고른다", () => {
  const picks = pickPrograms(matchPrograms(programs, base), now);
  assert.deepEqual(
    picks.map(({ program }) => program.name),
    ["초기창업패키지", "창업중심대학", "청년창업사관학교"],
  );
  const later = pickPrograms(matchPrograms(programs, base), new Date("2027-03-02T10:00:00+09:00"));
  assert.ok(later.length > 0 && later.every(({ program, status: fit }) => fit === "fit" && (program.month ?? "") >= "2027-03"));
});

test("지난 달 공고는 이미 열렸을 수 있다고 묶고 미정은 맨 뒤에 둔다", () => {
  assert.equal(upcomingMonth(new Date("2027-01-15T10:00:00+09:00")), "2027-01");
  assert.equal(upcomingMonth(new Date("2027-01-31T10:00:00+09:00")), "2027-02");
  const matches = matchPrograms(programs, base);
  const groups = groupByMonth(matches, now);
  assert.equal(groups[0]?.title, "이미 열렸을 수 있어요");
  assert.equal(groups.at(-1)?.key, "z");
  assert.equal(
    groups.reduce((sum, { items }) => sum + items.length, 0),
    matches.length,
  );
});

test("어느 지역이든 예비창업자와 창업기업에게 먼저 준비할 사업이 나온다", () => {
  for (const region of REGIONS) {
    for (const stage of ["pre", "0", "3", "5"] as const) {
      const picks = pickPrograms(matchPrograms(programs, { ...base, region, stage, field: "etc" }), now);
      assert.ok(picks.length > 0, `${region} ${stage}`);
    }
  }
});

/** 업력 구간마다 기대하는 결과를 한 번에 본다. */
function byStage(name: string, patch: Partial<Conditions> = {}) {
  return Object.fromEntries(STAGES.map(({ id }) => [id, status(name, { ...patch, stage: id })]));
}

test("스포츠산업 창업기업 육성 지원: 3년 미만은 맞고, 3~7년은 사회적기업 유형인지 확인한다", () => {
  const name = "스포츠산업 창업기업 육성 지원";
  const expected = { pre: "fit", 0: "fit", 1: "fit", 2: "fit", 3: "check", 5: "check", 7: "none", 10: "none" };
  assert.deepEqual(byStage(name, { field: "cult" }), expected);
  assert.equal(reason(name, { field: "cult", stage: "2" }), "창업 3년 이내 기업");
  assert.match(reason(name, { field: "cult", stage: "3" }) ?? "", /사회적기업 유형만/);
  const picks = pickPrograms(matchPrograms(programs, { ...base, field: "cult", stage: "3" }), now);
  assert.ok(picks.every(({ program }) => program.name !== name));
});

test("창업도시 조성 프로젝트: 예비창업자는 빼고 신산업은 10년까지 확인한다", () => {
  const expected = { pre: "none", 0: "check", 1: "check", 2: "check", 3: "check", 5: "check", 7: "check", 10: "none" };
  assert.deepEqual(byStage("창업도시 조성 프로젝트"), expected);
});

test("청년 IP바우처: 바로 맞는다고 하지 않고 지역·나이·업력 제한을 확인하게 한다", () => {
  assert.equal(status("청년 IP바우처 지원"), "check");
  for (const patch of [{}, { age: 45 }, { stage: "7" }] as const) {
    assert.equal(reason("청년 IP바우처 지원", patch), "지역, 나이, 업력 제한이 있는지 확인해 주세요");
  }
  assert.equal(status("청년 IP바우처 지원", { stage: "pre" }), "none");
  assert.equal(status("청년 IP바우처 지원", { age: 50 }), "none");
});

test("강원 로컬벤처기업 육성사업: 예비와 1~7년은 맞고 1년 미만은 확인한다", () => {
  const expected = { pre: "fit", 0: "check", 1: "fit", 2: "fit", 3: "fit", 5: "fit", 7: "none", 10: "none" };
  assert.deepEqual(byStage("강원 로컬벤처기업 육성사업", { region: "강원" }), expected);
  assert.match(reason("강원 로컬벤처기업 육성사업", { region: "강원", stage: "0" }) ?? "", /1년 미만/);
});

test("유니콘브릿지: 업력과 상관없이 최근 5년 투자 유치액을 확인한다", () => {
  const expected = { pre: "none", 0: "check", 1: "check", 2: "check", 3: "check", 5: "check", 7: "check", 10: "check" };
  assert.deepEqual(byStage("유니콘브릿지"), expected);
  assert.match(reason("유니콘브릿지", { stage: "10" }) ?? "", /투자 유치 50억/);
});

test("사회적기업 창업지원: 5년이 넘으면 법인인지 확인한다", () => {
  const expected = { pre: "check", 0: "check", 1: "check", 2: "check", 3: "check", 5: "check", 7: "check", 10: "check" };
  assert.deepEqual(byStage("사회적기업 창업지원"), expected);
  assert.doesNotMatch(reason("사회적기업 창업지원", { stage: "3" }) ?? "", /법인/);
  assert.match(reason("사회적기업 창업지원", { stage: "5" }) ?? "", /법인/);
});

test("울진군 제안공모: 3~7년 기업도 보이고 청년(19~49세)만 받는다", () => {
  const expected = { pre: "check", 0: "check", 1: "check", 2: "check", 3: "check", 5: "check", 7: "none", 10: "none" };
  const where = { region: "경북", district: "울진군" };
  assert.deepEqual(byStage("제안공모 채택자 창업 지원사업", where), expected);
  const ages = [18, 19, 49, 50].map((age) => status("제안공모 채택자 창업 지원사업", { ...where, age }));
  assert.deepEqual(ages, ["none", "check", "check", "none"]);
});

test("재창업융자: 7년 미만은 맞고 신산업은 10년까지 확인한다", () => {
  const expected = { pre: "fit", 0: "fit", 1: "fit", 2: "fit", 3: "fit", 5: "fit", 7: "check", 10: "none" };
  assert.deepEqual(byStage("재창업융자", { restart: true }), expected);
  assert.equal(reason("재창업융자", { restart: true, stage: "7" }), "신산업 분야면 10년까지 가능해요");
  assert.equal(status("재창업융자"), "none");
});

test("업력 예외가 있어도 나이와 시·군·구 조건은 그대로 거른다", () => {
  const program = { ...find("스포츠산업 창업기업 육성 지원"), ageMax: 39, district: "안동시", districtOnly: true };
  const conditions: Conditions = { ...base, field: "cult", stage: "3", district: "안동시" };
  assert.equal(matchProgram(program, conditions)?.status, "check");
  assert.equal(matchProgram(program, { ...conditions, age: 40 }), null);
  assert.equal(matchProgram(program, { ...conditions, district: "구미시" }), null);
});

test("공고 자료는 있는 사업을 가리키고 시각 형식과 순서가 맞다", () => {
  const ids = new Set(programs.map(({ id }) => id));
  const time = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\+09:00$/;
  for (const [id, notice] of Object.entries(PROGRAM_NOTICES)) {
    assert.ok(ids.has(Number(id)), id);
    assert.match(notice.url, /^https:\/\//);
    assert.match(notice.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(notice.opensAt || notice.guideMonth, `${id} 접수 시작이나 안내할 달이 있어야 한다`);
    assert.ok(!notice.opensAt || notice.closesAt || notice.closesText, `${id} 마감이 있어야 한다`);
    for (const value of [notice.opensAt, notice.closesAt]) assert.ok(!value || (time.test(value) && !Number.isNaN(Date.parse(value))), id);
    if (notice.guideMonth) assert.match(notice.guideMonth, /^\d{4}-\d{2}$/);
    if (notice.opensAt && notice.closesAt) assert.ok(new Date(notice.opensAt) < new Date(notice.closesAt), id);
  }
});

test("융자는 1월 4일 0시부터 모집 중이고 예산 소진 시까지다", () => {
  for (const name of ["창업기업지원자금 융자", "재창업융자"]) {
    const loan = find(name, announced);
    assert.equal(loan.type, "융자·보증");
    assert.equal(noticeLabel(loan, new Date("2027-01-03T23:59:59+09:00")), "모집 예정 · 1월 4일부터");
    assert.equal(noticeLabel(loan, new Date("2027-01-04T00:00:00+09:00")), "모집 중 · 예산 소진 시까지");
    assert.ok(loan.notice);
    assert.equal(noticePeriod(loan.notice), "1월 4일부터 예산 소진 시까지");
    // 재창업융자는 수시 접수라 지역별 신청일 안내가 없다.
    assert.equal(Boolean(loan.notice.periodNote), name === "창업기업지원자금 융자");
  }
});

test("접수일이 아직 없는 공고는 안내할 달까지만 모집 예정이고 지나면 원래 묶음으로 돌아간다", () => {
  const program = find("공공기술기반 시장연계 창업탐색지원", announced);
  assert.equal(noticeLabel(program, now), "모집 예정 · 2월에 신청 안내");
  const later = new Date("2027-03-02T10:00:00+09:00");
  assert.equal(noticeStatus(program, later), null);
  const [match] = matchPrograms([program], { ...base, stage: "pre" });
  assert.ok(match);
  assert.equal(groupByMonth([match], now)[0]?.title, "곧 모집을 시작해요");
  assert.equal(groupByMonth([match], later)[0]?.title, "이미 열렸을 수 있어요");
});

test("공고가 나온 사업은 달과 상관없이 접수 시각으로 추천되고 마감되면 빠진다", () => {
  const notice: ProgramNotice = {
    url: "https://example.com",
    opensAt: "2027-01-05T10:00:00+09:00",
    closesAt: "2027-01-26T16:00:00+09:00",
    checkedAt: "2027-01-05",
  };
  const list = programs.map((program) => (program.name === "초기창업패키지" ? { ...program, notice } : program));
  const program = find("초기창업패키지", list);
  const matches = matchPrograms(list, base);
  const picked = (at: string) => pickPrograms(matches, new Date(at)).some((item) => item.program.id === program.id);
  const group = (at: string) =>
    groupByMonth(matches, new Date(at)).find(({ items }) => items.some((item) => item.program.id === program.id));

  assert.equal(noticeLabel(program, new Date("2027-01-05T09:59:59+09:00")), "모집 예정 · 1월 5일 10:00부터");
  assert.equal(noticeLabel(program, new Date("2027-01-25T10:00:00+09:00")), "모집 중 · 1월 26일 16:00까지");
  assert.equal(noticeLabel(program, new Date("2027-01-26T16:00:00+09:00")), "마감");
  assert.ok(picked("2027-01-04T10:00:00+09:00"));
  assert.ok(picked("2027-01-25T10:00:00+09:00"));
  assert.ok(!picked("2027-01-26T16:00:00+09:00"));
  assert.equal(group("2027-01-25T10:00:00+09:00")?.title, "지금 모집 중이에요");
  const closed = groupByMonth(matches, new Date("2027-01-26T16:00:00+09:00"));
  assert.equal(closed.at(-1)?.title, "모집이 끝났어요");
  assert.equal(
    closed.reduce((sum, { items }) => sum + items.length, 0),
    matches.length,
  );
});

test("예산 소진 시까지 받는 융자는 공고가 나와도 추천을 바꾸지 않고 목록에만 보인다", () => {
  for (const patch of [
    { stage: "pre", age: 29 },
    { stage: "5", age: 45 },
    { stage: "3", restart: true },
  ] as const) {
    for (const at of ["2026-12-28", "2027-01-04", "2027-01-25"]) {
      const date = new Date(`${at}T10:00:00+09:00`);
      const conditions = { ...base, ...patch };
      const ids = (list: StartupProgram[]) => pickPrograms(matchPrograms(list, conditions), date).map(({ program }) => program.id);
      assert.deepEqual(ids(announced), ids(programs));
      const [first] = groupByMonth(matchPrograms(announced, conditions), date);
      assert.ok(first?.items.some(({ program }) => program.name === "창업기업지원자금 융자"));
    }
  }
});
