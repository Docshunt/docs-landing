import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const MODOO_STARTUP_URL = "https://www.modoo.or.kr/";
const ROUND2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";

export const post101 = {
  page: 1,
  index: 1,
  slug: "modoo-startup-2-application-writing-guide",
  sourceUrl: "https://docshunt.ai/blog_detail/modoo-startup-2-application-writing-guide",
  title: "모두의 창업 신청 준비 질문과 가상 예문 | 2026년 2차 공고 참고",
  description:
    "[지난 공고 참고] 2026년 2차 공고에 나온 신청 방식을 바탕으로 모두의 창업 신청 준비 질문과 가상 예문을 정리했습니다. 고객 문제, 기존 대안과의 차이, 수익 구조, 실행 계획을 미리 적어 보고 공식 문항과 글자 수는 해당 모집의 접수 화면에서 확인하세요.",
  seo: {
    mainKeyword: "모두의 창업 신청 준비",
    supportKeywords: ["모두의 창업 2차", "모두의 창업 도전신청서", "모두의 창업 신청서 작성법", "가상 작성 예문"],
    searchIntent: "2026년 2차 공고의 신청 방식을 확인하고, 준비 질문과 가상 예문으로 고객 문제와 실행 계획을 미리 정리하고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.27",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.18",
    note: "2026년 2차 모집공고에서 온라인 입력 방식을 확인했습니다. 본문의 질문과 예문은 공고를 참고해 구성한 연습 자료입니다. 공식 문항·순서·글자 수는 해당 모집의 접수 화면을 확인하세요.",
    sources: [
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: ROUND2_NOTICE_URL },
      { label: "모두의 창업 공식 홈페이지", url: MODOO_STARTUP_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00101-modoo-startup-2-application-writing-guide-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00101-modoo-startup-2-application-writing-guide-hero.jpg",
  paragraphs: [
    "2026년 모두의 창업 2차 공고에서 최초 신청은 공식 플랫폼에 도전신청서를 직접 입력하는 방식이었습니다.",
    "신청 전에는 고객 문제, 기존 대안과의 차이, 수익 구조, 검증 순서, 멘토링 질문, 실행 자원을 미리 적어 두어야 합니다.",
    "예문 속 수치와 경험은 작성 연습용입니다. 실제 공식 문항과 글자 수는 해당 모집의 접수 화면에서 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>모두의 창업을 준비한다면 <strong>고객의 문제, 해결 방법, 확인할 근거</strong>부터 한 문장씩 적어 보세요. 2026년 2차 공고를 참고한 준비 질문과 연습 예문입니다.</p>
  <div class="dh-note">
    <p><strong>지난 공고 참고 · 2026년 2차</strong><br>질문 순서와 예문 속 수치·경험은 작성 연습용입니다. 실제 문항과 글자 수는 해당 모집의 접수 화면에서 확인하세요.</p>
    <p><a href="/blog_detail/modoo-startup-3-2027-changes"><u>2027년 모두의 창업 참여자 모집과 공고 전 준비</u></a>에서 최신 확인 내용을 볼 수 있습니다.</p>
  </div>
  <p>2026년 2차 일반·기술트랙과 로컬트랙은 최초 신청 때 공식 플랫폼에 도전신청서를 직접 입력했습니다. 신청 방식의 근거는 <a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer"><u>2026년 2차 통합 모집공고(제2026-511호)</u></a>입니다.</p>

  <h2 id="section-1">먼저 정리할 고객 문제와 실행 계획</h2>
  <p>기발한 아이디어만으로는 설득하기 어렵습니다. 심사에서 통하는 문서는 새로움보다 <strong>문제의 근거와 실행 순서</strong>가 함께 보입니다.</p>
  <p>초안을 열기 전에 다섯 질문에 짧게 답해 보세요. 누가 문제를 겪는지, 왜 지금 풀어야 하는지, 무엇을 바꿀지, 어떻게 시작할지, 무엇을 확인할지입니다.</p>
  <blockquote><strong>아이디어만 적은 경우</strong><br>“청년을 위한 커뮤니티를 만들겠습니다.”</blockquote>
  <blockquote><strong>실행 계획으로 바꾼 경우</strong><br>“취업 준비생이 반복해서 겪는 정보 탐색 문제를 발견했고, 3개월 동안 실제 사용자와 첫 서비스를 검증하겠습니다.”</blockquote>
  <p>지금 확인한 사실과 앞으로 시험할 가설을 나누어 적어 두세요. 근거 없는 숫자나 성과, 경력은 빼는 편이 안전합니다.</p>

  <div class="dh-cta dh-cta--top">
    <p class="dh-cta-lead">아이디어를 정리했다면, 독스헌트에서 초안을 미리 써 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-2-application-writing-guide&amp;utm_content=blog_form_top" target="_blank" rel="noopener noreferrer">지난 2차 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <h2 id="section-2">아이디어를 한 줄로 쓰면?</h2>
  <p>첫 문장에는 서비스 이름보다 고객을 먼저 놓으세요. 누구의 어떤 문제가 어떤 방식으로 달라지는지 한 문장에 담아야 합니다.</p>
  <p><strong>[핵심 고객]이 [특정 상황]에서 겪는 [문제]를 [해결 방식]으로 해결하는 서비스</strong></p>
  <p>예를 들어 “정부지원사업에 도전하는 예비창업자가 복잡한 신청서 작성에서 겪는 시간과 정보 부담을 줄이는 AI 기반 사업계획서 작성 지원 서비스”처럼 씁니다.</p>
  <p>“누구나 편리하게”, “AI를 활용한 새로운 서비스” 같은 표현은 대상과 변화가 빠져 있어 한 줄 소개가 되지 않습니다.</p>

  <h2 id="section-3">어떤 상황에서 문제를 발견했나요?</h2>
  <p>배경 칸은 감동담이 아니라 <strong>문제 발견의 증거</strong>입니다. 내가 겪거나 가까이에서 본 장면이 다른 사람에게도 반복된다는 관찰을 연결하세요.</p>
  <p>순서는 네 단계면 충분합니다. 문제를 처음 본 장면 → 다른 사람에게도 반복된다는 확인 → 기존 대응의 한계 → 해결 아이디어 구상 순으로 씁니다.</p>
  <p>“평소 관심이 많았습니다”, “창업이 하고 싶었습니다”에서 멈추지 말고 현장의 구체적인 장면으로 내려와야 합니다.</p>

  <h2 id="section-4">지금의 대안에서 무엇을 바꿀 수 있나요?</h2>
  <p>경쟁사는 비슷한 회사만이 아닙니다. 수작업, 엑셀, 외주, 검색처럼 고객이 지금 문제를 버티는 방식 자체가 대안입니다.</p>
  <p><strong>고객 문제 → 현재 대안의 한계 → 내 해결 방식 → 차별점</strong> 흐름으로 적으세요. 기능 나열보다 고객 행동이 얼마나 빨라지거나 저렴해지는지 보여주는 편이 설득력 있습니다.</p>
  <p>“경쟁사가 없습니다”, “AI를 써서 뛰어납니다” 같은 문장은 비교 기준이 빠져 약해집니다.</p>

  <h2 id="section-5">누가 무엇에 돈을 낼까요?</h2>
  <p>사용자와 결제자가 다를 수 있으므로 실제 구매 결정권자를 먼저 구분하세요. 판매 단위와 과금 방식(월 구독, 건당 결제, 수수료, 기업 계약 등)을 정하고, 가격 이유를 고객이 아끼는 시간·비용과 연결합니다.</p>
  <p><strong>유료 고객 수 × 구매 빈도 × 객단가 = 매출</strong></p>
  <p>처음부터 광고·구독·B2B·해외 진출을 다 적기보다, 가장 먼저 검증할 <strong>핵심 수익 모델 하나</strong>와 지불 의사 확인 방식을 적으세요.</p>

  <h2 id="section-6">무엇을 어떤 순서로 검증할까요?</h2>
  <p>세 달을 잡았다면 <strong>문제·고객 검증 → 핵심 기능 MVP 제작 → 초기 고객 확보와 개선</strong> 순서로 단계를 나눕니다. 처음부터 완성형을 만들지 말고 핵심 기능부터 시험하세요.</p>
  <p>각 단계는 <strong>할 일 / 결과물 / 확인 지표</strong> 세 칸으로 씁니다. 예를 들어 “예비 고객 20명 인터뷰 → 고객 문제 리스트 정리 → 동일 문제 반복 비율 확인”처럼 연결합니다.</p>
  <p>“앱을 개발하겠습니다”, “SNS 홍보를 진행하겠습니다”처럼 의지만 적지 말고 언제 무엇을 확인하는지 드러내세요.</p>

  <h2 id="section-7">멘토와 어떤 결정을 논의하고 싶나요?</h2>
  <p>멘토링 질문이 넓을수록 조언도 흐려집니다. 현재 진행 단계와 이미 시도한 일(인터뷰·경쟁사 조사·테스트 등)을 먼저 밝힌 뒤, 지금 막힌 판단 한두 개로 좁히세요.</p>
  <p>예를 들어 “초기 고객 문제는 확인했지만 개인 고객과 기관 고객 중 어디부터 공략할지 결정이 필요합니다. 인터뷰 결과를 바탕으로 우선 타깃과 판매 채널을 정하고 싶습니다”처럼 씁니다.</p>
  <p>“창업 전반 조언”, “성공 방법” 같은 넓은 요청은 피하세요.</p>

  <h2 id="section-8">어떤 경험과 자원으로 실행할 수 있나요?</h2>
  <p>심사위원이 확인하려는 질문은 하나입니다. 이 지원자가 문제를 이해하고, 만들고, 팔고, 끝까지 실행할 수 있는가입니다.</p>
  <p><strong>문제 이해 → 제품·서비스 제작 → 고객 접근 → 계속 실행</strong></p>
  <p>이력 나열 대신 <strong>관련 경험·자원 → 실행 역량 → 이번 사업 활용</strong> 순서로 적으세요. 경력이 많지 않아도 직접 겪은 문제, 준비 중인 결과물, 만날 초기 고객, 투입 가능한 시간으로 실행 근거를 보여줄 수 있습니다.</p>
  <p>사업과 무관한 긴 자기소개나 “열정이 많습니다”, 사실과 다른 역량 부풀리기는 넣지 않습니다.</p>

  <h2 id="section-9">준비한 초안 점검하기</h2>
  <ul>
    <li>아이디어가 아니라 <strong>고객의 문제</strong>와 실제 관찰·대화에서 출발했는가</li>
    <li>현재 대안과 비교한 해결 방식, 그리고 핵심 수익 모델 하나가 보이는가</li>
    <li>검증 → 제작 → 판매의 실행 순서와 확인 지표가 적혀 있는가</li>
    <li>멘토에게 물을 구체적인 의사결정 한두 개가 정해졌는가</li>
    <li>내 경험·자원이 실행 근거로 이어지며, 창업 여부와 제출 서류 정보가 일치하는가</li>
  </ul>
  <p>좋은 신청서는 거창한 포부를 적는 문서가 아닙니다. <strong>문제를 이해하고, 현실적으로 검증하며, 다음 행동을 실행할 수 있음을 보여주는 문서</strong>입니다.</p>

  <h2 id="section-10">내 아이디어로 초안 쓰기</h2>

  <div class="dh-cta">
    <p class="dh-cta-lead">쓸 내용을 정했다면, AI로 신청서 초안을 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-2-application-writing-guide&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

</div>`,
} satisfies BlogPost;
