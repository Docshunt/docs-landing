import { APP_URL } from "@/seo/metadata";

const formUrl = (noticeId: string) => `${APP_URL}/f/template?detailNoticeId=${noticeId}`;

/*
 * 블로그 버튼이 여는 앱의 양식. 모두 접수가 끝난 공고라 버튼에 "지난 공고 양식"이라고 쓴다.
 * 새 공고의 양식이 앱에 올라오면 여기 주소와 각 글의 버튼 문구를 함께 바꾼다.
 */

/** 2026년 모두의 창업 2차 신청 문항(한 줄 소개·배경·차별점·수익·사업화 계획·책임멘토·역량) */
export const MODOO_APPLICATION_FORM_URL = formUrl("845b84d3-1aee-f5d5-b029-a33c8f3feda5");
/** 2026년 모두의 창업 2차 일반트랙 1R 진출자가 내는 사업계획서 */
export const MODOO_ROUND1_FORM_URL = formUrl("6041b241-62e5-255a-fbb3-82aca27734ba");
/** 2026년 초기창업패키지(일반형) 사업계획서 */
export const EARLY_STARTUP_FORM_URL = formUrl("8a7e3c98-ca3e-cd3f-aa8c-2b726d11188f");
/** 2026년 재도전성공패키지 사업계획서 */
export const RESTART_SUCCESS_FORM_URL = formUrl("cf2e90a3-1e83-3f2d-d5ae-45d5ca2d2c6a");

/** 양식으로 가는 버튼 아래에 작은 글자로 붙이는 요금 안내 */
export const FORM_DRAFT_NOTE = "초안 전체 보기, AI로 고치기, 한글 파일 받기는 유료입니다.";
