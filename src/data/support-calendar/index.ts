import { hasPassed } from "@/data/has-passed";

import { calendarAction } from "./actions";
import { REGION_OPTIONS, monthTitle } from "./filters";
import rows from "./programs.json" with { type: "json" };
import statuses from "./status.json" with { type: "json" };
import type { CalendarItem, CalendarNotice, CalendarProgram, CalendarStatus } from "./types";

export const CALENDAR_PATH = "/support-calendar";
export const CALENDAR_SOURCE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556&parentSeq=1073556";
export const CALENDAR_PROGRAMS: CalendarProgram[] = rows;
export const CALENDAR_NOTICES: Record<string, CalendarNotice> = statuses;

/** 원문 표기에서 연도 표시와 (예정)만 덜어 낸다. "’27.2월 또는 3월" → "2월 또는 3월". 원문 칸이 비었으면 "미정"이다. */
export function plannedMonthLabel({ plannedMonthText, plannedMonths }: Pick<CalendarProgram, "plannedMonthText" | "plannedMonths">) {
  // "①(사전기획) ’27.5월 ②(성장연계) ’27.3월"처럼 유형마다 다른 달은 달만 모아 적는다.
  if (plannedMonthText?.includes("①")) return plannedMonths.map(monthTitle).join(", ");
  const label = (plannedMonthText ?? "")
    .replace(/\(예정\)/g, "")
    .replace(/['’‘](2[67])년/g, "20$1년")
    .replace(/['’‘]26\.\s*/g, "2026년 ")
    .replace(/['’‘]27\.\s*/g, "")
    .replace(/월\s+(?=\d)/g, "월, ")
    .trim();
  return !label || label === "-" ? "미정" : label;
}

const compact = (text: string) => text.replace(/[\s·ㆍ‧()（）「」『』\-,’']/g, "");

/** 공고 이름에 사업 이름이 없거나, 같은 사업 이름이 여러 줄이면 공고 이름을 함께 보여 준다. */
function differentNoticeName({ name, noticeName }: CalendarProgram, sameName: boolean) {
  if (!noticeName) return null;
  const core = compact(name.replace(/\(.*\)/, "")).replace(/(지원사업|사업|지원|프로그램|프로젝트)+$/, "");
  if (!sameName && compact(noticeName).includes(core)) return null;
  return noticeName.replace(/^2027년도?\s*/, "");
}

const LONG_REGION_NAMES: [RegExp, string][] = [
  [/충청북도/, "충북"],
  [/충청남도/, "충남"],
  [/경상북도/, "경북"],
  [/경상남도/, "경남"],
  [/전라북도|전북특별자치도/, "전북"],
  [/전라남도/, "전남"],
];
const CAPITAL_AREA = ["서울", "경기", "인천"];

/** 원문 지역 조건 → 신청할 수 있는 지역. 지역 이름을 찾지 못하면 빈 배열(지역으로 거르지 않음)이다. */
export function regionsFromText(text: string | null) {
  if (!text) return [];
  const all = REGION_OPTIONS.map(({ label }) => label);
  if (/비수도권|수도권 이외/.test(text)) return all.filter((label) => !CAPITAL_AREA.includes(label));
  return all.filter((label) => text.includes(label) || LONG_REGION_NAMES.some(([pattern, name]) => name === label && pattern.test(text)));
}

/** 대상 문장에 이미 있는 지역 조건은 되풀이하지 않는다. */
function regionNote({ regionLimit, targetText }: CalendarProgram) {
  const text = regionLimit?.replace(/\(.*\)/, "").trim();
  return !text || targetText?.includes(text) ? null : text;
}

const currentMonth = (now: number) => new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 7);

/** 사람이 고치지 않아도 접수 시작, 마감, 지난 예정 월에 맞춰 바뀌는 상태 */
export function noticeStatus(notice: CalendarNotice | undefined, months: string[], now = Date.now()): CalendarStatus {
  if (notice?.status === "closed" || hasPassed(notice?.closesAt, now)) return "closed";
  if (notice?.opensAt) return hasPassed(notice.opensAt, now) ? "open" : "scheduled";
  if (notice?.status === "open") return "open";
  if (notice?.url) return "announced";
  const lastMonth = [...months].sort().at(-1);
  return lastMonth && lastMonth < currentMonth(now) ? "checking" : "planned";
}

const kstText = (at: string, time: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric", ...time }).format(new Date(at));

function closesLabel({ closesAt, closesText }: CalendarNotice) {
  if (!closesAt) return closesText ?? null;
  return `${kstText(closesAt, { hour: "numeric", minute: "2-digit", hourCycle: "h23" })} 마감`;
}

/** 창업기업·예비창업자가 직접 신청하지 않는 사업에 붙이는 말. 신청하는 쪽이 "기타"인 사업은 공고 성격을 id로 적는다. */
const APPLICANT_NOTES: Record<string, string> = {
  주관기관: "주관기관 모집",
  "학생·교육생": "학생·교육생 모집",
  "comeup-2027": "행사 참가",
  "university-startup-fund": "펀드 출자 공고",
};

/** 원문 대상을 보면 신청할 수 없는 단계. 유니콘브릿지는 누적 투자유치 50억원 이상 기업이 대상이다. */
const EXCLUDED_STAGES: Record<string, string[]> = { "unicorn-bridge": ["예비"] };

/** 같은 달 안의 순서: 안내나 양식이 있는 사업 → 융자가 아닌 사업 → 공고예산이 큰 사업 */
function byUsefulness(a: CalendarProgram, b: CalendarProgram) {
  return (
    Number(calendarAction(b.id) !== null) - Number(calendarAction(a.id) !== null) ||
    Number(a.isLoan) - Number(b.isLoan) ||
    (b.announcedBudget ?? 0) - (a.announcedBudget ?? 0) ||
    a.name.localeCompare(b.name, "ko")
  );
}

/** 화면이 시작하는 달. 이번 달이지만 2027년 1월보다 앞서지는 않는다. */
export function startMonth(now = Date.now()) {
  const month = currentMonth(now);
  return month < "2027-01" ? "2027-01" : month;
}

export function calendarItems(now = Date.now()): CalendarItem[] {
  const names = CALENDAR_PROGRAMS.map(({ name }) => name);
  return [...CALENDAR_PROGRAMS].sort(byUsefulness).map((program) => {
    const notice = CALENDAR_NOTICES[program.id];
    return {
      id: program.id,
      name: program.name,
      noticeName: differentNoticeName(program, names.indexOf(program.name) !== names.lastIndexOf(program.name)),
      ministry: program.ministry,
      field: program.category,
      target: program.targetText?.replace(/^·\s*/, "") ?? null,
      months: program.plannedMonths,
      monthLabel: plannedMonthLabel(program),
      alwaysOpen: /상시|수시/.test(program.plannedMonthText ?? ""),
      stages: program.stages,
      unsure: program.unsure,
      excludedStages: EXCLUDED_STAGES[program.id] ?? [],
      youthOnly: program.ageLimit !== null && !program.ageLimit.includes("중년"),
      regions: regionsFromText(program.regionLimit),
      regionNote: regionNote(program),
      direct: program.applicant === "창업기업·예비창업자",
      applicantNote: APPLICANT_NOTES[program.id] ?? APPLICANT_NOTES[program.applicant] ?? null,
      isLoan: program.isLoan,
      hasGuarantee: program.hasGuarantee,
      page: program.page,
      status: noticeStatus(notice, program.plannedMonths, now),
      noticeUrl: notice?.url ?? null,
      opensLabel: notice?.opensAt ? `${kstText(notice.opensAt)}부터 접수` : null,
      closesLabel: notice ? closesLabel(notice) : null,
      action: calendarAction(program.id),
    };
  });
}
