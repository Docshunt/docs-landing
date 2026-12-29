import assert from "node:assert/strict";
import test from "node:test";

import type { Conditions, StartupProgram } from "../src/data/startup-programs-2027/match.ts";
import {
  matchNotice,
  matchNotices,
  grantTotalLabel,
  groupByClosing,
  withoutOpened,
  type OpenNotice,
} from "../src/data/startup-programs-2027/open-notices.ts";
import { parseAge, parseRegion, parseYears, toOpenNotice } from "../src/server/open-notices-model.ts";
import type { SupportProgram } from "../src/server/support-programs.ts";

const base: Conditions = { region: "서울", district: "", stage: "2", age: 35, field: "it", restart: false, types: [] };
const notice: OpenNotice = { id: "a", title: "공고", closing: "1월 10일(일)", regions: [], pre: true, biz: true };
const status = (patch: Partial<OpenNotice>, conditions: Partial<Conditions> = {}) => {
  const match = matchNotice({ ...notice, ...patch }, { ...base, ...conditions });
  return !match ? "none" : match.reason ? "check" : "fit";
};

const program: SupportProgram = {
  productFileId: "p1",
  title: "2027년 지원사업 참여기업 모집",
  deadline: "2027-01-10",
  region: "전국",
  supportTypes: ["사업화 자금"],
  businessFields: [],
  supportContent: [],
};
const withConditions = (values: Record<string, string>, patch: Partial<SupportProgram> = {}) => {
  const list = { ...program, ...patch };
  return toOpenNotice(list, { ...list, conditions: Object.entries(values).map(([label, value]) => ({ label, value })) });
};

test("업력 문구를 비교할 수 있는 값으로 바꾼다", () => {
  assert.deepEqual(parseYears("예비창업자 또는 창업 7년 미만", ""), { pre: true, biz: true, maxYears: 7 });
  assert.deepEqual(parseYears("창업 7년 이내", ""), { pre: false, biz: true, maxYears: 7 });
  assert.deepEqual(parseYears("1년 이상", ""), { pre: false, biz: true, minYears: 1 });
  assert.deepEqual(parseYears("예비창업자", ""), { pre: true, biz: false });
  assert.deepEqual(parseYears("기창업 기업(예비창업자 제외)", ""), { pre: false, biz: true });
  assert.equal(parseYears("자금별 상이: 7년 미만·7년 이상 등", "중소기업").check, "업력(자금별 상이: 7년 미만·7년 이상 등)");
});

test("업력이 없으면 지원 대상 문구로 예비창업자 여부를 가늠한다", () => {
  assert.deepEqual(parseYears(undefined, "서울 소재 중소기업"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, "창업을 마친 중소기업만 신청 가능. 예비창업자는 신청 불가"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, "상품을 만드는 (예비)사회적기업"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, ""), { pre: null, biz: null });
});

test("나이 문구는 확실할 때만 값으로 바꾼다", () => {
  assert.deepEqual(parseAge("만 20세 이상 ~ 만 39세 이하"), { ageMin: 20, ageMax: 39 });
  assert.deepEqual(parseAge("만 15~39세"), { ageMin: 15, ageMax: 39 });
  assert.deepEqual(parseAge("만 45세 이하"), { ageMax: 45 });
  assert.deepEqual(parseAge("전체"), {});
  assert.equal(parseAge("추가지원 대상 만 34세 이하").check, "나이(추가지원 대상 만 34세 이하)");
});

test("지역은 시·도와 시·군·구로 나누고 비어 있으면 다른 문구에서 찾는다", () => {
  assert.deepEqual(parseRegion("경북 구미시, 경북 영천시, 경북", []), { regions: ["경북"], known: true, districts: ["구미시", "영천시"] });
  assert.deepEqual(parseRegion("광주, 전남", []), { regions: ["전남광주"], known: true });
  assert.deepEqual(parseRegion("전국(제외: 세종)", []), { regions: [], known: true, excludeRegions: ["세종"] });
  assert.deepEqual(parseRegion("-", ["", "2026년 경북 로케이션 지원", ""]), { regions: ["경북"], known: true });
  assert.deepEqual(parseRegion("-", ["", "경기침체 대응 지원", ""]), { regions: [], known: false });
});

test("지역 값이 비어 있고 지역 문구가 길면 문구를 보여 주고 확인하게 한다", () => {
  const text = "일부 신청 경로에 서울 서남권 거주 요건이 적용됩니다.";
  const partial = withConditions({ "지원 대상": "초기 창업기업", 지역: text }, { region: "-" });
  assert.deepEqual(partial?.regions, ["서울"]);
  assert.equal(partial?.check, `지역(${text})`);
});

