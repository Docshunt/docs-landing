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

/** 개별 공고가 나온 사업의 접수 정보. 시각은 모두 `2027-01-04T10:00:00+09:00` 형식이다. */
export type ProgramNotice = {
  /** 공고 원문 주소 */
  url: string;
  /** 접수 시작. 공고에 날짜만 있으면 00:00 */
  opensAt?: string;
  /** 접수 시작일이 아직 없고 신청 안내가 나올 달만 있을 때(YYYY-MM) */
  guideMonth?: string;
  /** 접수 마감. 공고에 날짜만 있으면 23:59 */
  closesAt?: string;
  /** 마감일 대신 적힌 말. 예: 예산 소진 시까지 */
  closesText?: string;
  /** 접수 기간 뒤에 붙일 짧은 안내 */
  periodNote?: string;
  /** 공고 원문을 마지막으로 확인한 날(YYYY-MM-DD) */
  checkedAt: string;
};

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
  notice?: ProgramNotice | undefined;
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

/** 공고가 나온 사업의 모집 상태. 공고가 없거나 안내할 달이 지나도록 접수일을 모르면 null이다. */
export function noticeStatus({ notice }: StartupProgram, now: Date) {
  if (!notice) return null;
  const { opensAt, closesAt, guideMonth } = notice;
  if (closesAt && now >= new Date(closesAt)) return "closed";
  if (opensAt) return now < new Date(opensAt) ? "soon" : "open";
  return guideMonth && guideMonth >= upcomingMonth(now) ? "soon" : null;
}

/** `2027-01-04T10:00:00+09:00` → `1월 4일 10:00`. 날짜만 있던 시각(00:00, 23:59)은 날짜만 적는다. */
function dateLabel(date: string) {
  const time = date.slice(11, 16);
  const day = `${monthLabel(date.slice(0, 7))} ${Number(date.slice(8, 10))}일`;
  return time === "00:00" || time === "23:59" ? day : `${day} ${time}`;
}

function closingLabel({ closesAt, closesText }: ProgramNotice) {
  return closesAt ? `${dateLabel(closesAt)}까지` : (closesText ?? "");
}

export function noticeLabel(program: StartupProgram, now: Date) {
  const status = noticeStatus(program, now);
  if (!status || !program.notice) return null;
  if (status === "closed") return "마감";
  const { opensAt, guideMonth = "" } = program.notice;
  if (status === "soon") return `모집 예정 · ${opensAt ? `${dateLabel(opensAt)}부터` : `${monthLabel(guideMonth)}에 신청 안내`}`;
  return ["모집 중", closingLabel(program.notice)].filter(Boolean).join(" · ");
}

/** 접수 시작일을 모르면 빈 글이다. */
export function noticePeriod(notice: ProgramNotice) {
  return notice.opensAt ? `${dateLabel(notice.opensAt)}부터 ${closingLabel(notice)}`.trim() : "";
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

function startMonth({ program }: MatchedProgram) {
  return program.notice?.opensAt?.slice(0, 7) ?? program.month ?? "";
}

/**
 * 조건이 맞고 앞으로 넉 달 안에 공고가 나올 사업 중 먼저 준비할 것을 고른다.
 * 공고가 나와 마감일이 정해진 사업은 달이 지나도 마감 전까지 남긴다. 예산 소진 시까지 받는 융자가 내내 추천을 차지하지 않게 마감일이 없으면 달로만 본다.
 */
export function pickPrograms(matches: readonly MatchedProgram[], now: Date, count = 3) {
  const from = upcomingMonth(now);
  const [year = 0, month = 1] = from.split("-").map(Number);
  const until = new Date(Date.UTC(year, month + 2, 1)).toISOString().slice(0, 7);
  return matches
    .filter(({ status, program }) => {
      if (status !== "fit") return false;
      if (noticeStatus(program, now) === "closed") return false;
      return program.notice?.closesAt || (program.month && program.month >= from && program.month <= until);
    })
    .filter(({ program }) => program.type !== "행사·네트워킹")
    .sort(byScore)
    .slice(0, count)
    .sort((a, b) => startMonth(a).localeCompare(startMonth(b)) || byScore(a, b));
}

export type ProgramGroup = { key: string; title: string; items: MatchedProgram[] };

export function monthLabel(month: string) {
  return `${Number(month.slice(5))}월`;
}

/** 달(YYYY-MM)이 아닌 묶음. 키 순서대로 보인다. */
const GROUP_TITLES: Record<string, string> = {
  "0": "지금 모집 중이에요",
  "1": "곧 모집을 시작해요",
  "2": "이미 열렸을 수 있어요",
  z: "수시로 뽑거나 아직 미정이에요",
  zz: "모집이 끝났어요",
};
const NOTICE_GROUPS = { open: "0", soon: "1", closed: "zz" } as const;

export function groupByMonth(matches: readonly MatchedProgram[], now: Date): ProgramGroup[] {
  const from = upcomingMonth(now);
  const groups = new Map<string, MatchedProgram[]>();
  for (const match of matches) {
    const { month } = match.program;
    const recruiting = noticeStatus(match.program, now);
    const key = recruiting ? NOTICE_GROUPS[recruiting] : !month ? "z" : month < from ? "2" : month;
    groups.set(key, [...(groups.get(key) ?? []), match]);
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, items]) => ({
      key,
      title: GROUP_TITLES[key] ?? `${monthLabel(key)}에 공고가 나올 예정이에요`,
      items: items.sort(byScore),
    }));
}
