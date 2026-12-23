import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const POLICY_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156775671&pWise=main&pWiseMain=L5";
const YONHAP_URL = "https://www.yna.co.kr/view/AKR20260827002900030";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post102 = {
  page: 1,
  index: 1,
  slug: "2027-support-program-budget-growth-path",
  sourceUrl: "https://docshunt.ai/blog_detail/2027-support-program-budget-growth-path",
  title: "2027 정부지원사업 개편, 공고 전에 3년 성장 계획부터 봐야 하는 이유",
  description:
    "2027 정부지원사업 개편 방향을 정리했습니다. 2026년 8월에 발표된 4조 원 절감 계획과 신성장 분야 집중 방향을 바탕으로 중소기업과 예비창업자가 모집공고 전에 3년 성장 경로와 지표를 준비하는 방법을 확인하세요.",
  seo: {
    mainKeyword: "2027 정부지원사업",
    supportKeywords: ["2027년 지원사업", "중소기업 지원사업 개편", "신성장 분야 혁신기업", "모두의 창업"],
    searchIntent: "정부의 2027년 창업·중소기업 지원사업 개편 방향을 이해하고 공고 전에 우리 회사의 성장 경로와 준비 지표를 정리하고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.31",
  modifiedDate: "2026.12.23",
  verification: {
    date: "2026.12.23",
    note: "사용자가 제공한 7장 카드뉴스의 문구·순서·시각 자료를 기준으로 본문을 재구성했습니다. 정책 수치와 예비창업 사업 통합 내용은 중소벤처기업부의 2026년 8월 27일 브리핑과 연합뉴스 보도로 대조했습니다. 4조 원·232개 사업·신성장 4개 분야·매년 300개사·최대 5년간 100억 원 이상은 2027년 정부 예산안 기준 발표 계획이며, 최종 예산·세부 자격·모집 일정은 공식 공고를 최종 기준으로 확인해야 합니다. 사진과 AI 생성 이미지는 사용자가 제공한 편집본에 포함된 자산이므로 공개 전 사용 권한을 확인해야 합니다. 2026년 11월 23일 제목과 핵심 검색어를 정치인 이름 대신 정책 검색어로 바꿨습니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다.",
    sources: [
      { label: "중소벤처기업부, 재정운용전략협의회 안건 사전 브리핑", url: POLICY_BRIEFING_URL },
      { label: "연합뉴스, 정부, 中企 지원사업 절반 구조조정…4조원 절감해 신성장 육성", url: YONHAP_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00102-2027-support-program-reform-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00102-2027-support-program-reform-hero.jpg",
  paragraphs: [
    "2027년 지원사업의 큰 방향은 사업 수를 늘리는 것이 아니라 성장 가능성이 있는 기업에 필요한 자원을 묶어 더 오래 지원하는 것입니다.",
    "중소벤처기업부는 2027년 정부 예산안 기준 232개 사업을 효율화해 4조 원의 재정 여력을 마련하고, 성장기업과 신성장 분야에 재투자할 계획을 발표했습니다.",
    "8월 발표는 예비창업 사업을 ‘모두의 창업’이라는 하나의 예산 과목으로 묶는 계획이었고, 12월에 나온 2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다. 다만 세부 공고와 자격은 최종 안내를 확인해야 합니다.",
    "공고를 기다렸다가 사업계획서를 시작하기보다, 우리 회사의 3년 성장 경로와 필요한 자원, 증명할 지표를 먼저 정리해두는 편이 안전합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>2027 정부지원사업 개편 소식을 찾아보셨다면, 이번 발표를 예비창업 지원 확대라는 말만으로 읽으면 부족합니다. 대통령이 언급한 중소기업 지원사업 정비와 중소벤처기업부가 발표한 <a href="${POLICY_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">2027년 정부 예산안 기준 계획</a>을 함께 보면, 큰 방향은 사업 수를 늘리는 것이 아니라 성장 가능성이 있는 기업에 필요한 자원을 묶어 더 오래 지원하는 것입니다. 공고 전에 무엇을 준비해야 하는지 정리했습니다.</p>

  <div class="dh-note"><p><strong>먼저 확인할 점</strong><br>이 글은 2026년 8월 27일에 발표된 2027년 정부 예산안 기준 계획을 정리했습니다. 2027년 예산은 12월 2일 국회에서 의결됐고, 12월에 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>도 나왔습니다. 지원 자격, 모집 일정, 세부 지원금은 추후 공식 공고를 기준으로 확인해야 합니다.</p></div>

  <hr>

  <h2>지원사업, 헝클어진 머리카락 같다</h2>
  <p>지난 3월, 대통령은 말했습니다.</p>
  <p><strong><u>중소기업 지원사업은 헝클어진 머리카락과 같아서 빗어낼 필요가 있다</u></strong></p>
  <p>비슷한 지원이 부처와 사업마다 따로 흩어져 발생하던<br>지원사업 중복, 반복 신청, 중복 수혜, 예산 낭비를<br>정리 / 효율화하겠다는 뜻이었습니다.</p>
  <figure class="dh-image dh-image--portrait">
    <img src="/docshunt-assets/blog-inline/00102-support-budget-president-briefing.jpg" alt="중소기업 지원사업 효율화 방향을 설명하는 대통령의 브리핑 현장 사진">
  </figure>

  <h2>232개 사업을 통폐합하고 4조 원을 확보했습니다</h2>
  <p>그리고 지난 27일, 중기부는 17개 부처 472개 사업을 점검하고 232개 사업을 통폐합·폐지·감액할 것임을 발표했습니다.</p>
  <p>이를 통해 4조 원의 예산을 확보하였고, 정확히는 2027년 정부 예산안 기준으로 88개 사업을 통폐합·폐지하고 144개 사업을 감액해 4조 원을 절감하는 계획입니다.</p>
  <p><strong><u>이 4조를 여러 곳에 나누는 대신,<br>성장으로 이어질 곳에 집중 재투자하는 방향을 내놓았습니다.</u></strong></p>
  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00102-support-budget-press-briefing.jpg" alt="중소기업 지원사업 효율화 방안을 발표하는 정부 브리핑 현장">
  </figure>

  <div class="dh-note"><p><strong>‘4조 원 확보’는 확정 교부금이 아닙니다.</strong><br>중기부 브리핑은 2027년 정부 예산안 편성 과정에서 사업을 효율화해 재정 여력을 만들고, 이를 다른 사업에 재투자할 계획이라고 설명합니다. 4조 원은 8월 27일에 ‘발표된 계획’으로 읽어야 합니다.</p></div>

  <h2>지원사업 수 늘리기 대신,<br>성장기업과 신성장 분야에 집중 재투자</h2>
  <p>사업화, 금융, 수출, 인력, R&amp;D를 사업마다 따로 신청하는 기존 방식이 아닌 필요한 지원을 묶음 패키지로 지원합니다.</p>
  <p>최대 5년, 기업당 100억 원 이상까지 장기 지원하는 방향으로 전환됩니다.</p>
  <p>신안보, 제약바이오, 기후테크, K-소비재<br>특히 이 네 분야에선 매년 혁신기업 300곳을 발굴하겠다고 합니다.</p>
  <p><strong><u>지원사업을 많이 만들어 뿌리기보단,<br>될 회사를 선별해 집중해 키우겠다는 뜻입니다.</u></strong></p>
  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00102-support-budget-growth-package.jpg" alt="성장기업에 사업화와 금융 등 필요한 지원을 묶어 제공하는 개념 이미지">
  </figure>

  <h2>2027년 통합공고에는<br>중기부 예비창업패키지가 없습니다.</h2>
  <p>8월 발표는 도전 K-스타트업, 예비창업패키지 등<br>예비창업 사업을 ‘모두의 창업 지원사업’으로<br>하나의 예산 과목에서 운영한다는 계획이었습니다.</p>
  <p><strong><u>예비창업자를 한 흐름 안에서<br>단계별로 돕겠다는 계획입니다.</u></strong></p>
  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00102-modoo-startup-support-office.jpg" alt="중소벤처기업부 청사 외관 사진">
  </figure>

  <div class="dh-note"><p><strong>예산 과목 통합과 공고 내용 통합은 구분해야 합니다.</strong><br>이번 브리핑만으로 신청 자격, 모집 일정, 지원금, 트랙별 운영 방식이 모두 확정된 것은 아닙니다. ‘모두의 창업’ 관련 세부 내용은 최종 사업계획과 공식 공고를 확인해야 합니다.</p></div>

  <h2>‘당장의 공고’보다 더 멀리,<br>‘향후 3년’을 봐야 합니다.</h2>
  <p>우리 회사가<br>어느 신성장 분야와 맞닿아 있는지,<br><br>3년 뒤에 어디까지 갈 수 있는지,<br><br>그 과정에 자금·판로·인력·R&amp;D 중 무엇이 필요한지.</p>
  <p><strong><u>지원금이 아니라, 성장 경로를 먼저 생각해야 합니다.</u></strong></p>
  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00102-support-budget-growth-roadmap.jpg" alt="회사 목표와 필요한 자원을 장기 성장 경로로 정리하는 개념 이미지">
  </figure>

  <div class="dh-note"><p>여기서부터는 공식 공고의 확정 평가항목을 옮긴 것이 아니라, 위 정책 방향을 사업계획서 준비에 적용한 독스헌트의 해석입니다.</p></div>

  <div data-dh-align="center">
    <h2>앞으로 지원사업의 방향 세 줄 요약</h2>
    <p><strong><u>1. 성장할 회사를 고르고<br>2. 필요한 자원을 묶어<br>3. 더 오래 키운다</u></strong></p>

    <h3>증명을 위해 아래 세 가지를 미리 준비하세요</h3>
    <p><strong>우리 사업의 성장 지표</strong><br>→ 매출, 고객, 재구매, PoC 등 우리 사업에 맞는 숫자 하나</p>
    <p><strong>신성장 분야와의 접점</strong><br>→ 억지로 맞추지 말고, 실제 연결점 확인</p>
    <p><strong>다음 단계의 계획</strong><br>→ 지원 이후 무엇을 만들고 어떤 변화를 증명할지</p>
  </div>

  <h2>공고 전에 한 장으로 정리할 것</h2>
  <p>공고가 나온 뒤 사업을 억지로 신성장 분야에 맞추는 대신, 지금 아래 네 줄을 먼저 적어보세요.</p>
  <ol>
    <li><strong>현재 사업:</strong> 지금 누구의 어떤 문제를 해결하고 있는가</li>
    <li><strong>3년 뒤 변화:</strong> 고객·매출·재구매·PoC 중 무엇을 어디까지 만들 것인가</li>
    <li><strong>필요한 자원:</strong> 자금·판로·인력·R&amp;D 중 어느 병목을 먼저 풀어야 하는가</li>
    <li><strong>증명할 지표:</strong> 지원 이후 달라졌다고 말할 수 있는 숫자는 무엇인가</li>
  </ol>
  <p>이 한 장이 있으면 지원사업을 찾을 때도 ‘얼마를 주는가’만 보지 않고, 우리 성장 경로의 어느 구간을 채우는 사업인지 비교할 수 있습니다.</p>

  <div class="dh-cta">
    <p>공고에 맞춰 급하게 고치는 대신, 우리 사업의 문제·목표·필요한 자원·증명할 지표를 먼저 정리해보세요. 독스헌트에서 사업계획서의 흐름을 바로 시작할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=2027-support-program-budget-growth-path&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${POLICY_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 재정운용전략협의회 안건 사전 브리핑 (2026.08.27)</a></li>
      <li><a href="${YONHAP_URL}" target="_blank" rel="noopener noreferrer">연합뉴스, 정부, 中企 지원사업 절반 구조조정…4조원 절감해 신성장 육성 (2026.08.27)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
