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
  modifiedDate: "2026.12.18",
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
    "이 글의 준비 질문과 가상 예문으로 고객 문제, 해결 방법과 검증 계획을 먼저 정리하세요.",
    "질문 순서와 사례의 수치·경험은 작성 연습용입니다. 공식 문항과 글자 수는 해당 모집의 접수 화면에서 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>모두의 창업을 준비한다면 <strong>고객의 문제, 해결 방법, 확인할 근거</strong>부터 한 문장씩 적어 보세요. 아래는 2026년 2차 공고를 참고해 만든 준비 질문과 가상 예문입니다.</p>
  <div class="dh-note"><p><strong>지난 공고 참고 · 2026년 2차</strong><br>질문 순서와 예문 속 수치·경험은 작성 연습용입니다. 실제 문항과 글자 수는 해당 모집의 접수 화면에서 확인하세요. <a href="/blog_detail/modoo-startup-3-2027-changes"><u>2027년 모두의 창업 참여자 모집과 공고 전 준비</u></a>에서 최신 확인 내용을 보세요.</p></div>

  <p>2026년 2차 일반·기술트랙과 로컬트랙은 최초 신청 때 공식 플랫폼에서 도전신청서를 직접 입력했습니다. 신청 방식의 근거는 <a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer"><u>2026년 2차 통합 모집공고(제2026-511호)</u></a>입니다.</p>

  <hr>

  <h2 id="section-1">먼저 정리할 고객 문제와 실행 계획</h2>

  <h3 id="section-1-sub-1">기발한 아이디어만으로는 심사위원을 설득하기 어렵습니다.</h3>

  <p>창의적인 아이디어는 출발점입니다. 하지만 심사에서 설득력을 얻으려면 한 줄의 새로움보다 <strong>문제에 대한 근거와 실행 방법</strong>이 함께 보여야 합니다.</p>

  <h3 id="section-1-sub-2">준비할 때 답해 볼 다섯 가지</h3>

  <ul>
      <li><strong>누가</strong> 문제를 겪는가</li>
      <li><strong>왜 지금</strong> 해결해야 하는가</li>
      <li>무엇을 바꿀 것인가</li>
      <li>어떻게 시작할 것인가</li>
      <li>무엇을 확인할 것인가</li>
  </ul>

  <h3 id="section-1-sub-3">아이디어와 계획서는 다릅니다.</h3>

  <blockquote><strong>가상 아이디어</strong><br>“청년을 위한 커뮤니티를 만들겠습니다.”</blockquote>

  <blockquote><strong>가상 실행 계획</strong><br>“취업 준비생이 반복해서 겪는 정보 탐색 문제를 발견했고, 3개월 동안 실제 사용자와 함께 첫 서비스를 검증하겠습니다.”</blockquote>

  <p>지금 확인한 사실과 앞으로 시험할 가설을 나누세요. 고객 반응을 확인하고 최소 기능 제품을 만들어 볼 <strong>계획</strong>부터 적어 두면 새 공고의 질문에 맞춰 활용할 수 있습니다.</p>

  <div class="dh-callout"><p><span class="dh-callout-icon" aria-hidden="true">✅</span><span class="dh-callout-content">이 문서를 읽으며 내 아이디어의 사실과 경험을 먼저 적어보세요. 좋은 문장은 그다음입니다. 근거가 없는 숫자, 성과, 경력은 넣지 않습니다.</span></p></div>

  <div class="dh-cta dh-cta--top">
    <p class="dh-cta-lead">아이디어를 정리했다면, 독스헌트에서 초안을 미리 써 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-2-application-writing-guide&amp;utm_content=blog_form_top" target="_blank" rel="noopener noreferrer">지난 2차 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <hr>

  <h2 id="section-2">아이디어를 한 줄로 쓰면?</h2>

  <h3 id="section-2-sub-1">정리할 핵심</h3>

  <p>첫 문장에는 서비스 이름보다 고객을 먼저 적어 보세요. 읽는 사람이 <strong>누구의 어떤 문제가 어떤 방식으로 달라지는지</strong> 한눈에 알 수 있도록, 사업의 방향을 한 문장으로 보여주세요.</p>

  <h3 id="section-2-sub-2">이렇게 쓰세요</h3>

  <p><strong>[핵심 고객]이 [특정 상황]에서 겪는 [문제]를 [해결 방식]으로 해결하는 서비스</strong></p>

  <ul>
      <li>고객: 가장 먼저 사용할 사람은 누구인가?</li>
      <li>문제: 그 사람이 실제로 불편하거나 손해 보는 것은 무엇인가?</li>
      <li>해결 방식: 내 아이디어는 무엇을 바꿔주는가?</li>
  </ul>

  <h3 id="section-2-sub-3">가상 예문</h3>

  <p>“정부지원사업에 도전하는 예비창업자가 복잡한 신청서 작성 과정에서 겪는 시간과 정보의 부담을 줄이는 AI 기반 사업계획서 작성 지원 서비스”</p>

  <h3 id="section-2-sub-4">피해야 할 표현</h3>

  <ul>
      <li>“기존 서비스보다 더 편리합니다.”</li>
      <li>“누구나 편리하게 사용할 수 있습니다.”</li>
      <li>“AI를 활용한 새로운 서비스입니다.”</li>
  </ul>

  <p>→ 누구를 위한 것인지, 무엇이 달라지는지가 빠져 있으면 한 줄 소개가 아닙니다.</p>

  <hr>

  <h2 id="section-3">어떤 상황에서 문제를 발견했나요?</h2>

  <h3 id="section-3-sub-1">정리할 핵심</h3>

  <p>배경은 감동보다 <strong>문제 발견의 증거</strong>입니다. “왜 이 문제를 내가 발견했는가”를 설명하되, 내가 겪은 한 장면이 다른 사람에게도 반복되는 문제라는 점까지 보여줘야 합니다. 그래야 관심이 아니라 <strong>근거</strong>가 됩니다.</p>

  <h3 id="section-3-sub-2">이렇게 쓰세요</h3>

  <ol>
      <li><strong>문제를 처음 본 장면</strong><br>내가 직접 겪었거나 가까이에서 목격한 구체적인 상황</li>
      <li><strong>문제가 반복된다는 확인</strong><br>나만의 불편이 아니라 다른 사람에게도 반복되는 문제였다는 관찰</li>
      <li><strong>기존 방식의 한계</strong><br>사람들이 지금 어떻게 해결하고 있으며, 왜 충분하지 않은지</li>
      <li><strong>아이디어로 이어진 이유</strong><br>그래서 어떤 해결 방법을 만들고자 했는지</li>
  </ol>

  <h3 id="section-3-sub-3">가상 예문 · 작성 흐름</h3>

  <p>“처음에는 ○○한 상황에서 문제를 경험했습니다. 이후 ○○한 사람들과 대화하며 이 문제가 반복된다는 점을 확인했습니다. 기존에는 ○○한 방식으로 대응했지만, ○○한 한계가 있었습니다. 그래서 ○○을 해결하기 위한 아이디어를 구상했습니다.”</p>

  <h3 id="section-3-sub-4">피해야 할 표현</h3>

  <ul>
      <li>“평소 관심이 많았습니다.”</li>
      <li>“창업이 하고 싶었습니다.”</li>
      <li>“시장성이 있을 것 같았습니다.”</li>
  </ul>

  <p>→ 관심의 출발점은 좋지만, 반드시 <strong>현장의 문제 장면</strong>으로 이어져야 합니다.</p>

  <hr>

  <h2 id="section-4">지금의 대안에서 무엇을 바꿀 수 있나요?</h2>

  <h3 id="section-4-sub-1">정리할 핵심</h3>

  <p>현재 고객이 쓰는 방법에서 시작하세요. <strong>고객의 문제 → 기존 대안의 한계 → 나의 해결 방식 → 차별점</strong>이 자연스럽게 이어져야 합니다.</p>

  <h3 id="section-4-sub-2">이렇게 쓰세요</h3>

  <ol>
      <li><strong>누가 어떤 문제를 겪는가</strong><br>고객이 언제, 왜 불편한지 구체적으로 설명합니다.</li>
      <li><strong>현재는 어떻게 해결하는가</strong><br>경쟁 서비스뿐 아니라 수작업, 엑셀, 외주, 검색 등 고객이 실제로 쓰는 대안을 적습니다.</li>
      <li><strong>기존 방식의 한계는 무엇인가</strong><br>비용, 시간, 정확도, 접근성, 반복 업무 등에서 어떤 불편이 남는지 설명합니다.</li>
      <li><strong>내 아이디어는 어떻게 해결하는가</strong><br>핵심 기능을 나열하지 말고, 고객의 행동이 어떻게 달라지는지 설명합니다.</li>
      <li><strong>그래서 무엇이 차별적인가</strong><br>기존 대안과 비교했을 때 더 빠른지, 더 정확한지, 더 저렴한지, 더 쉽게 쓸 수 있는지를 구체화합니다.</li>
  </ol>

  <h3 id="section-4-sub-3">가상 예문 · 문단 구조</h3>

  <p>“현재 ○○ 고객은 ○○한 상황에서 ○○ 문제를 겪고 있습니다. 기존에는 ○○ 방식으로 해결하지만, ○○한 한계가 남아 있습니다. 본 아이디어는 ○○ 기능을 통해 이 과정을 ○○하게 바꿉니다. 그 결과 고객은 ○○한 효과를 얻을 수 있습니다.”</p>

  <h3 id="section-4-sub-4">피해야 할 표현</h3>

  <ul>
      <li>“경쟁사가 없습니다.”</li>
      <li>“AI를 사용해서 더 뛰어납니다.”</li>
      <li>“기능이 많아서 차별화됩니다.”</li>
  </ul>

  <p>→ 비교 대상은 반드시 있습니다. 경쟁사는 비슷한 회사만이 아니라 고객의 <strong>현재 방식 자체</strong>일 수 있습니다.</p>

  <hr>

  <h2 id="section-5">누가 무엇에 돈을 낼까요?</h2>

  <h3 id="section-5-sub-1">정리할 핵심</h3>

  <p><strong>누가 무엇에 얼마를 왜 지불하는가</strong>부터 예상해 보세요.</p>

  <h3 id="section-5-sub-2">이렇게 쓰세요</h3>

  <ol>
      <li><strong>돈을 내는 고객은 누구인가</strong><br>사용자와 결제자가 다를 수 있습니다. 실제 구매 결정권자를 구분합니다.</li>
      <li><strong>무엇을 판매하는가</strong><br>제품, 구독, 이용권, 수수료, 교육, 컨설팅, 기업용 서비스 등 구체적인 판매 단위를 정합니다.</li>
      <li><strong>어떻게 과금하는가</strong><br>월 구독인지, 건당 결제인지, 거래 수수료인지, 기업 계약인지 설명합니다.</li>
      <li><strong>가격은 왜 합리적인가</strong><br>고객이 절약하는 시간·비용 또는 얻는 성과와 연결해 가격의 이유를 설명합니다.</li>
      <li><strong>초기 검증은 어떻게 할 것인가</strong><br>정식 매출 이전에 어떤 고객에게, 어떤 방식으로 지불 의사를 확인할지 적습니다.</li>
  </ol>

  <h3 id="section-5-sub-3">매출 구조 공식</h3>

  <p><strong>유료 고객 수 × 구매 빈도 × 객단가 = 매출</strong></p>

  <p>처음부터 큰 매출 목표를 제시하기보다, 이 세 가지 가정이 어떻게 검증될지를 보여주는 편이 설득력 있습니다.</p>

  <h3 id="section-5-sub-4">피해야 할 표현</h3>

  <ul>
      <li>“광고와 구독 등 다양한 방식으로 수익을 낼 예정입니다.”</li>
      <li>“시장 규모가 크기 때문에 매출이 클 것입니다.”</li>
      <li>“향후 B2B, B2C, 해외 진출을 모두 추진합니다.”</li>
  </ul>

  <p>→ 초기에는 가장 먼저 검증할 <strong>한 가지 핵심 수익 모델</strong>을 명확히 적는 것이 좋습니다.</p>

  <hr>

  <h2 id="section-6">무엇을 어떤 순서로 검증할까요?</h2>

  <h3 id="section-6-sub-1">정리할 핵심</h3>

  <p>아이디어를 시험할 순서를 써 보세요. 예를 들어 세 달을 잡았다면 <strong>검증 → 제작 → 판매</strong> 가운데 단계마다 확인할 결과를 정해 보세요. 불명확한 큰 목표보다 다음 행동이 보이는 계획이 좋습니다.</p>

  <h3 id="section-6-sub-2">이렇게 쓰세요</h3>

  <h3 id="section-6-sub-3">1단계. 문제와 고객 검증</h3>

  <ul>
      <li>누구를 만나고, 어떤 질문을 할 것인가</li>
      <li>고객이 실제로 이 문제를 겪는지 어떻게 확인할 것인가</li>
      <li>인터뷰, 설문, 사전 신청, 테스트 등의 방법</li>
  </ul>

  <h3 id="section-6-sub-4">2단계. 최소 기능 제품(MVP) 제작</h3>

  <ul>
      <li>처음부터 완성형 서비스를 만들지 않습니다.</li>
      <li>고객 문제를 검증하는 데 필요한 핵심 기능부터 만듭니다.</li>
      <li>직접 개발, 외주, 협업 등 실행 방법을 구체화합니다.</li>
  </ul>

  <h3 id="section-6-sub-5">3단계. 초기 고객 확보와 개선</h3>

  <ul>
      <li>어디서 첫 고객을 만날 것인가</li>
      <li>테스트 고객의 반응을 무엇으로 확인할 것인가</li>
      <li>피드백을 제품과 수익 모델에 어떻게 반영할 것인가</li>
  </ul>

  <h3 id="section-6-sub-6">좋은 계획의 기준</h3>

  <p>각 단계를 아래 세 가지로 정리해 보세요.</p>

  <p><strong>할 일 / 결과물 / 확인 지표</strong></p>

  <p>가상 예시: “예비 고객 20명을 인터뷰한다 → 고객 문제 리스트를 정리한다 → 동일한 문제가 반복되는 비율을 확인한다.”</p>

  <h3 id="section-6-sub-7">피해야 할 표현</h3>

  <ul>
      <li>“앱을 개발하겠습니다.”</li>
      <li>“SNS 홍보를 진행하겠습니다.”</li>
      <li>“투자를 유치해 사업을 확장하겠습니다.”</li>
  </ul>

  <p>→ 실행 계획은 의지가 아니라, <strong>언제 무엇을 해서 어떤 결과를 확인할지</strong>로 써야 합니다.</p>

  <hr>

  <h2 id="section-7">멘토와 어떤 결정을 논의하고 싶나요?</h2>

  <h3 id="section-7-sub-1">정리할 핵심</h3>

  <p>멘토링은 “무엇이든 알려주세요”라고 묻는 시간이 아닙니다. 무엇을 물어볼지 정하지 않고 만나면 좋은 조언을 들어도 다음 행동으로 이어지기 어렵습니다. 현재 막힌 지점에서 <strong>어떤 의사결정을 도와줄 멘토가 필요한지</strong>를 보여주세요.</p>

  <h3 id="section-7-sub-2">이렇게 쓰세요</h3>

  <ol>
      <li><strong>현재 어디까지 진행했는가</strong><br>아이디어 단계인지, 고객 인터뷰를 했는지, 시제품이 있는지 등 현재 상태를 설명합니다.</li>
      <li><strong>무엇을 이미 시도했는가</strong><br>직접 찾아본 경쟁사, 인터뷰, 테스트, 가격 검토 등 지금까지의 행동을 적습니다.</li>
      <li><strong>지금 막힌 핵심 질문은 무엇인가</strong><br>고객 정의, 가격, 판매 채널, 제품 범위, 협업 방식처럼 실제 판단이 필요한 지점을 적습니다.</li>
      <li><strong>멘토링 후 얻고 싶은 결과는 무엇인가</strong><br>조언 자체가 아니라, 검증 방향·우선순위·실행 계획처럼 구체적인 결과물을 제시합니다.</li>
  </ol>

  <h3 id="section-7-sub-3">가상 예문</h3>

  <p>“초기 고객의 문제는 확인했지만, 개인 고객부터 공략할지 기관 고객부터 공략할지 판단이 필요한 상황입니다. 고객 인터뷰 결과를 바탕으로 우선 타깃과 초기 판매 채널을 정하는 데 도움을 받고 싶습니다.”</p>

  <h3 id="section-7-sub-4">피해야 할 표현</h3>

  <ul>
      <li>“창업 전반에 대한 조언을 받고 싶습니다.”</li>
      <li>“사업을 성공시키는 방법을 알고 싶습니다.”</li>
      <li>“투자 유치와 마케팅을 도와주시면 좋겠습니다.”</li>
  </ul>

  <p>→ 멘토에게 바라는 도움은 넓을수록 약해집니다. 지금의 고민을 <strong>결정해야 할 질문 한두 개</strong>로 좁히는 것이 좋습니다.</p>

  <hr>

  <h2 id="section-8">어떤 경험과 자원으로 실행할 수 있나요?</h2>

  <h3 id="section-8-sub-1">정리할 핵심</h3>

  <p>내 경험이 고객 검증이나 제품 제작에 어떻게 쓰일지 생각해 보세요.</p>

  <blockquote><strong>“이 지원자는 이 문제를 잘 이해하고, 제품을 만들고, 고객에게 판매하며, 사업을 끝까지 실행할 사람인가?”</strong></blockquote>

  <p>따라서 이력이나 강점을 나열하기보다, 내 경험과 자원이 이번 사업의 실행으로 어떻게 이어지는지 보여줘야 합니다.</p>

  <h3 id="section-8-sub-2">이렇게 쓰세요</h3>

  <p>아래 네 가지 중 본인에게 해당하는 근거를 골라 연결합니다.</p>

  <ol>
      <li><strong>문제를 잘 이해하는가</strong><br>고객이 겪는 문제를 직접 경험했거나, 관련 분야에서 일하며 반복적으로 관찰한 경험</li>
      <li><strong>제품이나 서비스를 만들 수 있는가</strong><br>기획, 개발, 디자인, 운영, 프로젝트 수행 등 아이디어를 실제 결과물로 만든 경험</li>
      <li><strong>고객에게 도달할 수 있는가</strong><br>고객 인터뷰 경험, 관련 커뮤니티, 협력기관, 영업·마케팅 경험, 초기 고객을 만날 수 있는 경로</li>
      <li><strong>계속 실행할 수 있는가</strong><br>팀 구성, 역할 분담, 보유 기술, 협업 경험, 현재 투입 가능한 시간과 자원</li>
  </ol>

  <h3 id="section-8-sub-3">작성 구조</h3>

  <p><strong>관련 경험 또는 자원 → 그로 인해 갖춘 실행 역량 → 이번 사업에서의 활용 방식</strong></p>

  <p>가상 예시:</p>

  <p>“○○ 분야에서 ○년간 일하며 ○○ 고객의 문제를 직접 확인했습니다. 이후 ○○ 프로젝트에서 기획과 운영을 맡아 고객 요구를 서비스로 구체화한 경험이 있습니다. 현재 보유한 ○○ 역량과 ○○ 네트워크를 바탕으로, 초기 고객 검증과 MVP 제작을 직접 추진할 수 있습니다.”</p>

  <h3 id="section-8-sub-4">관련 경험이나 이력이 많지 않다면</h3>

  <p>경력이 부족하다는 사실을 감추기보다, 지금 갖춘 실행 가능성을 네 가지로 보여주세요.</p>

  <p><strong>문제 이해 → 제품·서비스 제작 → 고객 접근 → 계속 실행</strong></p>

  <p>직접 경험한 문제, 현재 준비 중인 결과물, 만날 수 있는 초기 고객, 함께할 사람·투입 가능한 시간처럼 곧바로 실행할 수 있다는 근거를 연결하면 됩니다.</p>

  <h3 id="section-8-sub-5">강조할 수 있는 근거</h3>

  <ul>
      <li>고객 문제를 직접 겪거나 가까이에서 본 경험</li>
      <li>관련 업계·직무·프로젝트 경험</li>
      <li>제품·서비스를 기획하거나 제작한 경험</li>
      <li>고객 인터뷰, 테스트, 공모전, 교육 등 이미 시작한 준비 과정</li>
      <li>팀원 또는 협력자와의 역할 분담</li>
      <li>초기 고객·파트너·판매 채널에 접근할 수 있는 네트워크</li>
  </ul>

  <h3 id="section-8-sub-6">피해야 할 표현</h3>

  <ul>
      <li>자격증·수상·경력만 길게 나열하는 방식</li>
      <li>“열정이 많고 책임감이 있습니다.”</li>
      <li>사업과 연결되지 않는 긴 자기소개</li>
      <li>사실과 다른 개발 역량·고객 네트워크·성과를 부풀리는 표현</li>
  </ul>

  <p>→ 경력이 많지 않아도 괜찮습니다. 중요한 것은 <strong>“그래서 나는 이 아이디어를 지금 실행할 수 있다”</strong>는 근거를 보여주는 것입니다.</p>

  <hr>

  <h2 id="section-9">준비한 초안 점검하기</h2>

  <ul>
      <li>아이디어가 아니라 <strong>고객의 문제</strong>에서 출발했는가</li>
      <li>문제를 뒷받침하는 실제 경험·관찰·대화가 있는가</li>
      <li>기존 대안과 비교한 해결 방식이 구체적인가</li>
      <li>누가 무엇에 왜 돈을 낼지 설명할 수 있는가</li>
      <li>검증 → 제작 → 판매의 실행 순서가 보이는가</li>
      <li>멘토에게 요청할 구체적인 의사결정이 있는가</li>
      <li>창업 여부와 제출 서류의 정보가 일치하는가</li>
      <li>내 경험과 자원이 이 사업의 실행 근거로 연결되는가</li>
  </ul>

  <div class="dh-callout"><p><span class="dh-callout-icon" aria-hidden="true">🚀</span><span class="dh-callout-content">좋은 신청서는 거창한 계획을 적는 문서가 아닙니다.<br><strong>문제를 잘 이해하고, 현실적으로 검증하며, 다음 행동을 실행할 수 있다는 점을 보여주는 문서</strong>입니다.</span></p></div>

  <hr>

  <h2 id="section-10">내 아이디어로 초안 쓰기</h2>

  <div class="dh-cta">
    <p class="dh-cta-lead">쓸 내용을 정했다면, AI로 신청서 초안을 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-2-application-writing-guide&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

</div>`,
} satisfies BlogPost;
