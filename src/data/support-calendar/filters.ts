import type { CalendarItem } from "./types";

type Option = { value: string; label: string };

export const STAGE_OPTIONS = [
  { value: "pre", label: "예비창업자", stage: "예비" },
  { value: "y3", label: "3년 이내", stage: "3년 이내" },
  { value: "y7", label: "3~7년", stage: "3~7년" },
  { value: "y7plus", label: "7년 초과", stage: "7년 초과" },
  { value: "restart", label: "재창업", stage: "재창업" },
] as const;

export const AGE_OPTIONS: Option[] = [
  { value: "youth", label: "청년 대상만" },
  { value: "40plus", label: "40세 이상 가능" },
];

export const REGION_OPTIONS: Option[] = [
  ["seoul", "서울"],
  ["gyeonggi", "경기"],
  ["incheon", "인천"],
  ["gangwon", "강원"],
  ["chungbuk", "충북"],
  ["chungnam", "충남"],
  ["sejong", "세종"],
  ["daejeon", "대전"],
  ["gyeongbuk", "경북"],
  ["gyeongnam", "경남"],
  ["daegu", "대구"],
  ["busan", "부산"],
  ["ulsan", "울산"],
  ["jeonbuk", "전북"],
  ["jeonnam", "전남"],
  ["gwangju", "광주"],
  ["jeju", "제주"],
].map(([value, label]) => ({ value: value!, label: label! }));

/** 원문 분류 그대로 쓰고, 주소에는 짧은 영문 값을 남긴다. */
export const FIELD_OPTIONS: Option[] = [
  { value: "biz", label: "사업화" },
  { value: "rnd", label: "기술개발(R&D)" },
  { value: "space", label: "시설·공간·보육" },
  { value: "edu", label: "멘토링·컨설팅·교육" },
  { value: "event", label: "행사·네트워크" },
  { value: "global", label: "글로벌" },
  { value: "people", label: "인력" },
  { value: "loan", label: "융자·보증" },
];

export type CalendarFilters = {
  stage: string;
  age: string;
  region: string;
  field: string;
  /** 창업기업이 직접 신청하지 않는 공고(주관기관·교육생·행사·펀드)까지 볼지 */
  all: boolean;
  view: "month" | "list";
};

const pick = (options: readonly { value: string }[], value: string | null) =>
  options.some((option) => option.value === value) ? (value as string) : "";

/** 주소에서 거른 상태를 읽는다. 모르는 값은 없는 것으로 본다. */
export function readCalendarFilters(search: string): CalendarFilters {
  const params = new URLSearchParams(search);
  return {
    stage: pick(STAGE_OPTIONS, params.get("stage")),
    age: pick(AGE_OPTIONS, params.get("age")),
    region: pick(REGION_OPTIONS, params.get("region")),
    field: pick(FIELD_OPTIONS, params.get("field")),
    all: params.get("all") === "1",
    view: params.get("view") === "list" ? "list" : "month",
  };
}

/** 거른 상태만 바꾸고 utm을 비롯한 나머지 값은 그대로 둔다. */
export function writeCalendarFilters(search: string, patch: Partial<CalendarFilters>) {
  const params = new URLSearchParams(search);
  for (const [key, value] of Object.entries(patch)) {
    const text = value === true ? "1" : value === false || value === "month" ? "" : value;
    if (text) params.set(key, text);
    else params.delete(key);
  }
  const next = params.toString();
  return next ? `?${next}` : "";
}

const labelOf = (options: readonly Option[], value: string) => options.find((option) => option.value === value)?.label;

type Fit = "yes" | "unsure" | "no";

/** 고른 단계·나이·지역이 원문 조건과 맞는지. 원문만으로 알 수 없으면 "unsure"다. */
function conditionFits(item: CalendarItem, { stage, age, region }: CalendarFilters): Fit[] {
  const orUnsure = (key: string): Fit => (item.unsure.includes(key) ? "unsure" : "no");
  const fits: Fit[] = [];

  const stageName = STAGE_OPTIONS.find((option) => option.value === stage)?.stage;
  if (stageName) {
    // 부문마다 대상이 다른 사업은 "제한 없음"이 있어도 고른 단계가 적혀 있을 때만 맞는 것으로 본다.
    const open = item.stages.includes("제한 없음") && !item.unsure.includes("stages");
    if (item.excludedStages.includes(stageName)) fits.push("no");
    else if (item.stages.includes(stageName) || open) fits.push("yes");
    else fits.push(item.stages.length ? orUnsure("stages") : "unsure");
  }
  // 청년·중년처럼 청년이 드는지 나이 기준이 원문에 없는 사업은 남긴다.
  if (age === "youth") fits.push(item.youthOnly ? "yes" : orUnsure("ageLimit"));
  if (age === "40plus") fits.push(item.youthOnly || item.unsure.includes("ageLimit") ? orUnsure("ageLimit") : "yes");
  const regionName = labelOf(REGION_OPTIONS, region);
  if (regionName) {
    const open = item.regions.length === 0 && !item.unsure.includes("regionLimit");
    fits.push(open || item.regions.includes(regionName) ? "yes" : orUnsure("regionLimit"));
  }
  return fits;
}

