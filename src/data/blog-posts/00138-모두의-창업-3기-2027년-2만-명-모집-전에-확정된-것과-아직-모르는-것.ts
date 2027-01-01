import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const STRATEGY_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=86&bcIdx=1073214";
const BUDGET_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148977261";
const ROUND2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";

const MENTOR_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do?schM=view&pbancSn=180030";
const MODOO_NOTICES_URL = "https://www.modoo.or.kr/notice/list";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post138 = {
  page: 1,
  index: 1,
  slug: "modoo-startup-3-2027-changes",
  sourceUrl: "https://docshunt.ai/blog_detail/modoo-startup-3-2027-changes",
  title: "2027년 모두의 창업(3기) 참여자 모집 일정",
  titleLines: ["2027년 모두의 창업(3기)", "참여자 모집 일정"],
  titleLineBreaks: "always",
  description:
    "2027년 모두의 창업 참여자 모집공고는 2027년 2월 또는 3월에 나올 예정입니다. 1월 14일 16시 마감인 멘토기관 공고를 구분하고, 2026년 도전신청서 사례와 공고 전 준비할 세 문장을 확인하세요.",
  seo: {
    mainKeyword: "2027년 모두의 창업",
    supportKeywords: ["모두의 창업 3기", "모두의 창업 참여자 모집", "모두의 창업 도전신청서", "모두의 창업 멘토기관"],
    searchIntent: "2027년 모두의 창업 참여자 모집 일정과 자격이 나왔는지 확인하고 공고 전에 신청을 준비하고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.12",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "중소벤처기업부의 공개 공고와 정책 발표를 기준으로 확인했습니다. 2027년 참여자 모집공고의 예정 월은 2027년 창업지원사업 통합공고(제2026-693호)에서 2026년 12월 29일 확인했습니다. 2027년 참여자 요건은 새 모집공고를 확인하세요.",
    sources: [
      { label: "중소벤처기업부, 2027년 멘토기관 모집 수정공고(제2026-696호)", url: MENTOR_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: ROUND2_NOTICE_URL },
      { label: "대한민국 정책브리핑, 2027년 중기부 예산 확정", url: BUDGET_URL },
      { label: "중소벤처기업부, 국가창업시대Plus 추진전략", url: STRATEGY_URL },
      { label: "모두의 창업 공식 공지", url: MODOO_NOTICES_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00138-modoo-startup-3-2027-changes-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00138-modoo-startup-3-2027-changes-hero.jpg",
  paragraphs: [
    "2027년 모두의 창업 참여자 모집공고는 2027년 2월 또는 3월에 나올 예정입니다. 1월 14일 16시 마감인 제2026-696호 공고는 보육 프로그램을 운영할 멘토기관 모집입니다.",
    "2027년 예산 발표에는 4,411억 원, 연 2회·총 2만 명 규모가 담겼습니다. 추진전략에는 라운드별 창업활동자금 500만 원과 사업화 자금 3천만 원 확대 계획이 나왔습니다.",
    "2026년 2차 참여자는 공식 플랫폼에 도전신청서를 직접 입력했고, 선정 후 단계와 트랙에 따라 사업계획서 등 별도 자료를 냈습니다.",
    "새 공고가 나오기 전에는 고객의 문제, 해결 방법, 검증 계획을 세 문장으로 미리 정리해 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 따르면 <strong>2027년 모두의 창업 참여자 모집공고는 2027년 2월 또는 3월에 나올 예정입니다.</strong></p>
  <p>실제 접수 일정과 지원 자격, 제출 양식은 새 공고가 열려야 확정됩니다. 2027년 1월 14일 16시 마감 일정은 참여자가 아니라 <strong>멘토기관</strong> 모집입니다.</p>

  <h2>지금 본 공고가 내게 해당하는지 확인하세요</h2>
  <ul>
    <li><strong>새로 도전하려는 예비·기창업자</strong>는 공고 제목에서 ‘참여자’ 또는 ‘도전자’ 모집을 확인하세요. ‘3기’는 공식 이름이 아니라 검색할 때 많이 쓰는 말입니다. 공식 공지는 ‘모두의 창업 프로젝트’로 찾으면 됩니다.</li>
    <li><strong>2026년 모집에서 이미 선정된 사람</strong>은 해당 라운드 운영기관 안내를 따르세요. 사업계획서, 활동 보고서, 협약·사업비 서류는 선발 이후 단계에서 안내됩니다.</li>
    <li><strong>개인 멘토로 활동하려는 사람</strong>은 운영기관의 별도 멘토 모집·위촉 공고에서 자격과 신청 방법을 확인하세요.</li>
    <li><strong>보육 프로그램을 운영할 기관</strong>을 뽑는 <a href="${MENTOR_NOTICE_URL}" target="_blank" rel="noopener noreferrer"><u>제2026-696호 멘토기관 모집 수정공고</u></a>는 공공기관·대학·연구기관·민간기관 등 <strong>118개 내외 기관</strong>을 모집하며, <strong>2027년 1월 14일 16시</strong>에 마감합니다.</li>
  </ul>

  <div class="dh-cta dh-cta--top">
    <p class="dh-cta-lead">2027년 문항은 달라질 수 있지만, 독스헌트에서 미리 써 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-3-2027-changes&amp;utm_content=blog_form_top" target="_blank" rel="noopener noreferrer">마감된 2026년 2차 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <h2>예산과 정책 발표에서 확인할 수 있는 범위</h2>
  <p><a href="${BUDGET_URL}" target="_blank" rel="noopener noreferrer"><u>2027년 중기부 예산 확정 발표</u></a>에는 모두의 창업 예산 <strong>4,411억 원</strong>과 <strong>연 2회·총 2만 명</strong> 규모가 담겼습니다.</p>
  <p>12월 10일 공개한 <a href="${STRATEGY_URL}" target="_blank" rel="noopener noreferrer"><u>국가창업시대Plus 추진전략</u></a>에는 라운드별 창업활동자금 500만 원과 사업화 자금 3천만 원 확대 계획이 들어 있습니다.</p>
  <p>트랙별 대상과 지급 시점, 세부 조건은 참여자 모집공고가 나와야 알 수 있습니다.</p>

  <h2>2026년 참여자 공고를 참고할 때 볼 두 단계</h2>
  <p><a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer"><u>2026년 2차 통합 모집공고(제2026-511호)</u></a>의 <strong>최초 신청</strong>은 2026년 8월 20일부터 9월 17일 16시까지였습니다.</p>
  <p>당시에는 공식 플랫폼에서 본인 인증을 거쳐 도전신청서를 직접 입력했고, 별도 필수 제출서류는 없었습니다.</p>
  <p><strong>선정 이후</strong>에는 단계와 트랙에 따라 필요한 자료가 달랐습니다. 일반·기술트랙 1라운드 진출자는 2라운드 지역 예선에서 사업계획서와 창업활동·멘토링 보고서를 평가받았습니다.</p>
  <p>예창패 한글 파일을 어디까지 쓸 수 있는지는 <a href="/blog_detail/modoo-startup-business-plan-form-difference"><u>2026년 양식 비교</u></a>에서 확인하세요.</p>
  <p>고객 문제와 실행 계획을 미리 적어 보려면 <a href="/blog_detail/modoo-startup-2-application-writing-guide"><u>2026년 2차 공고를 참고한 준비 질문과 예문</u></a>을 함께 보세요.</p>

  <h2>문제·해결·검증 세 문장</h2>
  <p>공고 전에는 아래 골목 빵집 예약 픽업 예시처럼 세 문장부터 잡아 두면 입력이 빨라집니다.</p>
  <div class="dh-note">
    <p><strong>예시 · 골목 빵집의 예약 픽업</strong></p>
    <ol>
      <li><strong>문제.</strong> 퇴근길에 빵을 사려는 손님은 매장에 도착하고 나서야 원하는 빵이 품절된 것을 알게 됩니다.</li>
      <li><strong>해결.</strong> 빵집 주인이 남은 수량만 올리면 손님이 퇴근 전에 빵을 예약하고 정해진 시간에 찾아갈 수 있게 하겠습니다.</li>
      <li><strong>검증.</strong> 빵집 두 곳에서 일주일간 예약을 받아 방문 전 품절 문의가 줄었는지와 예약 중 실제 수령 비율을 확인하겠습니다.</li>
    </ol>
  </div>
  <h3>내 문장 점검하기</h3>
  <ul>
    <li>문제 문장에 누가, 언제 불편을 겪는지 적었나요?</li>
    <li>해결 문장에 기존 방법에서 달라지는 행동 한 가지가 보이나요?</li>
    <li>검증 문장에 시험할 대상, 기간, 확인할 지표가 있나요?</li>
    <li>이미 확인한 결과와 앞으로 검증할 계획을 구분했나요?</li>
  </ul>
  <p>참여자 모집이 열리면 <a href="${MODOO_NOTICES_URL}" target="_blank" rel="noopener noreferrer"><u>모두의 창업 공식 공지</u></a>에서 접수 기간과 자격, 제외 대상, 트랙, 입력 항목을 확인한 뒤 세 문장을 맞춰 쓰세요.</p>

  <div class="dh-cta">
    <p class="dh-cta-lead">다음 모집이 열리기 전에, 신청서 초안부터 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-3-2027-changes&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>
</div>`,
} satisfies BlogPost;
