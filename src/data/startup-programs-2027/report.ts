import {
  FIELDS,
  groupByMonth,
  matchPrograms,
  REGIONS,
  STAGES,
  SUPPORT_TYPES,
  upcomingMonth,
  type Conditions,
  type MatchedProgram,
  type ProgramGroup,
  type StartupProgram,
} from "./match.ts";

/** 통합공고 표에서 옮긴 내용. 없는 칸은 뺀다. */
export type ProgramDetail = { overview?: string; support?: string; office?: string; host?: string };
export type ProgramDetails = Readonly<Record<string, ProgramDetail>>;

/** 통합공고 원문의 쪽수와 사업 수 */
export const NOTICE_PAGES = 131;
export const NOTICE_URL = "https://www.k-startup.go.kr/web/s/7GYEpiYhmL";
const PICK_COUNT = 5;
/** 추천 기준(`pickScore`)을 화면과 PDF에 알리는 말 */
export const PICK_NOTE = "사업화 자금·예산 큰 사업 위주";

export type ProgramReport = {
  fitCount: number;
  /** 조건에 맞는 모든 사업의 달별 일정 */
  calendar: ProgramGroup[];
  /** 추천 사업. 지역과 업력을 고르기 전에는 누구에게나 같아서 비워 둔다. */
  picks: MatchedProgram[];
  /** `picks`를 뺀 나머지 */
  rest: ProgramGroup[];
  checks: MatchedProgram[];
};

/** 지역과 업력을 알아야 내 사업이라고 할 만큼 줄어든다. */
export function canReport({ region, stage }: Conditions) {
  return Boolean(region && stage);
}

const TYPE_WEIGHT: Record<string, number> = {
  "사업화 자금": 100,
  "R&D": 60,
  "융자·보증": 40,
  "해외 진출": 40,
  "공간·입주": 30,
  "교육·멘토링": 20,
};

/** 사업화 자금, 우리 지역·분야만 받는 사업, 예산이 큰 사업을 앞에 둔다. */
function pickScore({ type, region, fields, budget }: StartupProgram) {
  return (TYPE_WEIGHT[type] ?? 0) + (region === "전국" ? 20 : 10) + (fields?.length ? 15 : 0) + Math.min(30, Math.log10(1 + budget) * 10);
}

export function buildReport(programs: readonly StartupProgram[], conditions: Conditions, now: Date): ProgramReport {
  const matches = matchPrograms(programs, conditions);
  const fit = matches.filter(({ reason }) => !reason);
  const from = upcomingMonth(now);
  const picks = fit
    .filter(({ program }) => (program.month ?? "") >= from && program.type !== "행사·네트워킹")
    .sort((a, b) => pickScore(b.program) - pickScore(a.program) || a.program.id - b.program.id)
    .slice(0, canReport(conditions) ? PICK_COUNT : 0)
    .sort((a, b) => (a.program.month ?? "").localeCompare(b.program.month ?? "") || pickScore(b.program) - pickScore(a.program));
  const picked = new Set(picks.map(({ program }) => program.id));
  return {
    fitCount: fit.length,
    calendar: groupByMonth(fit, now),
    picks,
    rest: groupByMonth(
      fit.filter(({ program }) => !picked.has(program.id)),
      now,
    ),
    checks: groupByMonth(
      matches.filter(({ reason }) => reason),
      now,
    ).flatMap(({ items }) => items),
  };
}

/** "’27.2월 또는 3월" → "2월 또는 3월". 지난해만 연도를 남긴다. */
export function whenLabel({ when }: StartupProgram) {
  const label = when
    .replace(/[’‘']?\s*26\.\s*/g, "2026년 ")
    .replace(/[’‘']?\s*27\.\s*/g, "")
    .replace(/[’‘']27년\s*/g, "")
    .replace(/\s*~\s*/g, "~")
    .replace(/,\s*/g, ", ")
    .trim();
  return label || "미정";
}

export function budgetLabel({ budget }: StartupProgram) {
  return budget > 0 ? `${budget.toLocaleString("ko-KR")}억 원` : "";
}

export function officeLabel({ agency }: StartupProgram, detail: ProgramDetail | undefined) {
  const office = detail?.office ?? agency;
  return detail?.host && !office.startsWith(detail.host) ? `${office} · ${detail.host}` : office;
}

export function conditionLabel({ region, district, stage, age, field, restart, types }: Conditions) {
  return [
    district ? `${region} ${district}` : region,
    STAGES.find(({ id }) => id === stage)?.label,
    restart && "재창업",
    age !== null && `만 ${age}세`,
    FIELDS.find(({ id }) => id === field)?.label,
    ...types,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function reportQuery({ region, district, stage, age, field, restart, types }: Conditions) {
  const params = new URLSearchParams({ region, stage });
  if (district) params.set("district", district);
  if (age !== null) params.set("age", String(age));
  if (field) params.set("field", field);
  if (restart) params.set("restart", "1");
  for (const type of types) params.append("type", type);
  return params.toString();
}

/** 고를 수 있는 값이 아니면 undefined */
export function parseReportQuery(params: URLSearchParams, districts: (region: string) => readonly string[]): Conditions | undefined {
  const region = REGIONS.find((name) => name === params.get("region"));
  const stage = STAGES.find(({ id }) => id === params.get("stage"))?.id;
  if (!region || !stage) return undefined;
  const ageText = params.get("age") ?? "";
  const district = params.get("district") ?? "";
  if (ageText && !/^\d{2}$/.test(ageText)) return undefined;
  return {
    region,
    stage,
    district: districts(region).includes(district) ? district : "",
    age: ageText ? Number(ageText) : null,
    field: FIELDS.find(({ id }) => id === params.get("field"))?.id ?? "",
    restart: params.get("restart") === "1",
    types: SUPPORT_TYPES.filter((type) => params.getAll("type").includes(type)),
  };
}
