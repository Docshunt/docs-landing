import { isSameDistrict } from "./listing/districts.ts";

export const REGIONS = [
  "서울",
  "경기",
  "인천",
  "강원",
  "충북",
  "충남",
  "대전",
  "세종",
  "전북",
  "전남광주",
  "대구",
  "경북",
  "부산",
  "울산",
  "경남",
  "제주",
] as const;

export const FIELDS = [
  { id: "it", label: "IT·AI" },
  { id: "make", label: "제조·하드웨어" },
  { id: "bio", label: "바이오·의료" },
  { id: "food", label: "농식품" },
  { id: "cult", label: "문화·콘텐츠" },
  { id: "tour", label: "관광" },
  { id: "env", label: "환경·에너지" },
  { id: "sea", label: "해양·수산" },
  { id: "defense", label: "방산" },
  { id: "etc", label: "그 외" },
] as const;

/** `years`는 창업한 뒤 꽉 채운 햇수로 [이상, 미만)이다. */
export const STAGES = [
  { id: "pre", label: "예비창업자", years: null },
  { id: "0", label: "3년 미만", years: [0, 3] },
  { id: "3", label: "3~5년", years: [3, 5] },
  { id: "5", label: "5~7년", years: [5, 7] },
  { id: "7", label: "7년 이상", years: [7, Infinity] },
] as const;

/** 8단계이던 때 나간 PDF와 공유 주소의 값 */
const OLD_STAGES: Readonly<Record<string, string>> = { "1": "0", "2": "0", "10": "7" };

/** 주소에 적힌 업력. 고를 수 있는 값이 아니면 undefined */
export function stageOf(written: string | null): StageId | undefined {
  const stage = written && Object.hasOwn(OLD_STAGES, written) ? OLD_STAGES[written] : written;
  return STAGES.find(({ id }) => id === stage)?.id;
}

export const SUPPORT_TYPES = [
  "사업화 자금",
  "R&D",
  "시험·장비",
  "융자·보증",
  "투자·IR",
  "판로·마케팅",
  "해외 진출",
  "공간·입주",
  "교육·멘토링",
  "행사·네트워킹",
  "인력",
] as const;

export type StageId = (typeof STAGES)[number]["id"];
export type FieldId = (typeof FIELDS)[number]["id"];

export type StartupProgram = {
  id: number;
  name: string;
  type: string;
  region: string;
  agency: string;
  /** 통합공고에 적힌 공고 시기 그대로 */
  when: string;
  /** 처음 공고가 나오는 달(YYYY-MM). 수시·미정이면 없다. */
  month?: string;
  /** 통합공고에 적힌 지원대상 그대로 */
  target: string;
  /** 공고 예산(억 원) */
  budget: number;
  pre: boolean;
  biz: boolean;
  district?: string;
  /** 지원대상에 그 시·군·구 기업이라고 적혀 있다. */
  districtOnly?: boolean;
  minYears?: number;
  maxYears?: number;
  newIndustryYears?: number;
  /** 업력이 기준을 벗어나도 지원할 수 있는 유형이 있을 때 확인할 조건. `until`년부터는 그 유형도 지원할 수 없다. */
  outsideYears?: { until?: number; check: string };
  /** '초기 창업자'라고만 적혀 있고 햇수가 없다. */
  early?: boolean;
  ageMin?: number;
  ageMax?: number;
  /** '청년'이라고만 적혀 있고 나이가 없다. */
  youth?: boolean;
  fields?: string[];
  restart?: boolean;
  /** 입력한 조건만으로 알 수 없어 직접 확인해야 하는 조건 */
  check?: string;
  checkBusiness?: string;
  excludeRegions?: string[];
};

/** 고르지 않은 조건은 빈 값이고, 비교하지 않는다. */
export type Conditions = {
  region: string;
  district: string;
  stage: StageId | "";
  age: number | null;
  /** 여러 개면 하나라도 맞는 공고를 보인다. */
  fields: readonly FieldId[];
  restart: boolean;
  types: readonly string[];
};

/** `reason`은 직접 확인해야 하는 조건이다. 없으면 고른 조건에 모두 맞는다. */
export type MatchedProgram = { program: StartupProgram; reason?: string };

export function yearsOf(stage: Conditions["stage"]) {
  return STAGES.find(({ id }) => id === stage)?.years ?? null;
}

/** 고른 업력이 기준에 모두 들어가면 "all", 일부만 들어가면 "some", 전혀 아니면 "none" */
export function yearsFit(
  [from, to]: readonly [number, number],
  { minYears = 0, maxYears = Infinity }: { minYears?: number; maxYears?: number },
) {
  if (to <= minYears || from >= maxYears) return "none";
  return from >= minYears && to <= maxYears ? "all" : "some";
}

/** 가장 중요한 확인할 조건 하나와 업력 확인. 그 조건에 햇수가 이미 적혀 있으면 '업력 확인 필요'는 뺀다. */
export function reasonOf([first]: readonly string[], yearsCheck: string) {
  if (yearsCheck === YEARS_CHECK && /업력|(?<!\d)\d{1,2}년/.test(first ?? "")) return first;
  return [first, yearsCheck].filter(Boolean).join(" · ");
}

