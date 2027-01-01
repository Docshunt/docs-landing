import { isSameDistrict } from "./listing/districts.ts";
import { reasonOf, YEARS_CHECK, yearsFit, yearsOf, type Conditions, type FieldId, type StartupProgram } from "./match.ts";

/** 지금 모집 중인 공고 하나. 서버가 공고 문구를 읽어 비교할 수 있는 값으로 바꿔 보낸다. */
export type OpenNotice = {
  id: string;
  title: string;
  agency?: string;
  /** 공고를 가져온 곳. 직접 올린 양식이면 없다. */
  source?: string;
  type?: string;
  /** 기업만이 아니라 대학·연구소 같은 연구개발기관이 함께 신청하는 연구과제 */
  isJointResearch?: boolean;
  amount?: string;
  target?: string;
  /** 마감 시각(ms). 예산 소진·모집 완료 시까지면 없다. */
  closesAt?: number;
  /** 마감일 묶음의 제목과 그 옆 시각("18시까지") */
  closing: string;
  closingTime?: string;
  /** 비어 있으면 전국 */
  regions: string[];
  excludeRegions?: string[];
  districts?: string[];
  fields?: FieldId[];
  pre: boolean | null;
  biz: boolean | null;
  minYears?: number;
  maxYears?: number;
  ageMin?: number;
  ageMax?: number;
  /** 값으로 바꾸지 못해 직접 확인해야 하는 조건 */
  check?: string;
};

/** `reason`은 직접 확인해야 하는 조건이다. 없으면 고른 조건에 모두 맞는다. */
export type MatchedNotice = { notice: OpenNotice; reason?: string };

export function matchNotice(notice: OpenNotice, conditions: Conditions): MatchedNotice | null {
  const { region, district, stage, age, fields, types } = conditions;
  const years = yearsOf(stage);
  const allowed = stage === "pre" ? notice.pre : notice.biz;
  const checks: string[] = [];

  if (types.length > 0 && !(notice.type && types.includes(notice.type))) return null;
  if (region && notice.regions.length > 0 && !notice.regions.includes(region)) return null;
  if (region && notice.excludeRegions?.includes(region)) return null;
  if (stage && allowed === false) return null;
  if (fields.length > 0 && notice.fields && !fields.some((field) => notice.fields?.includes(field))) return null;
  const fit = years ? yearsFit(years, notice) : "all";
  if (fit === "none") return null;
  if (age !== null && notice.ageMin && age < notice.ageMin) return null;
  if (age !== null && notice.ageMax && age > notice.ageMax) return null;

  if (region && notice.districts && !notice.districts.some((name) => isSameDistrict(region, name, district))) {
    // 입주 공고의 시·군·구는 신청할 회사가 아니라 들어갈 곳의 위치다.
    const isSpace = notice.type === "공간·입주";
    if (!isSpace && district) return null;
    const [first, ...others] = notice.districts;
    checks.push(`${first}${others.length > 0 ? ` 외 ${others.length}곳` : ""} ${isSpace ? "입주" : "소재"}`);
  }
  if (notice.check) checks.push(notice.check);
  if (stage === "pre" && allowed === null && notice.target) checks.push("예비창업자 가능 여부");

  const reason = reasonOf(checks, fit === "some" ? YEARS_CHECK : "");
  return { notice, ...(reason && { reason }) };
}

/** 마감이 지난 공고는 빼고 마감이 빠른 순서로 둔다. */
export function matchNotices(notices: readonly OpenNotice[], conditions: Conditions, now: Date) {
  return notices
    .filter(({ closesAt }) => !closesAt || closesAt > now.getTime())
    .flatMap((notice) => matchNotice(notice, conditions) ?? [])
    .sort(
      (a, b) =>
        (a.notice.closesAt ?? Number.MAX_SAFE_INTEGER) - (b.notice.closesAt ?? Number.MAX_SAFE_INTEGER) ||
        a.notice.closing.localeCompare(b.notice.closing, "ko") ||
        a.notice.title.localeCompare(b.notice.title, "ko"),
    );
}

export const nameKey = (name: string) => name.toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)|20\d\d년도?|[^0-9a-z가-힣]/g, "");

/** 통합공고 사업이 벌써 모집을 시작했으면 모집 중에만 남긴다. 이름이 흔한 사업이 많아 지역까지 같아야 같은 사업으로 본다. */
export function withoutOpened(programs: readonly StartupProgram[], opened: readonly MatchedNotice[]) {
  const titles = opened
    .filter(({ notice }) => !notice.title.includes("2026"))
    .map(({ notice }) => ({ key: nameKey(notice.title), region: notice.regions.length === 0 ? "전국" : notice.regions.join() }));
  return programs.filter(({ name, region }) => !titles.some((title) => title.region === region && title.key.includes(nameKey(name))));
}

/** 이보다 큰 지원금(만원)은 여러 기관이 함께 맡는 국가 과제다. 한 건이 합계의 대부분이 되어 세지 않는다. */
const MAX_GRANT = 200_000;

/** 기업 한 곳이 받을 수 있는 최대 금액(만원). 갚아야 하는 돈과 사업 전체 예산("총")은 세지 않는다. */
export function topAmountOf({ amount, type }: OpenNotice) {
  const [, value, unit] = /최대 ([\d,.]+)(억|만)원/.exec(amount ?? "") ?? [];
  if (!value || type === "융자·보증") return 0;
  return Number(value.replaceAll(",", "")) * (unit === "억" ? 10_000 : 1);
}

export function grantOf(notice: OpenNotice) {
  const grant = topAmountOf(notice);
  return grant > MAX_GRANT ? 0 : grant;
}

/**
 * 맞는 공고의 지원금을 모두 더한 "142억원". 부풀리지 않게 억 아래는 버린다. 금액이 적힌 공고가 없으면 빈 글자.
 * 예비창업자가 신청할 수 있는지 아직 모르는 공고는 예비창업자의 합계에 넣지 않는다.
 */
export function grantTotalLabel(matches: readonly MatchedNotice[], stage: Conditions["stage"]) {
  const counted = matches.filter(({ notice }) => stage !== "pre" || notice.pre);
  const total = Math.floor(counted.reduce((sum, { notice }) => sum + grantOf(notice), 0));
  if (total === 0) return "";
  return total >= 10_000 ? `${Math.floor(total / 10_000).toLocaleString("ko-KR")}억원` : `${total.toLocaleString("ko-KR")}만원`;
}
