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

/** `years`는 창업한 뒤 꽉 채운 햇수의 시작값이다. 공고의 업력 기준(1·2·3·5·7·10년)이 모두 이 경계에 놓인다. */
export const STAGES = [
  { id: "pre", label: "예비창업자", years: null },
  { id: "0", label: "1년 미만", years: 0 },
  { id: "1", label: "1~2년", years: 1 },
  { id: "2", label: "2~3년", years: 2 },
  { id: "3", label: "3~5년", years: 3 },
  { id: "5", label: "5~7년", years: 5 },
  { id: "7", label: "7~10년", years: 7 },
  { id: "10", label: "10년 이상", years: 10 },
] as const;

export const SUPPORT_TYPES = [
  "사업화 자금",
  "R&D",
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
  field: FieldId | "";
  restart: boolean;
  types: readonly string[];
};

/** `reason`은 직접 확인해야 하는 조건이다. 없으면 고른 조건에 모두 맞는다. */
export type MatchedProgram = { program: StartupProgram; reason?: string };

export function yearsOf(stage: Conditions["stage"]) {
  return STAGES.find(({ id }) => id === stage)?.years ?? null;
}

/** 조건에 맞지 않으면 null */
export function matchProgram(program: StartupProgram, conditions: Conditions): MatchedProgram | null {
  const { region, district, stage, age, field, restart, types } = conditions;
  const years = yearsOf(stage);
  const checks: string[] = [];
  let outsideCheck = "";

  if (types.length > 0 && !types.includes(program.type)) return null;
  if (region && program.region !== "전국" && program.region !== region) return null;
  if (region && program.excludeRegions?.includes(region)) return null;
  if (field && program.fields?.length && !program.fields.includes(field)) return null;

  if (stage) {
    if (stage === "pre" ? !program.pre : !program.biz) return null;
    if (program.restart && !restart) return null;
  }
  if (years !== null) {
    const { outsideYears } = program;
    const tooEarly = years < (program.minYears ?? 0);
    const tooLate = years >= (program.maxYears ?? Infinity);
    if ((tooEarly || tooLate) && outsideYears) {
      if (years >= (outsideYears.until ?? Infinity)) return null;
      outsideCheck = outsideYears.check;
    } else if (tooEarly) {
      return null;
    } else if (tooLate) {
      if (!program.newIndustryYears || years >= program.newIndustryYears) return null;
      checks.push(`신산업 분야만 ${program.newIndustryYears}년까지`);
    }
    if (program.early && years >= 3) checks.push("초기 창업 기준");
    else if (!program.maxYears && !program.minYears && years >= 7) checks.push("업력 제한");
  }

  if (age !== null) {
    if (program.ageMin && age < program.ageMin) return null;
    if (program.ageMax && age > program.ageMax) return null;
    if (program.youth && age > 39) {
      if (age > 49) return null;
      checks.push("청년 나이 기준");
    }
  }

  if (region && program.district && program.district !== district) {
    if (district && program.districtOnly) return null;
    checks.push(program.districtOnly ? `${program.district} 소재` : `${program.district} 외 지역 가능 여부`);
  }

  const known = outsideCheck || (years !== null && program.checkBusiness) || program.check;
  if (known) checks.unshift(known);
  const [reason] = checks;
  return { program, ...(reason && { reason }) };
}

export function matchPrograms(programs: readonly StartupProgram[], conditions: Conditions) {
  return programs.flatMap((program) => matchProgram(program, conditions) ?? []);
}

export function districtsOf(programs: readonly StartupProgram[], region: string) {
  const names = programs.flatMap((program) => (program.region === region && program.district ? [program.district] : []));
  return [...new Set(names)].sort((a, b) => a.localeCompare(b, "ko"));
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
export function programScore({ type, region, fields, budget }: StartupProgram, field: Conditions["field"]) {
  return (
    (TYPE_WEIGHT[type] ?? 0) +
    (region === "전국" ? 20 : 10) +
    (field && fields?.length ? 15 : 0) +
    Math.min(30, Math.log10(1 + budget) * 10)
  );
}

export type ProgramGroup = { key: string; title: string; items: MatchedProgram[] };

export function monthLabel(month: string) {
  return `${Number(month.slice(5))}월`;
}

/** 공고가 나올 달 순서로 묶고, 이미 나왔을 것과 시기를 모르는 것은 뒤에 둔다. */
export function groupByMonth(matches: readonly MatchedProgram[], field: Conditions["field"], now: Date): ProgramGroup[] {
  const byScore = (a: MatchedProgram, b: MatchedProgram) =>
    Number(Boolean(a.reason)) - Number(Boolean(b.reason)) ||
    programScore(b.program, field) - programScore(a.program, field) ||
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
