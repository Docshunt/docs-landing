import type { SupportProgram } from "./support-programs.ts";
import { normalizeSupportTypes } from "./weekly-support-programs-model.ts";

/** 연구개발비를 주거나 과제를 새로 뽑는 공고 */
const RESEARCH_FUND = /연구개발비|연구비|공동 ?R&D|R&D 프로젝트|신규 ?(연구개발)?과제|선정 ?계획|연구개발기관 (모집|선정)/;
/** 과제를 하는 돈이 아니라 과제를 준비하는 일을 돕는 공고 */
const RESEARCH_PLANNING = /과제 ?(발굴|기획)|기획 ?지원|로드맵/;
const TESTING = /시험|인증|성능 ?평가|성능 ?검증|실증|검증|평가 ?기반|장비|오픈랩|시뮬레이션/;
const TESTING_SERVICE = /시험|인증|성능 ?평가|성능 ?검증|(분석|연구|시험)? ?장비 ?(이용|활용|사용)|시뮬레이션/;
/** 사업화 자금으로 적혀 있어도 제목에 시험·장비 이용을 돕는다고 밝힌 공고 */
const TESTING_TITLE = /시험 ?[·ㆍ]? ?(분석|평가|인증)|성능 ?평가|장비.{0,12}(공동 ?활용|이용|사용) ?지원/;
const RESEARCH_TITLE = /R&D|연구개발|기술개발.*과제/;

/**
 * 공고에 적힌 종류는 시험·인증·장비 지원까지 R&D로 적는다. 연구개발비로 과제를 하는 공고만 R&D로 두고 나머지를 나눈다.
 * 어느 쪽인지 분명하지 않으면 R&D에 그대로 둔다.
 */
export function supportTypeOf(program: Pick<SupportProgram, "title" | "supportType" | "supportTypes" | "supportContent">) {
  const { supportTypeLabel: written } = normalizeSupportTypes(program.supportTypes, program.supportType);
  const { title } = program;
  const content = program.supportContent.join(" / ");
  const isResearch = written === "R&D" || (!written && RESEARCH_TITLE.test(title));
  if (!isResearch) return (!written || written === "사업화 자금") && TESTING_TITLE.test(title) ? "시험·장비" : written;
  if (RESEARCH_PLANNING.test(title)) return "교육·멘토링";
  if (RESEARCH_FUND.test(`${title} / ${content}`)) return "R&D";
  return TESTING.test(title) || TESTING_SERVICE.test(content) ? "시험·장비" : "R&D";
}

const LEGAL_RESEARCHER = /연구개발기관|연구기관|법령상|법정|혁신법/;
const COMPANY_ONLY = /(중소|중견|벤처|창업|제조) ?(기업|업체|업자)/;

/** 신청 대상이 기업으로 정해지지 않고 법령상 연구개발기관(대학·연구소·기업)인 과제 */
export function isJointResearch(type: string | undefined, target: string) {
  if (type !== "R&D" || COMPANY_ONLY.test(target)) return false;
  return LEGAL_RESEARCHER.test(target) || (/기관|단체/.test(target) && !/기업|업체|사업자/.test(target));
}