/** 고른 조건이 원문과 맞는 사업(matched)을 앞에 두고, 원문만으로 알 수 없는 사업(unsure)은 숨기지 않고 뒤에 잇는다. */
export function filterCalendar(items: CalendarItem[], filters: CalendarFilters) {
  const field = labelOf(FIELD_OPTIONS, filters.field);
  const matched: CalendarItem[] = [];
  const unsure: CalendarItem[] = [];
  for (const item of items) {
    if ((!filters.all && !item.direct) || (field && item.field !== field)) continue;
    const fits = conditionFits(item, filters);
    if (fits.includes("no")) continue;
    (fits.includes("unsure") ? unsure : matched).push(item);
  }
  return { matched, unsure };
}

/** "2027-02" → "2월", "2026-12" → "2026년 12월" */
export function monthTitle(month: string) {
  const [year, number] = month.split("-");
  return `${year === "2027" ? "" : `${year}년 `}${Number(number)}월`;
}

const OPEN = "open";
const ALWAYS = "always";
const UNDATED = "undated";
const GROUP_TITLES: Record<string, string> = { [OPEN]: "지금 모집 중", [ALWAYS]: "상시·수시", [UNDATED]: "예정 월 미정" };

/** 갚거나 보증을 받는 사업이 아닌지 */
const isGrant = ({ isLoan, field }: CalendarItem) => !isLoan && field !== "융자·보증";

/** "2027-01" → "2026-12" */
function monthBefore(month: string) {
  const [year, number] = month.split("-").map(Number) as [number, number];
  return number === 1 ? `${year - 1}-12` : `${year}-${String(number - 1).padStart(2, "0")}`;
}

/**
 * 월마다 묶는다. 예정 월이 두 달에 걸친 사업은 두 달 모두에 넣는다.
 * 지금 모집 중인 사업은 몇 월이든 맨 위 묶음으로 옮기고 월 묶음에는 다시 넣지 않는다. 그 안에서 융자·보증은 뒤에 둔다.
 * 시작하는 달의 바로 앞 달을 맨 위에 접어 두고(isLastMonth), 시작하는 달부터 놓는다. 상시·수시, 미정, 더 지난 달은 뒤에 둔다.
 */
export function groupByMonth(items: CalendarItem[], startMonth: string) {
  const lastMonth = monthBefore(startMonth);
  const groups = new Map<string, CalendarItem[]>();
  for (const item of items) {
    const months = item.months.length ? item.months : [item.alwaysOpen ? ALWAYS : UNDATED];
    for (const month of item.status === "open" ? [OPEN] : months) {
      groups.set(month, [...(groups.get(month) ?? []), item]);
    }
  }
  const rank = (month: string) =>
    month === OPEN ? -1 : month === lastMonth ? 0 : month === ALWAYS ? 2 : month === UNDATED ? 3 : month < startMonth ? 4 : 1;
  return [...groups]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([month, monthItems]) => ({
      month,
      title: GROUP_TITLES[month] ?? monthTitle(month),
      shortTitle: GROUP_TITLES[month] ?? monthTitle(month).replace(/^20/, ""),
      items: month === OPEN ? [...monthItems].sort((a, b) => Number(isGrant(b)) - Number(isGrant(a))) : monthItems,
      isLastMonth: month === lastMonth,
      isOpenNow: month === OPEN,
      isUpcomingMonth: /^\d/.test(month) && month >= startMonth,
    }));
}

/**
 * 처음에 펴 두는 묶음: 지금 모집 중과 시작하는 달부터 두 묶음. 지난달 묶음은 그것밖에 없을 때만 편다.
 * 모집 중인 것이 융자·보증뿐이면 첫 화면이 융자로 시작하지 않게 접어 둔다. 융자·보증만 골라 본 화면에서는 편다.
 */
export function initiallyOpen(groups: ReturnType<typeof groupByMonth>) {
  const noGrants = !groups.some(({ items }) => items.some(isGrant));
  const openNow = groups.filter(({ isOpenNow, items }) => isOpenNow && (noGrants || items.some(isGrant)));
  const rest = groups.filter(({ isLastMonth, isOpenNow }) => !isLastMonth && !isOpenNow).slice(0, 2);
  const shown = [...openNow, ...rest];
  return (shown.length ? shown : groups).map(({ month }) => month);
}

/** 목록 위 한 줄. 월 줄과 같은 묶음에서 세어 두 수가 늘 같다. "대상은 원문 확인" 사업도 들어가고, 그 개수는 화면이 따로 알린다. */
export function calendarSummary(groups: ReturnType<typeof groupByMonth>) {
  const total = new Set(groups.flatMap(({ items }) => items)).size;
  if (!total) return "맞는 사업이 없어요.";
  const open = groups.find(({ isOpenNow }) => isOpenNow);
  if (open) return `사업 ${total}개, 지금 모집 중 ${open.items.length}개`;
  const month = groups.find(({ isUpcomingMonth }) => isUpcomingMonth);
  return month ? `사업 ${total}개, ${month.title} 예정 ${month.items.length}개` : `사업 ${total}개`;
}
