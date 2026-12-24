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
  /** 원문만으로 다 정할 수 없는 조건. "stages"(예: 업력 조건 없이 "예비창업자 및 창업기업"), "ageLimit", "regionLimit" */
  unsure: string[];
  ageLimit: string | null;
  regionLimit: string | null;
  applicant: string;
  /** 공고예산(억 원). 화면에는 보이지 않고 같은 달 안의 순서에만 쓴다. */
  announcedBudget: number | null;
  isLoan: boolean;
  /** 지원내용 원문이 "융자·보증"인 사업 */
  hasGuarantee: boolean;
  /** 통합공고 PDF 쪽 */
  page: number;
};

/**
 * planned 공고 예정 · checking 예정 월이 지났는데 공고를 확인하지 못함 · announced 공고는 나왔고 신청 날짜는 따로 안내
 * · scheduled 접수 시작 전 · open 모집 중 · closed 마감
 */
export type CalendarStatus = "planned" | "checking" | "announced" | "scheduled" | "open" | "closed";

/**
 * status.json 한 줄. 확인한 공고만 적고, 줄이 없으면 '공고 예정'이다. 화면의 상태는 noticeStatus가 시각에 맞춰 정한다.
 * 예: "early-startup-package": { "status": "open", "url": "https://...", "closesAt": "2027-02-13T16:00:00+09:00" }
 * opensAt이 있으면 그 전에는 접수 시작일, 그 뒤에는 '모집 중'이 되고, closesAt이 지나면 '마감'이 된다. 둘 다 시간대까지 쓴 ISO 8601이다.
 * url만 있고 opensAt이 없는 planned는 공고는 나왔지만 신청 날짜를 따로 안내하는 사업이다.
 * closesText는 날짜로 끝나지 않는 마감("예산 소진 시까지")이다.
 * 초기창업패키지처럼 기업을 뽑는 사업에 주관기관 모집공고를 적지 않는다.
 */
export type CalendarNotice = { status: string; url?: string; opensAt?: string; closesAt?: string; closesText?: string };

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
  /** 원문만으로 다 정할 수 없는 조건 */
  unsure: string[];
  /** 원문 대상을 보면 신청할 수 없는 단계 */
  excludedStages: string[];
  /** 청년만 신청하는 사업 */
  youthOnly: boolean;
  /** 신청할 수 있는 지역. 비어 있으면 지역 제한 없음 */
  regions: string[];
  /** 대상 문장에 없는 지역 조건 */
  regionNote: string | null;
  /** 창업기업·예비창업자가 직접 신청하는 사업인지 */
  direct: boolean;
  /** 직접 신청하는 사업이 아닐 때 무엇을 뽑는 공고인지 */
  applicantNote: string | null;
  isLoan: boolean;
  hasGuarantee: boolean;
  page: number;
  status: CalendarStatus;
  noticeUrl: string | null;
  /** "12월 29일부터 접수" */
  opensLabel: string | null;
  /** "1월 13일 16:00 마감" 또는 "예산 소진 시까지" */
  closesLabel: string | null;
  action: CalendarAction | null;
};
