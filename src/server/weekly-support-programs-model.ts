import type { SupportProgram } from "./support-programs.ts";

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export const WEEKLY_REGIONS = [
  "서울",
  "경기",
  "인천",
  "강원",
  "충북",
  "충남",
  "세종",
  "대전",
  "경북",
  "경남",
  "대구",
  "부산",
  "울산",
  "전북",
  "전남",
  "광주",
  "제주",
] as const;

export const WEEKLY_SUPPORT_TYPES = [
  "사업화 자금",
  "R&D",
  "판로 · 마케팅",
  "투자 · IR",
  "융자 · 보증",
  "교육 · 멘토링",
  "공간 · 입주",
] as const;

export type AudienceKind = "pre" | "biz";

export type WeeklyNoticeItem = {
  id: string;
  title: string;
  who?: string | undefined;
  regionLabel: string;
  regions: string[];
  supportTypeLabel?: string | undefined;
  supportTypes: string[];
  audience: AudienceKind[];
  agency?: string | undefined;
  supportAmount?: string | undefined;
  timeLabel?: string | undefined;
  hasApplicationForm: boolean;
  detailPath: string;
};

export type WeeklyDayGroup = {
  dateKey: string;
  heading: string;
  subLabel: string;
  isToday: boolean;
  items: WeeklyNoticeItem[];
};

export type WeeklyNoticesData = {
  thisWeekEndLabel: string;
  thisWeekCount: number;
  nextWeekCount: number;
  thisWeek: WeeklyDayGroup[];
  nextWeek: WeeklyDayGroup[];
};

export type WeeklyProgramInput = Pick<
  SupportProgram,
  | "productFileId"
  | "fileSourceId"
  | "title"
  | "organizingAgency"
  | "deadline"
  | "deadlineDateOnly"
  | "region"
  | "supportType"
  | "supportTypes"
  | "supportAmount"
  | "conditions"
  | "hasApplicationForm"
  | "announcementSummary"
>;

function kstParts(date: Date) {
  const shifted = new Date(date.getTime() + KST_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    weekday: shifted.getUTCDay(),
  };
}

function formatDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function dateKeyToEpochMs(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Date.UTC(year!, month! - 1, day!) - KST_OFFSET_MS;
}

function formatMonthDayWeekday(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(year!, month! - 1, day!)).getUTCDay()];
  return `${month}월 ${day}일(${weekday})`;
}

export function parseDeadlineKst(deadline?: string | null, deadlineDateOnly?: boolean) {
  const raw = deadline?.trim();
  if (!raw) return undefined;
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hasTime = Boolean(match[4] && match[5]);
  const hour = hasTime ? Number(match[4]) : 23;
  const minute = hasTime ? Number(match[5]) : 59;
  const dateOnly = deadlineDateOnly !== false || !hasTime;
  const epochMs = Date.UTC(year, month - 1, day, dateOnly ? 23 : hour, dateOnly ? 59 : minute, 59, 999) - KST_OFFSET_MS;
  const timeLabel =
    !dateOnly && !(hour === 23 && minute === 59)
      ? minute === 0
        ? `${hour}시까지`
        : `${hour}:${String(minute).padStart(2, "0")}까지`
      : undefined;
  return {
    dateKey: formatDateKey(year, month, day),
    epochMs,
    timeLabel,
  };
}

export function normalizeRegions(region?: string | null): { regions: string[]; regionLabel: string } {
  const raw = region?.trim();
  if (!raw || raw === "-" || raw.includes("전국")) {
    return { regions: ["전국"], regionLabel: "전국" };
  }
  const matched = WEEKLY_REGIONS.filter((name) => raw.includes(name));
  if (!matched.length) {
    return { regions: ["전국"], regionLabel: raw.split(",")[0]?.trim() || "전국" };
  }
  const regionLabel = matched.length <= 2 ? matched.join("·") : `${matched[0]} 외 ${matched.length - 1}`;
  return { regions: [...matched], regionLabel };
}

function canonicalSupportType(raw: string): string | undefined {
  const value = raw.replace(/\s+/g, " ").trim();
  if (!value) return undefined;
  if (value.includes("사업화") || value.includes("자금")) return "사업화 자금";
  if (value.includes("R&D") || value.includes("기술개발") || value.includes("연구")) return "R&D";
  if (value.includes("판로") || value.includes("마케팅") || value.includes("수출") || value.includes("전시")) return "판로 · 마케팅";
  if (value.includes("투자") || value.includes("IR")) return "투자 · IR";
  if (value.includes("융자") || value.includes("보증") || value.includes("대출")) return "융자 · 보증";
  if (value.includes("교육") || value.includes("멘토링") || value.includes("컨설팅") || value.includes("행사")) return "교육 · 멘토링";
  if (value.includes("공간") || value.includes("입주") || value.includes("보육")) return "공간 · 입주";
  return undefined;
}

export function normalizeSupportTypes(supportTypes: string[], supportType?: string | null) {
  const rawList = [...supportTypes, ...(supportType ? [supportType] : [])];
  const canonical = [...new Set(rawList.map(canonicalSupportType).filter((item): item is string => Boolean(item)))];
  const firstLabel = canonical[0] ?? supportType?.trim() ?? supportTypes[0]?.trim() ?? undefined;
  return { supportTypes: canonical, supportTypeLabel: firstLabel?.replace(/\s*·\s*/g, "·") };
}