test("운영할 기관을 뽑는 공고는 뺀다", () => {
  assert.equal(withConditions({}, { title: "2027년 제품화 올인원팩 주관기관 모집" }), undefined);
  assert.equal(withConditions({ "지원 대상": "공공기관·대학·연구기관" }), undefined);
  assert.ok(withConditions({ "지원 대상": "중소기업 또는 연구기관" }));
});

test("자격을 아직 못 읽은 공고에는 확인 문구를 붙이지 않는다", () => {
  const pending = toOpenNotice(program, undefined);
  assert.ok(pending);
  assert.deepEqual(matchNotice(pending, { ...base, stage: "pre" }), { notice: pending });
});

test("지역·시기·나이·분야가 다르면 빼고, 시·군·구를 모르면 확인하게 한다", () => {
  assert.equal(status({}), "fit");
  assert.equal(status({ regions: ["부산"] }), "none");
  assert.equal(status({ excludeRegions: ["서울"] }), "none");
  assert.equal(status({ pre: false }, { stage: "pre" }), "none");
  assert.equal(status({ maxYears: 7 }, { stage: "7" }), "none");
  assert.equal(status({ maxYears: 7 }, { stage: "5" }), "fit");
  assert.equal(status({ ageMax: 39 }, { age: 40 }), "none");
  assert.equal(status({ fields: ["bio"] }), "none");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }), "check");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }, { district: "서초구" }), "fit");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }, { district: "종로구" }), "none");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"], type: "공간·입주" }, { district: "종로구" }), "check");
  assert.equal(status({ biz: null, target: "음식점" }), "fit");
  assert.equal(status({ pre: null, target: "음식점" }, { stage: "pre" }), "check");
});

test("지원금 합계는 기업당 최대 금액만 더하고 대출·보증, 전체 예산, 대형 과제는 뺀다", () => {
  const total = (...items: Partial<OpenNotice>[]) => grantTotalLabel(items.map((patch) => ({ notice: { ...notice, ...patch } })));
  assert.equal(total({ amount: "총 105억원 · 최대 1.2억원" }, { amount: "최대 9,500만원" }), "2억원");
  assert.equal(total({ amount: "최대 9,500만원" }, { amount: "최대 4,000억원", type: "융자·보증" }), "9,500만원");
  assert.equal(total({ amount: "최대 12억원" }, { amount: "총 330억원 · 최대 330억원", type: "R&D" }), "12억원");
  assert.equal(total({ amount: "총 2억원" }, {}), "");
});

test("마감이 지난 공고는 빼고 마감일로 묶는다", () => {
  const now = new Date("2026-12-28T10:00:00+09:00");
  const at = (closing: string, date?: string): OpenNotice => ({
    ...notice,
    id: closing,
    closing,
    ...(date && { closesAt: Date.parse(date) }),
  });
  const matches = matchNotices(
    [
      at("예산 소진 시까지"),
      at("1월 20일(수)", "2027-01-20T18:00:00+09:00"),
      at("12월 28일(월)", "2026-12-28T23:59:00+09:00"),
      at("12월 27일(일)", "2026-12-27T18:00:00+09:00"),
    ],
    base,
    now,
  );
  assert.deepEqual(
    groupByClosing(matches, now).map(({ title, subtitle }) => [title, subtitle]),
    [
      ["오늘 마감", "12월 28일(월)"],
      ["1월 20일(수) 마감", "23일 남음"],
      ["예산 소진 시까지", undefined],
    ],
  );
});

test("공고마다 가져온 곳을 알리고 직접 올린 양식은 비워 둔다", () => {
  const sourceOf = (source: string) => toOpenNotice({ ...program, source }, undefined)?.source;
  assert.deepEqual(["bizinfo", "kstartup", "manual_template"].map(sourceOf), ["기업마당", "K-Startup", undefined]);
});

test("벌써 모집을 시작한 통합공고 사업은 이름과 지역이 같을 때만 뺀다", () => {
  const programs = [{ name: "청년창업지원센터", region: "서울" }] as StartupProgram[];
  const left = (title: string, regions: string[]) => withoutOpened(programs, [{ notice: { ...notice, title, regions } }]).length;
  assert.equal(left("2027년 청년창업지원센터 입주기업 모집", ["서울"]), 0);
  assert.equal(left("2027년 청년창업지원센터 입주기업 모집", ["경기"]), 1);
  assert.equal(left("2026년 청년창업지원센터 입주기업 모집", ["서울"]), 1);
});
