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
  { id: "pre", label: "아직 창업 전이에요", short: "예비창업자", years: null },
  { id: "0", label: "1년 미만", short: "창업 1년 미만", years: 0 },
  { id: "1", label: "1년 이상 2년 미만", short: "창업 1년 이상", years: 1 },
  { id: "2", label: "2년 이상 3년 미만", short: "창업 2년 이상", years: 2 },
  { id: "3", label: "3년 이상 5년 미만", short: "창업 3년 이상", years: 3 },
  { id: "5", label: "5년 이상 7년 미만", short: "창업 5년 이상", years: 5 },
  { id: "7", label: "7년 이상 10년 미만", short: "창업 7년 이상", years: 7 },
  { id: "10", label: "10년 이상", short: "창업 10년 이상", years: 10 },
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

export type Conditions = {
  region: string;
  district: string;
  stage: StageId;
  age: number;
  field: FieldId;
  restart: boolean;
};

export type MatchedProgram = { program: StartupProgram; status: "fit" | "check"; reason: string };

function ageLabel({ ageMin, ageMax, youth }: StartupProgram) {
  if (ageMin && ageMax) return `만 ${ageMin}~${ageMax}세`;
  if (ageMax) return `만 ${ageMax}세 이하`;
  if (ageMin) return `만 ${ageMin}세 이상`;
  return youth ? "청년" : "";
}

function fitReason(program: StartupProgram, isPre: boolean) {
  const { minYears, maxYears } = program;
  const stage = isPre
    ? "예비창업자"
    : minYears && maxYears
      ? `창업 ${minYears}~${maxYears}년 기업`
      : maxYears
        ? `창업 ${maxYears}년 이내 기업`
        : minYears
          ? `창업 ${minYears}년 이상 기업`
          : "창업기업";
  return [ageLabel(program), program.restart ? `재창업 ${stage}` : stage].filter(Boolean).join(", ");
}

/** 조건에 맞지 않으면 null. 하나라도 직접 확인할 조건이 있으면 `check`다. */
export function matchProgram(program: StartupProgram, conditions: Conditions): MatchedProgram | null {
  const { region, district, stage, age, field, restart } = conditions;
  const years = STAGES.find(({ id }) => id === stage)?.years ?? null;
  const isPre = years === null;
  const checks: string[] = [];
  let outsideCheck = "";

  if (program.region !== "전국" && program.region !== region) return null;
  if (program.excludeRegions?.includes(region)) return null;
  if (isPre ? !program.pre : !program.biz) return null;
  if (program.restart && !restart) return null;
  if (program.fields?.length && !program.fields.includes(field)) return null;

  if (!isPre) {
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
      checks.push(`신산업 분야면 ${program.newIndustryYears}년까지 가능해요`);
    }
    if (program.early && years >= 3) checks.push("초기 창업 기준을 확인해 주세요");
    else if (!program.maxYears && !program.minYears && years >= 7) checks.push("업력 제한이 있는지 확인해 주세요");
  }

  if (program.ageMin && age < program.ageMin) return null;
  if (program.ageMax && age > program.ageMax) return null;
  if (program.youth && age > 39) {
    if (age > 49) return null;
    checks.push("청년 나이 기준을 확인해 주세요");
  }

  if (program.district && program.district !== district) {
    if (district && program.districtOnly) return null;
    checks.push(program.districtOnly ? `${program.district}에 있어야 해요` : `${program.district} 밖에서도 가능한지 확인해 주세요`);
  }

  const known = outsideCheck || (!isPre && program.checkBusiness) || program.check;
  if (known) checks.unshift(known);
  const [reason] = checks;
  return reason ? { program, status: "check", reason } : { program, status: "fit", reason: fitReason(program, isPre) };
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

function score({ program }: MatchedProgram) {
  return (
    (TYPE_WEIGHT[program.type] ?? 0) +
    (program.region === "전국" ? 20 : 10) +
    (program.fields?.length ? 15 : 0) +
    Math.min(30, Math.log10(1 + program.budget) * 10)
  );
}

function byScore(a: MatchedProgram, b: MatchedProgram) {
  return score(b) - score(a) || a.program.id - b.program.id;
}

/** 조건이 맞고 앞으로 넉 달 안에 공고가 나올 사업 중 먼저 준비할 것을 고른다. */
export function pickPrograms(matches: readonly MatchedProgram[], now: Date, count = 3) {
  const from = upcomingMonth(now);
  const [year = 0, month = 1] = from.split("-").map(Number);
  const until = new Date(Date.UTC(year, month + 2, 1)).toISOString().slice(0, 7);
  return matches
    .filter(({ status, program }) => status === "fit" && program.month && program.month >= from && program.month <= until)
    .filter(({ program }) => program.type !== "행사·네트워킹")
    .sort(byScore)
    .slice(0, count)
    .sort((a, b) => (a.program.month ?? "").localeCompare(b.program.month ?? "") || byScore(a, b));
}

export type ProgramGroup = { key: string; title: string; items: MatchedProgram[] };

export function monthLabel(month: string) {
  return `${Number(month.slice(5))}월`;
}

export function groupByMonth(matches: readonly MatchedProgram[], now: Date): ProgramGroup[] {
  const from = upcomingMonth(now);
  const groups = new Map<string, MatchedProgram[]>();
  for (const match of matches) {
    const { month } = match.program;
    const key = !month ? "z" : month < from ? "0" : month;
    groups.set(key, [...(groups.get(key) ?? []), match]);
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, items]) => ({
      key,
      title:
        key === "0"
          ? "이미 열렸을 수 있어요"
          : key === "z"
            ? "수시로 뽑거나 아직 미정이에요"
            : `${monthLabel(key)}에 공고가 나올 예정이에요`,
      items: items.sort(byScore),
    }));
}