export function inferAudience(program: Pick<WeeklyProgramInput, "title" | "conditions" | "announcementSummary">): AudienceKind[] {
  const targetCond = program.conditions?.find((c) => c.label.includes("대상") || c.label.includes("업력"))?.value ?? "";
  const haystack = `${targetCond} ${program.title} ${program.announcementSummary?.oneLine ?? ""}`;
  const hasPre = /예비\s*창업|사업자\s*미등록|\(예비\)/.test(haystack);
  const hasBiz = /중소기업|중견기업|창업기업|기창업|소상공인|제조기업|법인|사업자등록|벤처기업|업력|\(예비\)창업/.test(haystack);
  if (hasPre && !hasBiz) return ["pre"];
  if (hasBiz && !hasPre) return ["biz"];
  return ["pre", "biz"];
}

function extractWhoLine(program: Pick<WeeklyProgramInput, "conditions" | "announcementSummary">) {
  const target = program.conditions?.find(
    (c) => c.label.includes("지원 대상") || c.label.includes("신청 대상") || c.label === "대상",
  )?.value;
  const candidate = target?.trim() || program.announcementSummary?.oneLine?.trim();
  if (!candidate) return undefined;
  const cleaned = candidate.replace(/\s+/g, " ");
  return cleaned.length > 78 ? `${cleaned.slice(0, 77)}…` : cleaned;
}

export function buildWeeklyNoticesData(programs: WeeklyProgramInput[], now = new Date()): WeeklyNoticesData {
  const { year, month, day, weekday } = kstParts(now);
  const todayKey = formatDateKey(year, month, day);
  const todayStartMs = dateKeyToEpochMs(todayKey);
  const daysToSunday = weekday === 0 ? 0 : 7 - weekday;
  const thisWeekEndMs = todayStartMs + daysToSunday * DAY_MS;
  const nextWeekStartMs = thisWeekEndMs + DAY_MS;
  const nextWeekEndMs = nextWeekStartMs + 6 * DAY_MS;

  const thisWeekEndParts = kstParts(new Date(thisWeekEndMs));
  const thisWeekEndKey = formatDateKey(thisWeekEndParts.year, thisWeekEndParts.month, thisWeekEndParts.day);
  const nextWeekEndParts = kstParts(new Date(nextWeekEndMs));
  const nextWeekEndKey = formatDateKey(nextWeekEndParts.year, nextWeekEndParts.month, nextWeekEndParts.day);

  const nowMs = now.getTime();
  type Enriched = { dateKey: string; epochMs: number; item: WeeklyNoticeItem };
  const matched: Enriched[] = [];

  for (const program of programs) {
    const parsed = parseDeadlineKst(program.deadline, program.deadlineDateOnly);
    if (!parsed) continue;
    if (parsed.epochMs < nowMs) continue;
    if (parsed.dateKey > nextWeekEndKey) continue;

    const id = program.fileSourceId?.trim() || program.productFileId.trim();
    const { regions, regionLabel } = normalizeRegions(program.region);
    const { supportTypes, supportTypeLabel } = normalizeSupportTypes(program.supportTypes, program.supportType);

    matched.push({
      dateKey: parsed.dateKey,
      epochMs: parsed.epochMs,
      item: {
        id,
        title: program.title.trim(),
        who: extractWhoLine(program),
        regionLabel,
        regions,
        supportTypeLabel,
        supportTypes,
        audience: inferAudience(program),
        agency: program.organizingAgency?.trim() || undefined,
        supportAmount: program.supportAmount?.trim() || undefined,
        timeLabel: parsed.timeLabel,
        hasApplicationForm: program.hasApplicationForm === true,
        detailPath: `/support-programs/${encodeURIComponent(id)}`,
      },
    });
  }

  matched.sort((a, b) => a.epochMs - b.epochMs || a.item.title.localeCompare(b.item.title, "ko"));

  const groupByDay = (list: Enriched[]): WeeklyDayGroup[] => {
    const map = new Map<string, WeeklyNoticeItem[]>();
    for (const entry of list) {
      const bucket = map.get(entry.dateKey);
      if (bucket) bucket.push(entry.item);
      else map.set(entry.dateKey, [entry.item]);
    }
    return [...map.entries()].map(([dateKey, items]) => {
      const diffDays = Math.round((dateKeyToEpochMs(dateKey) - todayStartMs) / DAY_MS);
      const formatted = formatMonthDayWeekday(dateKey);
      if (diffDays === 0) {
        return { dateKey, heading: "오늘 마감", subLabel: formatted, isToday: true, items };
      }
      if (diffDays === 1) {
        return { dateKey, heading: "내일 마감", subLabel: formatted, isToday: false, items };
      }
      return { dateKey, heading: `${formatted} 마감`, subLabel: `${diffDays}일 남음`, isToday: false, items };
    });
  };

  const thisWeekEntries = matched.filter((entry) => entry.dateKey <= thisWeekEndKey);
  const nextWeekEntries = matched.filter((entry) => entry.dateKey > thisWeekEndKey);

  return {
    thisWeekEndLabel: formatMonthDayWeekday(thisWeekEndKey),
    thisWeekCount: thisWeekEntries.length,
    nextWeekCount: nextWeekEntries.length,
    thisWeek: groupByDay(thisWeekEntries),
    nextWeek: groupByDay(nextWeekEntries),
  };
}
