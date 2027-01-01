import assert from "node:assert/strict";
import test from "node:test";

import type { Conditions, StartupProgram } from "../src/data/startup-programs-2027/match.ts";
import {
  matchNotice,
  matchNotices,
  grantTotalLabel,
  withoutOpened,
  type OpenNotice,
} from "../src/data/startup-programs-2027/open-notices.ts";
import { parseAge, parseRegion, parseYears, sameNoticeKey, toOpenNotice } from "../src/server/open-notices-model.ts";
import { supportProgramDeadline, type SupportProgram } from "../src/server/support-programs.ts";

const base: Conditions = { region: "서울", district: "", stage: "0", age: 35, fields: ["it"], restart: false, types: [] };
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
  assert.deepEqual(parseYears("예비창업자(공고일 기준 사업자등록 없음)", ""), { pre: true, biz: false });
  assert.deepEqual(parseYears("창업 7년 이내(2019.12.30.~2026.12.30. 창업)", ""), { pre: false, biz: true, maxYears: 7 });
  const history = "물기술 관련 사업 이력 7년 이상";
  assert.deepEqual(parseYears(history, ""), { pre: false, biz: true, minYears: 7, check: `업력(${history})` });
  assert.equal(parseYears("예비창업자 또는 사업 이력 3년 이상", "").pre, true);
  assert.equal(parseYears("창업 3년 미만 또는 사업 이력 7년 이상", "").minYears, undefined);
  assert.equal(parseYears("예비창업자(사업자등록이 없는 자 또는 초기창업자)", "").biz, true);
  assert.equal(parseYears("예비창업자 및 초기창업자", "사업자등록이 없는 예비창업자").biz, null);
  assert.equal(parseYears("자금별 상이: 7년 미만·7년 이상 등", "중소기업").check, "업력(자금별 상이: 7년 미만·7년 이상 등)");
});

test("업력이 없으면 지원 대상 문구로 예비창업자 여부를 가늠한다", () => {
  assert.deepEqual(parseYears(undefined, "서울 소재 중소기업"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, "창업을 마친 중소기업만 신청 가능. 예비창업자는 신청 불가"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, "상품을 만드는 (예비)사회적기업"), { pre: false, biz: true });
  assert.deepEqual(parseYears(undefined, ""), { pre: null, biz: null });
  for (const target of [
    "해상풍력 발전사업 허가 보유자",
    "지정 국내 인바운드 여행사",
    "식품위생영업소 및 대상 업소",
    "농업경영체의 등록 농지",
  ]) {
    assert.equal(parseYears(undefined, target).pre, false, target);
  }
  assert.equal(parseYears(undefined, "산업소재 연구자").pre, null);
  assert.deepEqual(parseYears(undefined, "예비창업팀(사업자등록이 없는 예비창업자)"), { pre: true, biz: false });
  assert.deepEqual(parseYears(undefined, "사업자등록이 없는 예비창업자 또는 창업 3년 이내 창업자"), { pre: true, biz: true });
  assert.deepEqual(parseYears(undefined, "사업자등록이 없는 예비창업자 및 초기창업자"), { pre: true, biz: true });
  assert.deepEqual(parseYears(undefined, "사업자 미등록 예비창업자, 기창업자"), { pre: true, biz: true });
  assert.deepEqual(parseYears(undefined, "사업자 미등록 예비창업자 또는 7년 미만 기업"), { pre: true, biz: true });
  assert.equal(parseYears(undefined, "여행사 또는 예비창업자").pre, true);
});

test("지원 대상이 비어 있으면 컨소시엄·자격 조건만 대신 읽는다", () => {
  const consortium = withConditions({ "컨소시엄 구성": "같은 권역의 중소기업 2개사 이상. 권역 내 부품 제조기업" });
  assert.equal(consortium?.pre, false);
  assert.equal(consortium?.fields, undefined);
  // 기관이 참여하는 컨소시엄이라고 기관 전용 공고는 아니고, 그 문구의 지역도 신청 지역이 아니다.
  const research = withConditions({ "컨소시엄 구성": "강원 소재 대학 또는 연구기관 참여" }, { region: "-" });
  assert.deepEqual(research?.regions, []);
  assert.equal(withConditions({ "제외 업종": "공해 유발 업체 제외" })?.pre, null);
  assert.equal(withConditions({ "지원 대상": "예비창업자", 컨소시엄: "참여기업 1곳" })?.pre, true);
});

test("분야가 비어 있으면 지원 대상으로 가늠하되 위치를 뜻하는 소재는 재료로 읽지 않는다", () => {
  const fieldsOf = (target: string) => withConditions({ "지원 대상": target })?.fields;
  for (const target of [
    "서울 소재 기업",
    "경북소재 중소기업",
    "권역 내 본사 소재 기업",
    "소재지가 부산인 기업",
    "특구 소재·이전 예정 기업",
  ]) {
    assert.equal(fieldsOf(target), undefined, target);
  }
  for (const target of ["첨단소재 기업", "다공성 탄소소재 관련 기업", "소재·부품 기업", "서울 소재 로봇 기업"]) {
    assert.deepEqual(fieldsOf(target), ["make"], target);
  }
  assert.deepEqual(fieldsOf("전북 소재 농식품 기업"), ["food"]);
});

