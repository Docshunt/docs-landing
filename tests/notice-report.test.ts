import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { matchPrograms, type Conditions, type StartupProgram } from "../src/data/startup-programs-2027/match.ts";
import {
  buildReport,
  canReport,
  parseReportQuery,
  reportQuery,
  whenLabel,
  type ProgramDetails,
} from "../src/data/startup-programs-2027/report.ts";
import type { OpenNotice } from "../src/data/startup-programs-2027/open-notices.ts";
import { renderNoticeReport } from "../src/server/notice-report-pdf.ts";

const read = (name: string) =>
  JSON.parse(readFileSync(new URL(`../src/data/startup-programs-2027/${name}.json`, import.meta.url), "utf8")) as unknown;
const programs = read("programs") as StartupProgram[];
const details = read("details") as ProgramDetails;
const now = new Date("2026-12-28T10:00:00+09:00");
const base: Conditions = { region: "서울", district: "", stage: "0", age: 35, fields: ["it"], restart: false, types: [] };
const notice: OpenNotice = { id: "n1", title: "서울 창업기업 모집", closing: "1월 10일(일)", regions: ["서울"], pre: false, biz: true };

test("추린 문서에는 맞는 사업이 빠지거나 겹치지 않는다", () => {
  const report = buildReport(programs, base, now);
  const ids = [...report.picks, ...report.rest.flatMap(({ items }) => items)].map(({ program }) => program.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, matchPrograms(programs, base).length);
  const monthly = report.calendar.flatMap(({ items }) => items);
  assert.equal(monthly.length, ids.length);
  assert.ok(monthly.some(({ reason }) => reason));
  assert.ok(report.picks.every(({ reason }) => !reason));
  assert.ok(
    ["초기창업패키지", "창업중심대학", "청년창업사관학교"].every((name) => report.picks.some(({ program }) => program.name === name)),
  );
});

test("분야를 고르지 않으면 특정 분야만 받는 사업을 앞세우지 않는다", () => {
  const names = (...fields: Conditions["fields"]) =>
    buildReport(programs, { ...base, stage: "pre", age: null, fields }, now).picks.map(({ program }) => program.name);
  assert.ok(names().includes("모두의 창업"));
  assert.ok(names("food").includes("농식품 벤처육성지원"));
});

test("지역과 업력을 고르기 전에는 추천하지 않고 목록에는 남긴다", () => {
  const conditions = { ...base, stage: "" as const };
  const { picks, rest } = buildReport(programs, conditions, now);
  assert.equal(picks.length, 0);
  assert.equal(rest.flatMap(({ items }) => items).length, matchPrograms(programs, conditions).length);
});

test("지역과 업력을 골라야 문서를 만든다", () => {
  assert.equal(canReport({ ...base, region: "" }), false);
  assert.equal(canReport({ ...base, stage: "" }), false);
  assert.equal(canReport({ ...base, age: null, fields: [] }), true);
});

test("PDF 주소에 실은 조건이 그대로 돌아오고 모르는 값은 받지 않는다", () => {
  const conditions: Conditions = {
    ...base,
    district: "서초구",
    fields: ["it", "food"],
    restart: true,
    types: ["사업화 자금", "시험·장비"],
  };
  assert.deepEqual(parseReportQuery(new URLSearchParams(reportQuery(conditions))), conditions);
  assert.equal(parseReportQuery(new URLSearchParams("region=없음&stage=2")), undefined);
  assert.equal(parseReportQuery(new URLSearchParams("region=서울&stage=2&age=abc")), undefined);
  assert.equal(parseReportQuery(new URLSearchParams("region=서울&stage=2&district=<b>"))?.district, "");
  const old = parseReportQuery(new URLSearchParams("region=서울&stage=2&field=it"));
  assert.deepEqual(old?.fields, ["it"], "분야를 하나만 담은 예전 주소");
  const stages = ["pre", "0", "1", "2", "3", "5", "7", "10", "4"].map(
    (stage) => parseReportQuery(new URLSearchParams({ region: "서울", stage }))?.stage,
  );
  assert.deepEqual(stages, ["pre", "0", "0", "0", "3", "5", "7", "7", undefined], "업력이 8단계이던 예전 주소");
});

test("모든 사업에 상세 내용이 있고 공고 시기를 읽을 수 있다", () => {
  assert.ok(programs.every(({ id }) => details[id]));
  assert.ok(programs.every((program) => !/[’']\s*2[67]\./.test(whenLabel(program))));
});

test("PDF에 독스헌트로 가는 링크를 넣는다", async () => {
  const pdf = (await renderNoticeReport([notice], programs, details, base, now)).toString("latin1");
  const links = [...pdf.matchAll(/\/URI \((.*?)\)/g)].map(([, url = ""]) => url);
  const { picks, rest } = buildReport(programs, base, now);
  const shown = picks.length + rest.flatMap(({ items }) => items).length;
  assert.equal(links.filter((url) => /\/match\?.*#program-\d+$/.test(url)).length, shown);
  assert.equal(links.filter((url) => url.includes("/support-programs/n1?")).length, 1);
  assert.ok(links.some((url) => url.startsWith("https://app.docshunt.ai/start?mode=basic&utm_source=notice_2027_pdf")));
});

test("독스헌트 소개는 맞는 사업이 있든 없든 PDF 마지막 장에만 들어간다", async () => {
  for (const conditions of [base, { ...base, age: 99, types: ["인력"] }]) {
    const pdf = (await renderNoticeReport([], programs, details, conditions, now)).toString("latin1");
    const objects = new Map([...pdf.matchAll(/(?:^|\n)(\d+) 0 obj\n(.*?)\nendobj/gs)].map(([, id = "", body = ""]) => [id, body]));
    const refs = (text = "") => [...text.matchAll(/(\d+) 0 R/g)].map(([, id = ""]) => id);
    const pages = refs([...objects.values()].map((body) => /\/Kids \[(.*?)\]/s.exec(body)?.[1]).find(Boolean));
    const withIntro = pages.filter((page) =>
      refs(/\/Annots \[(.*?)\]/s.exec(objects.get(page) ?? "")?.[1]).some((id) => {
        const annotation = objects.get(id) ?? "";
        const action = objects.get(/\/A (\d+) 0 R/.exec(annotation)?.[1] ?? "") ?? "";
        return `${annotation}${action}`.includes("utm_content=intro");
      }),
    );
    assert.ok(pages.length > 1);
    assert.deepEqual(withIntro, pages.slice(-1));
    assert.equal(pdf.split("utm_content=intro").length - 1, 1);
  }
});

test("모집 중인 공고를 못 불러와도 PDF가 만들어진다", async () => {
  const pdf = await renderNoticeReport(null, programs, details, base, now);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("조건이 맞는 사업이 없거나 많아도 PDF가 만들어진다", async () => {
  for (const conditions of [base, { ...base, region: "경기", age: null, fields: [] }, { ...base, age: 99, types: ["인력"] }]) {
    const pdf = await renderNoticeReport([notice], programs, details, conditions, now);
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  }
});

test("통합공고 자료에 PDF 글꼴로 못 그리는 한자와 가운뎃점이 없다", () => {
  assert.doesNotMatch(JSON.stringify([programs, details]), /[\p{Script=Han}\u2219\uff65\u302e]/u);
});
