import type { CalendarAction } from "./actions";

/** programs.json 한 줄. 2027 통합공고(제2026-693호) 중앙부처 표의 한 줄과 같다. 원문에 없는 값은 null이다. */
export type CalendarProgram = {
  id: string;
  name: string;
  /** 사업 공고명. 공고가 다른 이름으로 나오는 사업이 많다. */
  noticeName: string | null;
  ministry: string;
  category: string;
  plannedMonthText: string | null;
  /** "2027-02" 형식. 월 미정·수시는 빈 배열 */
  plannedMonths: string[];
  targetText: string | null;
  stages: string[];
  /** 원문만으로 단계를 다 정할 수 없는 사업(예: 업력 조건 없이 "예비창업자 및 창업기업") */
  stagesUnsure: boolean;
  ageLimit: string | null;
  regionLimit: string | null;
  applicant: string;
  /** 공고예산(억 원). 화면에는 보이지 않고 같은 달 안의 순서에만 쓴다. */
  announcedBudget: number | null;
  isLoan: boolean;
  /** 통합공고 PDF 쪽 */
  page: number;
};

export type CalendarStatus = "planned" | "open" | "closed";

/**
 * status.json 한 줄. 줄이 없으면 '공고 예정'이다. 사업 id로 한 줄을 더하면 상태와 원문 링크가 바뀐다.
 * 예: "early-startup-package": { "status": "open", "url": "https://...", "closesAt": "2027-02-13T16:00:00+09:00" }
 * closesAt(시간대까지 쓴 ISO 8601)이 지나면 저절로 '마감'이 된다. 참여 기업을 뽑는 공고만 적고, 주관기관 모집공고는 적지 않는다.
 */
export type CalendarNotice = { status: string; url?: string; closesAt?: string };

/** 화면에 내려보내는 한 줄 */
export type CalendarItem = {
  id: string;
  name: string;
  /** 사업 이름과 다르게 나오는 공고 이름 */
  noticeName: string | null;
  ministry: string;
  field: string;
  target: string | null;
  months: string[];
  monthLabel: string;
  /** 월이 없는 사업 가운데 상시·수시로 받는 사업 */
  alwaysOpen: boolean;
  stages: string[];
  stagesUnsure: boolean;
  /** 청년만 신청하는 사업 */
  youthOnly: boolean;
  /** 신청할 수 있는 지역. 비어 있으면 지역 제한 없음 */
  regions: string[];
  /** 대상 문장에 없는 지역 조건 */
  regionNote: string | null;
  /** 창업기업·예비창업자가 직접 신청하는 사업인지 */
  direct: boolean;
  applicant: string;
  isLoan: boolean;
  page: number;
  status: CalendarStatus;
  noticeUrl: string | null;
  closesLabel: string | null;
  action: CalendarAction | null;
};