test("신청서 양식만 올려 둔 항목은 뺀다", () => {
  const form = { source: "manual_template", deadline: null };
  assert.equal(withConditions({ "지원 대상": "운영 희망자 참고용 서식 공유" }, form), undefined);
  assert.ok(withConditions({ "지원 대상": "대학 소속 예비창업팀" }, form));
});

test("연도 표기와 문장 부호만 다른 제목은 같은 공고로, 회차나 지역이 다르면 다른 공고로 본다", () => {
  const key = (title: string, regions: string[] = [], districts: string[] = []) => sameNoticeKey({ title, regions, districts });
  assert.equal(key("2027년도 『신제품 인증(특례)』 모집 공고"), key("2027년 신제품 인증(특례) 모집 공고"));
  assert.notEqual(key("2027년 신제품 인증(1차)"), key("2027년 신제품 인증(2차)"));
  assert.notEqual(key("2027년 신제품 인증 Ⅰ유형"), key("2027년 신제품 인증 Ⅱ유형"));
  assert.notEqual(key("2027년 日本 진출 지원"), key("2027년 中國 진출 지원"));
  assert.notEqual(key("입주기업 모집 공고", ["서울"]), key("입주기업 모집 공고", ["부산"]));
  assert.notEqual(key("입주기업 모집 공고", ["서울"], ["동작구"]), key("입주기업 모집 공고", ["서울"], ["마포구"]));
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

test("대학·연구소도 신청하는 연구과제는 빼지 않고 따로 표시한다", () => {
  const research = { title: "2027년 신규과제 공고", supportTypes: ["R&D"], supportContent: ["연구개발비 지원"] };
  const joint = withConditions({ "지원 대상": "혁신법에 따른 연구개발기관(대학, 연구소, 기업)" }, research);
  assert.equal(joint?.isJointResearch, true);
  const company = withConditions({ "지원 대상": "중소기업과 연구기관" }, research);
  assert.ok(company && !company.isJointResearch);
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
  assert.equal(status({ maxYears: 1 }), "check");
  assert.equal(status({ maxYears: 10 }, { stage: "7" }), "check");
  assert.equal(status({ minYears: 3 }), "none");
  assert.equal(status({ ageMax: 39 }, { age: 40 }), "none");
  assert.equal(status({ fields: ["bio"] }), "none");
  assert.equal(status({ fields: ["bio"] }, { fields: ["it", "bio"] }), "fit");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }), "check");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }, { district: "서초구" }), "fit");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"] }, { district: "종로구" }), "none");
  assert.equal(status({ regions: ["서울"], districts: ["서초구"], type: "공간·입주" }, { district: "종로구" }), "check");
  assert.equal(status({ biz: null, target: "음식점" }), "fit");
  assert.equal(status({ pre: null, target: "음식점" }, { stage: "pre" }), "check");
});

test("지원금 합계는 기업당 최대 금액만 더하고 대출·보증, 전체 예산, 대형 과제는 뺀다", () => {
  const total = (...items: Partial<OpenNotice>[]) =>
    grantTotalLabel(
      items.map((patch) => ({ notice: { ...notice, ...patch } })),
      "",
    );
  assert.equal(total({ amount: "총 105억원 · 최대 1.2억원" }, { amount: "최대 9,500만원" }), "2억원");
  assert.equal(total({ amount: "최대 9,500만원" }, { amount: "최대 4,000억원", type: "융자·보증" }), "9,500만원");
  assert.equal(total({ amount: "최대 12억원" }, { amount: "총 330억원 · 최대 330억원", type: "R&D" }), "12억원");
  assert.equal(total({ amount: "총 2억원" }, {}), "");
  const unknown = [{ notice: { ...notice, amount: "최대 5억원", pre: null } }, { notice: { ...notice, amount: "최대 250만원" } }];
  assert.equal(grantTotalLabel(unknown, "pre"), "250만원");
  assert.equal(grantTotalLabel(unknown, "0"), "5억원");
});

test("마감이 지난 공고는 빼고 마감이 빠른 순서로 둔다", () => {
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
    matches.map(({ notice: { closing } }) => closing),
    ["12월 28일(월)", "1월 20일(수)", "예산 소진 시까지"],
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

test("남은 날은 한국 날짜로 세고, 올해가 아니면 연도를 붙인다", () => {
  const due = (deadline: string, now: string, deadlineDateOnly = false) =>
    supportProgramDeadline({ deadline, deadlineDateOnly }, new Date(now));
  const far = due("2027-02-01T18:00", "2027-01-01T00:30:00+09:00");
  assert.deepEqual(far, { date: "2월 1일(월)", time: "18:00", dday: "D-31", isToday: false, isSoon: false });
  assert.equal(due("2027-01-08T23:59:59", "2027-01-01T23:30:00+09:00")?.isSoon, true);
  assert.equal(due("2027-01-08T23:59:59", "2027-01-01T23:30:00+09:00")?.time, undefined);
  assert.equal(due("2027-01-02", "2027-01-02T00:10:00+09:00", true)?.dday, "오늘 마감");
  assert.equal(due("2028-01-03", "2027-12-31T10:00:00+09:00", true)?.date, "2028년 1월 3일(월)");
  assert.equal(due("상시", "2027-01-01T00:00:00+09:00"), undefined);
});
