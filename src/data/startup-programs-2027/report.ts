import {
  FIELDS,
  groupByMonth,
  matchPrograms,
  monthLabel,
  programScore,
  REGIONS,
  STAGES,
  SUPPORT_TYPES,
  upcomingMonth,
  type Conditions,
  type MatchedProgram,
  type ProgramGroup,
  type StartupProgram,
} from "./match.ts";
import { districtsIn } from "./listing/districts.ts";

/** 통합공고 표에서 옮긴 내용. 없는 칸은 뺀다. */
export type ProgramDetail = { overview?: string; support?: string; office?: string; host?: string };
export type ProgramDetails = Readonly<Record<string, ProgramDetail>>;

/** 통합공고 원문의 쪽수와 사업 수 */
export const NOTICE_PAGES = 131;
export const NOTICE_URL = "https://www.k-startup.go.kr/web/s/7GYEpiYhmL";
const PICK_COUNT = 5;
/** 추천 기준(`programScore`)을 화면과 PDF에 알리는 말 */
export const PICK_NOTE = "사업화 자금·예산 큰 사업 위주";

export type ProgramReport = {
  /** 조건에 맞는 모든 사업의 달별 일정 */
  calendar: ProgramGroup[];
  /** 추천 사업. 세부조건이 있는 사업은 넣지 않는다. 지역과 업력을 고르기 전에는 누구에게나 같아서 비워 둔다. */
  picks: MatchedProgram[];
  /** `picks`를 뺀 나머지 */
  rest: ProgramGroup[];
};

/** 지역과 업력을 알아야 내 사업이라고 할 만큼 줄어든다. */
export function canReport({ region, stage }: Conditions) {
  return Boolean(region && stage);
}

export function buildReport(programs: readonly StartupProgram[], conditions: Conditions, now: Date): ProgramReport {
  const matches = matchPrograms(programs, conditions);
  const from = upcomingMonth(now);
  const { fields } = conditions;
  const pickScore = (program: StartupProgram) => programScore(program, fields);
  const picks = matches
    .filter(({ program, reason }) => !reason && (program.month ?? "") >= from && program.type !== "행사·네트워킹")
    .sort((a, b) => pickScore(b.program) - pickScore(a.program) || a.program.id - b.program.id)
    .slice(0, canReport(conditions) ? PICK_COUNT : 0)
    .sort((a, b) => (a.program.month ?? "").localeCompare(b.program.month ?? "") || pickScore(b.program) - pickScore(a.program));
  const picked = new Set(picks.map(({ program }) => program.id));
  return {
    calendar: groupByMonth(matches, fields, now),
    picks,
    rest: groupByMonth(
      matches.filter(({ program }) => !picked.has(program.id)),
      fields,
      now,
    ),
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

/** 목록에 쓰는 짧은 시기: "1월 예정", "2~3월 예정", "수시", "미정" */
export function shortWhenLabel({ when, month }: StartupProgram) {
  const text = when
    .replace(/[’‘']\s*27\.\s*|\((예정|미정)\)/g, "")
    .replace(/\s*~\s*/g, "~")
    .trim();
  if (/^\d+(~\d+)?월((, ?| 또는 )\d+월)*$/.test(text)) {
    return `${text.replace(/, ?/g, "·").replace(/^(\d+)월 또는 (\d+월)$/, "$1~$2")} 예정`;
  }
  if (month) return `${month.startsWith("2026") ? "2026년 " : ""}${monthLabel(month)} 예정`;
  return /상시|수시|연중/.test(text) ? "수시" : "미정";
}

export function budgetLabel({ budget }: StartupProgram) {
  return budget > 0 ? `${budget.toLocaleString("ko-KR")}억 원` : "";
}

export function officeLabel({ agency }: StartupProgram, detail: ProgramDetail | undefined) {
  const office = detail?.office ?? agency;
  return detail?.host && !office.startsWith(detail.host) ? `${office} · ${detail.host}` : office;
}

export function conditionLabel({ region, district, stage, age, fields, restart, types }: Conditions) {
  return [
    district ? `${region} ${district}` : region,
    STAGES.find(({ id }) => id === stage)?.label,
    restart && "재창업",
    age !== null && `만 ${age}세`,
    ...FIELDS.filter(({ id }) => fields.includes(id)).map(({ label }) => label),
    ...types,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function reportQuery({ region, district, stage, age, fields, restart, types }: Conditions) {
  const params = new URLSearchParams({ region, stage });
  if (district) params.set("district", district);
  if (age !== null) params.set("age", String(age));
  for (const field of fields) params.append("field", field);
  if (restart) params.set("restart", "1");
  for (const type of types) params.append("type", type);
  return params.toString();
}

/** 고를 수 있는 값이 아니면 undefined */
export function parseReportQuery(params: URLSearchParams): Conditions | undefined {
  const region = REGIONS.find((name) => name === params.get("region"));
  const stage = STAGES.find(({ id }) => id === params.get("stage"))?.id;
  if (!region || !stage) return undefined;
  const ageText = params.get("age") ?? "";
  const district = params.get("district") ?? "";
  if (ageText && !/^\d{2}$/.test(ageText)) return undefined;
  return {
    region,
    stage,
    district: districtsIn(region).includes(district) ? district : "",
    age: ageText ? Number(ageText) : null,
    fields: FIELDS.filter(({ id }) => params.getAll("field").includes(id)).map(({ id }) => id),
    restart: params.get("restart") === "1",
    types: SUPPORT_TYPES.filter((type) => params.getAll("type").includes(type)),
  };
}