export const YEARS_CHECK = "업력 확인 필요";

/** 조건에 맞지 않으면 null */
export function matchProgram(program: StartupProgram, conditions: Conditions): MatchedProgram | null {
  const { region, district, stage, age, fields, restart, types } = conditions;
  const years = yearsOf(stage);
  const checks: string[] = [];
  let outsideCheck = "";
  let yearsCheck = "";

  if (types.length > 0 && !types.includes(program.type)) return null;
  if (region && program.region !== "전국" && program.region !== region) return null;
  if (region && program.excludeRegions?.includes(region)) return null;
  if (fields.length > 0 && program.fields?.length && !fields.some((field) => program.fields?.includes(field))) return null;

  if (stage) {
    if (stage === "pre" ? !program.pre : !program.biz) return null;
    if (program.restart && !restart) return null;
  }
  if (years !== null) {
    const [from, to] = years;
    const { maxYears = Infinity, newIndustryYears = 0, outsideYears } = program;
    const fit = yearsFit(years, program);
    if (fit !== "all" && outsideYears && from < (outsideYears.until ?? Infinity)) {
      outsideCheck = outsideYears.check;
    } else if (to > maxYears && from < newIndustryYears) {
      yearsCheck = `신산업 분야만 ${newIndustryYears}년까지`;
    } else if (fit === "none") {
      return null;
    } else if (fit === "some") {
      yearsCheck = YEARS_CHECK;
    }
    if (program.early && from >= 3) checks.push("초기 창업 기준");
    else if (!program.maxYears && !program.minYears && from >= 7) checks.push("업력 제한");
  }

  if (age !== null) {
    if (program.ageMin && age < program.ageMin) return null;
    if (program.ageMax && age > program.ageMax) return null;
    if (program.youth && age > 39) {
      if (age > 49) return null;
      checks.push("청년 나이 기준");
    }
  }

  if (region && program.district && !isSameDistrict(region, program.district, district)) {
    if (district && program.districtOnly) return null;
    checks.push(program.districtOnly ? `${program.district} 소재` : `${program.district} 외 지역 가능 여부`);
  }

  const known = outsideCheck || (years !== null && program.checkBusiness) || program.check;
  if (known) checks.unshift(known);
  const reason = reasonOf(checks, yearsCheck);
  return { program, ...(reason && { reason }) };
}

export function matchPrograms(programs: readonly StartupProgram[], conditions: Conditions) {
  return programs.flatMap((program) => matchProgram(program, conditions) ?? []);
}

const TYPE_WEIGHT: Record<string, number> = {
  "사업화 자금": 100,
  "R&D": 60,
  "융자·보증": 40,
  "해외 진출": 40,
  "공간·입주": 30,
  "교육·멘토링": 20,
};

/** 한국 시간 기준 달(YYYY-MM). 달 말에는 이번 달 공고가 대부분 나왔으므로 열흘 앞선 날로 센다. */
export function upcomingMonth(now: Date) {
  return new Date(now.getTime() + (9 + 24 * 10) * 3_600_000).toISOString().slice(0, 7);
}

/** 사업화 자금, 고른 분야만 받는 사업, 예산이 큰 사업을 앞에 둔다. 분야를 고르지 않았으면 분야로 앞세우지 않는다. */
export function programScore({ type, region, fields, budget }: StartupProgram, chosen: Conditions["fields"]) {
  return (
    (TYPE_WEIGHT[type] ?? 0) +
    (region === "전국" ? 20 : 10) +
    (chosen.length > 0 && fields?.length ? 15 : 0) +
    Math.min(30, Math.log10(1 + budget) * 10)
  );
}

export type ProgramGroup = { key: string; title: string; items: MatchedProgram[] };

export function monthLabel(month: string) {
  return `${Number(month.slice(5))}월`;
}

/** 공고가 나올 달 순서로 묶고, 이미 나왔을 것과 시기를 모르는 것은 뒤에 둔다. */
export function groupByMonth(matches: readonly MatchedProgram[], fields: Conditions["fields"], now: Date): ProgramGroup[] {
  const byScore = (a: MatchedProgram, b: MatchedProgram) =>
    Number(Boolean(a.reason)) - Number(Boolean(b.reason)) ||
    programScore(b.program, fields) - programScore(a.program, fields) ||
    a.program.id - b.program.id;
  const from = upcomingMonth(now);
  const groups = new Map<string, MatchedProgram[]>();
  for (const match of matches) {
    const { month } = match.program;
    const key = !month ? "수시·미정" : month < from ? "지난 일정" : month;
    groups.set(key, [...(groups.get(key) ?? []), match]);
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, items]) => ({ key, title: /^\d/.test(key) ? `${monthLabel(key)} 공고 예정` : key, items: items.sort(byScore) }));
}
