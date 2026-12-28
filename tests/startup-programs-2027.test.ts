import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FIELDS,
  groupByMonth,
  matchProgram,
  matchPrograms,
  pickPrograms,
  REGIONS,
  STAGES,
  upcomingMonth,
  type Conditions,
  type StartupProgram,
} from "../src/data/startup-programs-2027/match.ts";

const programs = JSON.parse(
  readFileSync(new URL("../src/data/startup-programs-2027/programs.json", import.meta.url), "utf8"),
) as StartupProgram[];
const base: Conditions = { region: "서울", district: "", stage: "2", age: 35, field: "it", restart: false };
const now = new Date("2026-12-28T10:00:00+09:00");

function status(name: string, patch: Partial<Conditions> = {}) {
  const program = programs.find((item) => item.name === name);
  assert.ok(program, name);
  return matchProgram(program, { ...base, ...patch })?.status ?? "none";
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
    for (const years of [program.minYears, program.maxYears, program.newIndustryYears]) {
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
