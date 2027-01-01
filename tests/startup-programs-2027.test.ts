import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FIELDS,
  groupByMonth,
  matchProgram,
  matchPrograms,
  REGIONS,
  STAGES,
  SUPPORT_TYPES,
  upcomingMonth,
  type Conditions,
  type StartupProgram,
} from "../src/data/startup-programs-2027/match.ts";

const programs = JSON.parse(
  readFileSync(new URL("../src/data/startup-programs-2027/programs.json", import.meta.url), "utf8"),
) as StartupProgram[];
const base: Conditions = { region: "서울", district: "", stage: "0", age: 35, fields: ["it"], restart: false, types: [] };
const now = new Date("2026-12-28T10:00:00+09:00");

function status(name: string, patch: Partial<Conditions> = {}) {
  const program = programs.find((item) => item.name === name);
  assert.ok(program, name);
  const match = matchProgram(program, { ...base, ...patch });
  return !match ? "none" : match.reason ? "check" : "fit";
}

test("모든 사업의 지역·분야가 화면에서 고를 수 있는 값이다", () => {
  const regions = new Set<string>(["전국", ...REGIONS]);
  const fields = new Set<string>(FIELDS.map(({ id }) => id));
  assert.equal(new Set(programs.map(({ id }) => id)).size, programs.length);
  for (const program of programs) {
    assert.ok(regions.has(program.region), program.name);
    assert.ok(program.pre || program.biz, program.name);
    assert.ok(program.fields?.every((field) => fields.has(field)) ?? true, program.name);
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

test("고른 업력에 일부만 걸치는 사업은 보이고 업력을 확인하게 한다", () => {
  const program = { ...programs[0]!, id: 9999, pre: false, biz: true, region: "전국", type: "R&D" } as StartupProgram;
  for (const key of [
    "minYears",
    "maxYears",
    "newIndustryYears",
    "outsideYears",
    "early",
    "check",
    "checkBusiness",
    "restart",
    "fields",
    "ageMin",
    "ageMax",
    "youth",
    "district",
  ] as const)
    delete program[key];
  const reason = (stage: Conditions["stage"], patch: Partial<StartupProgram>) => {
    const match = matchProgram({ ...program, ...patch }, { ...base, stage });
    return match ? (match.reason ?? "") : null;
  };
  assert.equal(reason("0", { maxYears: 1 }), "업력 확인 필요");
  assert.equal(reason("0", { maxYears: 1, check: "투자 유치 기업" }), "투자 유치 기업 · 업력 확인 필요");
  assert.equal(reason("7", { maxYears: 8, check: "영월군은 창업 8년까지" }), "영월군은 창업 8년까지");
  assert.equal(reason("0", { minYears: 3 }), null);
  assert.equal(reason("3", { maxYears: 3 }), null);
  assert.equal(reason("5", { maxYears: 7 }), "");
  assert.equal(reason("7", { maxYears: 10 }), "업력 확인 필요");
  assert.equal(reason("7", { maxYears: 7, newIndustryYears: 10 }), "신산업 분야만 10년까지");
});

test("모두의 창업은 예비창업자에게만 바로 맞는 사업이다", () => {
  assert.equal(status("모두의 창업", { stage: "pre" }), "fit");
  assert.equal(status("모두의 창업"), "check");
});

test("재창업과 분야 조건이 다르면 보이지 않는다", () => {
  assert.equal(status("재도전성공패키지"), "none");
  assert.equal(status("재도전성공패키지", { restart: true }), "fit");
  assert.equal(status("농식품 벤처육성지원"), "none");
  assert.equal(status("농식품 벤처육성지원", { fields: ["food"] }), "fit");
});

test("시·군·구를 고르지 않으면 확인 필요, 다른 곳이면 제외한다", () => {
  const where = { region: "경북", stage: "0" as const };
  assert.equal(status("창업 첫걸음 지원사업", where), "check");
  assert.equal(status("창업 첫걸음 지원사업", { ...where, district: "안동시" }), "fit");
  assert.equal(status("창업 첫걸음 지원사업", { ...where, district: "구미시" }), "none");
  assert.equal(status("창업 첫걸음 지원사업"), "none");
});

test("아무 조건도 고르지 않으면 모두 보인다", () => {
  const none: Conditions = { region: "", district: "", stage: "", age: null, fields: [], restart: false, types: [] };
  assert.equal(matchPrograms(programs, none).length, programs.length);
  assert.ok(matchPrograms(programs, { ...none, types: ["R&D"] }).every(({ program }) => program.type === "R&D"));
});

test("달 순서로 묶고 이미 나왔을 것과 미정은 뒤에 둔다", () => {
  assert.equal(upcomingMonth(new Date("2027-01-15T10:00:00+09:00")), "2027-01");
  assert.equal(upcomingMonth(new Date("2027-01-31T10:00:00+09:00")), "2027-02");
  const matches = matchPrograms(programs, base);
  const groups = groupByMonth(matches, [], now);
  assert.equal(groups[0]?.title, "1월 공고 예정");
  assert.deepEqual(
    groups
      .slice(-2)
      .map(({ key }) => key)
      .sort(),
    ["수시·미정", "지난 일정"],
  );
  assert.equal(
    groups.reduce((sum, { items }) => sum + items.length, 0),
    matches.length,
  );
});

test("지원 종류는 모두 고를 수 있는 값이다", () => {
  const types = new Set<string>(SUPPORT_TYPES);
  assert.ok(programs.every(({ type }) => types.has(type)));
});

/** 업력마다 기대하는 결과: o 바로 맞음, ? 세부조건 있음, x 안 보임 (예비·3년 미만·3~5년·5~7년·7년 이상) */
test("공고 원문에 맞춘 8개 사업의 업력 조건", () => {
  const cases: Array<[number, string, Partial<Conditions>]> = [
    [21, "?????", {}],
    [27, "oo??x", { fields: ["cult"] }],
    [47, "x????", {}],
    [57, "x????", {}],
    [67, "x????", {}],
    [101, "oooo?", { restart: true }],
    [137, "????x", { region: "경북", district: "울진군" }],
    [364, "o?oox", { region: "강원" }],
  ];
  for (const [id, expected, patch] of cases) {
    const program = programs.find((item) => item.id === id);
    assert.ok(program);
    const actual = STAGES.map(({ id: stage }) => {
      const match = matchProgram(program, { ...base, ...patch, stage });
      return !match ? "x" : match.reason ? "?" : "o";
    });
    assert.equal(actual.join(""), expected, program.name);
  }
  const social = programs.find(({ id }) => id === 21);
  assert.ok(social);
  assert.equal(matchProgram(social, { ...base, stage: "3" })?.reason, "사회적기업 준비 팀");
  assert.equal(matchProgram(social, { ...base, stage: "5" })?.reason, "사회적기업 준비 법인");
});
