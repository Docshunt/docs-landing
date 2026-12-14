import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const MODOO2_RECRUIT_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148970279";
const MODOO2_ROUND1_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156785521";

const MSS_MODOO_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066642&cbIdx=310&parentSeq=1066642";
const MSS_PRE_STARTUP_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065953&cbIdx=310&parentSeq=1065953";
const MSS_MODOO_PROGRESS_URL = "https://www.mss.go.kr/site/gyeongnam/ex/bbs/View.do?bcIdx=1068519&cbIdx=217";

export const post63 = {
  page: 1,
  index: 1,
  slug: "modoo-startup-business-plan-form-difference",
  sourceUrl: "https://docshunt.ai/blog_detail/modoo-startup-business-plan-form-difference",
  title: "모두의 창업 사업계획서 양식, 예창패 한글 파일을 써도 될까요?",
  titleLines: ["모두의 창업 사업계획서 양식,", "예창패 파일을 써도 될까요?"],
  description:
    "모두의 창업 사업계획서 양식을 찾는다면 2026년 1기의 플랫폼 도전신청서 직접 입력 방식을 먼저 확인하세요. 예창패 한글 파일 제출 여부와 원고 재사용 범위를 설명합니다.",
  seo: {
    mainKeyword: "모두의 창업 사업계획서 양식",
    supportKeywords: ["모두의 창업 도전 신청서", "모두의 창업 신청", "예비창업패키지 사업계획서"],
    searchIntent: "모두의 창업 신청 때 예비창업패키지 한글 사업계획서를 제출하는지, 실제로 어떤 형식의 문서를 준비해야 하는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.07",
  modifiedDate: "2026.11.23",
  verification: {
    date: "2026.11.23",
    note: "Search Console에서 모두의 창업 사업계획서·사업계획서 양식 검색 수요를 확인했습니다. 2026년 모두의 창업 1기 통합 모집공고는 플랫폼에서 도전신청서를 직접 입력하고 신청서 외 별도 제출서류가 없다고 안내합니다. 2026년 예비창업패키지는 첨부 사업계획서 양식 1부 제출을 요구해 두 절차를 구분했습니다. 2026년 11월 23일 정책브리핑의 2차 모집 안내(2026.8.19)와 1라운드 진출자 선발 보도자료(2026.10.16)로 2차 진행 상황을 추가했습니다.",
    sources: [
      { label: "중소벤처기업부, 모두의 창업 프로젝트 통합 모집공고", url: MSS_MODOO_NOTICE_URL },
      { label: "중소벤처기업부, 2026년도 예비창업패키지 예비창업자 모집 수정 공고", url: MSS_PRE_STARTUP_URL },
      { label: "중소벤처기업부, 모두의 창업 프로젝트 진행 현황", url: MSS_MODOO_PROGRESS_URL },
      { label: "대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집", url: MODOO2_RECRUIT_URL },
      { label: "대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발", url: MODOO2_ROUND1_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00063-modoo-startup-business-plan-form-difference-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00063-modoo-startup-business-plan-form-difference-hero.jpg",
  paragraphs: [
    "2026년 모두의 창업 1기 최초 신청에서 예비창업패키지 한글 사업계획서를 제출 파일로 쓰는 구조는 아니었습니다. 공식 플랫폼에서 도전신청서를 직접 입력했고, 신청서 외 별도 제출서류는 없었습니다.",
    "반면 2026년 예비창업패키지는 공고에 첨부된 사업계획서 양식 1부를 요구하고 다른 양식을 내면 평가 대상에서 제외한다고 안내했습니다. 두 사업이 묻는 고객 문제와 실행 계획은 비슷할 수 있지만 제출 형식은 다릅니다.",
    "예창패 원고가 있다면 고객, 문제, 해결 방식, 검증 근거처럼 확인된 내용을 새 질문에 맞춰 재사용하세요. 실제 제출 전에는 새 모두의 창업 공고의 입력 항목과 첨부 기준이 1기와 같은지 다시 확인해야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>모두의 창업 사업계획서 양식</strong>을 찾고 있다면, 먼저 어떤 단계의 문서를 말하는지 구분해야 합니다. 2026년 1기 최초 신청 절차는 공식 플랫폼에서 <strong>도전신청서</strong>를 직접 입력하는 방식이었습니다. 예비창업패키지 한글 파일 업로드와는 다른 흐름입니다.</p>
  <div class="dh-note"><p><strong>2026년 11월 업데이트</strong><br>이 글은 2026년 1기 공고와 FAQ를 기준으로 썼습니다. 이후 2차 모두의 창업은 2026년 8월 20일부터 9월 17일까지 <a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">모집</a>했고, 10월 15일 <a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">1라운드 진출자 1만 명</a>(일반·기술 8천 명, 로컬 2천 명)을 선발했습니다. 2차 진출자라면 2차 공고와 운영기관 안내를 최종 기준으로 확인하세요.</p></div>
  <p>예비창업패키지 원고를 참고자료로 쓸 수는 있습니다. 다만 그 파일을 그대로 제출하는 것과, 확인된 사업 정보를 새 질문에 맞춰 옮겨 쓰는 것은 다른 일입니다.</p>

  <h2>2026년 모두의 창업 1기는 도전신청서를 직접 입력했습니다</h2>
  <p>중소벤처기업부의 2026년 모두의 창업 프로젝트 통합 모집공고는 모두의 창업 플랫폼 회원가입 후 도전신청서를 작성하고, 본인인증을 거쳐 최종 제출하도록 안내했습니다.</p>
  <p>공고에는 신청서 외 별도 제출서류가 없고, 도전신청서는 홈페이지의 ‘도전하기’에서 직접 입력한다고 적혀 있습니다. 아이디어 이해를 돕는 이미지 5장 이내와 30~60초 내외 숏폼 URL은 선택사항이었습니다.</p>
  <div class="dh-note">
    <p><strong>최초 신청의 필수 문서</strong><br>모두의 창업 플랫폼에서 직접 작성하는 도전신청서</p>
    <p><strong>선택 자료</strong><br>아이디어 설명 이미지와 숏폼 URL</p>
    <p><strong>예창패 한글 파일</strong><br>1기 최초 신청의 제출 파일이 아니라, 기존 사업 내용을 꺼내볼 참고자료</p>
  </div>

  <h2>예비창업패키지는 실제 첨부 양식을 요구했습니다</h2>
  <p>같은 2026년 공고라도 예비창업패키지 절차는 다릅니다. 수정 공고는 사업계획서 1부를 제출서류로 두고, 공고에 첨부된 양식을 사용해야 하며 다른 양식을 내면 평가 대상에서 제외한다고 안내했습니다.</p>
  <p>따라서 “창업지원사업이니 사업계획서 파일 하나를 공통으로 내면 된다”라고 생각하면 제출 방식부터 어긋납니다. 공고마다 온라인 입력, 파일 첨부, 증빙 제출의 조합이 다릅니다.</p>

  <h2>같은 내용을 재사용하되 문서 구조는 새로 맞추세요</h2>
  <p>예비창업패키지 사업계획서를 이미 썼다면 내용을 버릴 필요는 없습니다. 아래처럼 변하지 않는 사실과 공고마다 달라지는 답을 나눠두면 됩니다.</p>
  <ul>
    <li><strong>재사용할 사실:</strong> 고객 인터뷰, 문제 상황, 현재 대안, 제품 원리, 팀 경험</li>
    <li><strong>다시 쓸 답:</strong> 신청 트랙, 아이디어 소개 순서, 멘토링에서 검증할 내용, 해당 공고의 일정</li>
    <li><strong>다시 확인할 숫자:</strong> 선발 규모, 지원 내용, 마감 시각, 제출 가능한 이미지·파일 수</li>
  </ul>
  <p>예창패의 문제인식 문단을 통째로 붙여 넣기보다, 그 안에서 고객과 문제를 보여주는 두세 문장을 골라 도전신청서 질문에 맞게 줄이는 편이 낫습니다. 성장전략이나 자금계획은 실제 입력 항목에서 요구하는 범위를 확인한 뒤 필요한 내용만 가져오세요.</p>

  <h2>최초 신청 뒤에는 단계에 따라 준비 자료가 달라집니다</h2>
  <p>모두의 창업은 아이디어 선정 뒤 멘토링과 단계별 프로그램으로 사업모델을 구체화합니다. 2026년 1기 공고의 일반·기술트랙은 후속 지역별 오디션에서 시제품 제작 결과와 향후 사업계획을 평가한다고 안내했고, 로컬트랙은 사업계획서 고도화 정도와 사업성을 권역별 진출자 선발에 반영한다고 적었습니다.</p>
  <p>따라서 검색 과정에서 ‘모두의 창업 사업계획서’라는 표현이 보이더라도 최초 도전신청서와 선정 이후의 계획 자료를 구분해야 합니다. 세부 제출 형식은 해당 단계의 운영기관 안내가 최종 기준입니다.</p>
  <ol>
    <li><strong>최초 신청:</strong> 공고가 정한 플랫폼에서 도전신청서를 작성합니다.</li>
    <li><strong>선정 이후:</strong> 멘토링과 검증을 거치며 아이디어와 사업계획을 구체화합니다.</li>
    <li><strong>후속 단계:</strong> 해당 단계가 요구하는 발표·사업계획 자료를 새 안내에 맞춰 준비합니다.</li>
  </ol>
  <p>처음부터 완성된 예창패 문서를 줄여 내는 것보다, 현재 단계가 묻는 내용에 정확히 답하고 다음 단계에서 근거를 보태는 방식이 자연스럽습니다.</p>

  <h2>새 모집에서는 제출 화면을 다시 확인하세요</h2>
  <p>이 글의 제출 방식은 종료된 2026년 1기 통합 모집공고를 기준으로 설명했습니다. 2기나 별도 리그는 접수 플랫폼과 제출 항목이 달라질 수 있습니다. 다음 모집이 열리면 공고 원문, 첨부파일, 실제 입력 화면을 함께 확인해야 합니다.</p>
  <p><strong class="dh-emphasis">기존 사업계획서는 재검토할 자료로 참고하고, 실제 제출 문서는 새 공고의 질문과 형식에 맞춰 구성하세요.</strong></p>

  <div class="dh-cta">
    <p>기존 사업계획서에서 확인된 고객·문제·검증 근거를 정리한 뒤, 선택한 공고의 입력 항목에 맞는 초안으로 바꿔보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-business-plan-form-difference&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 신청서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${MSS_MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 모두의 창업 프로젝트 통합 모집공고</a></li>
      <li><a href="${MSS_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년도 예비창업패키지 예비창업자 모집 수정 공고</a></li>
      <li><a href="${MSS_MODOO_PROGRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 모두의 창업 프로젝트 진행 현황</a></li>
      <li><a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집 (2026.11.23 확인)</a></li>
      <li><a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발 (2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
