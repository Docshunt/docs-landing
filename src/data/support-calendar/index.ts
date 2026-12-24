import { hasPassed } from "@/components/site/molecules/guide/has-passed";

import { CALENDAR_ACTIONS } from "./actions";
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

export function noticeStatus(notice: CalendarNotice | undefined, now = Date.now()): CalendarStatus {
  if (notice?.status !== "open") return notice?.status === "closed" ? "closed" : "planned";
  return hasPassed(notice.closesAt, now) ? "closed" : "open";
}

function closesLabel(closesAt: string | undefined) {
  if (!closesAt) return null;
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(closesAt));
}

/** 같은 달 안의 순서: 안내나 양식이 있는 사업 → 융자가 아닌 사업 → 공고예산이 큰 사업 */
function byUsefulness(a: CalendarProgram, b: CalendarProgram) {
  return (
    Number(b.id in CALENDAR_ACTIONS) - Number(a.id in CALENDAR_ACTIONS) ||
    Number(a.isLoan) - Number(b.isLoan) ||
    (b.announcedBudget ?? 0) - (a.announcedBudget ?? 0) ||
    a.name.localeCompare(b.name, "ko")
  );
}

/** 이번 달보다 앞선 달을 뒤로 보내는 데 쓴다. */
export const thisMonth = () => currentMonth(Date.now());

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
      stagesUnsure: program.stagesUnsure,
      youthOnly: program.ageLimit !== null && !program.ageLimit.includes("중년"),
      regions: regionsFromText(program.regionLimit),
      regionNote: regionNote(program),
      direct: program.applicant === "창업기업·예비창업자",
      applicant: program.applicant,
      isLoan: program.isLoan,
      page: program.page,
      status: noticeStatus(notice, now),
      noticeUrl: notice?.url ?? null,
      closesLabel: closesLabel(notice?.closesAt),
      action: CALENDAR_ACTIONS[program.id] ?? null,
    };
  });
}
