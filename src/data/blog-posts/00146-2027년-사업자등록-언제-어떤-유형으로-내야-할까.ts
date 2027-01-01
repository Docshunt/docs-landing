import { SITE_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";
const STRATEGY_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=86&bcIdx=1073214";
const BUDGET_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148977261";
const MODOO2_ROUND1_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156785521";
const VAT_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95";
const VAT_DECREE_ARTICLE109_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9/%EC%A0%9C109%EC%A1%B0";
const CORPORATE_TAX_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B2%95%EC%9D%B8%EC%84%B8%EB%B2%95";
const HOMETAX_URL = "https://www.hometax.go.kr";
const KSTARTUP_ONGOING_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";

const MATCH_CTA_URL = `${SITE_URL}/match?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=business-registration-2027-timing-and-type-guide&amp;utm_content=blog_cta`;

export const post146 = {
  page: 1,
  index: 1,
  slug: "business-registration-2027-timing-and-type-guide",
  sourceUrl: "https://docshunt.ai/blog_detail/business-registration-2027-timing-and-type-guide",
  title: "예비창업자 사업자등록 어떻게 하지?",
  titleLines: ["예비창업자 사업자등록", "어떻게 하지?"],
  titleLineBreaks: "always",
  description:
    "예비창업자 사업자등록을 언제, 어떤 유형으로 낼지 고민된다면 2027년 1월 등록 기준과 개인·법인, 간이·일반과세자 선택법을 1분 만에 확인하세요.",
  seo: {
    mainKeyword: "예비창업자 사업자등록",
    supportKeywords: ["2027년 사업자등록", "사업자등록 시기", "개인사업자 법인사업자 차이", "간이과세자 일반과세자 선택"],
    searchIntent:
      "예비창업자가 2027년 지원사업과 세법 기준으로 사업자등록을 언제, 어떤 유형(개인·법인·간이·일반)으로 내야 하는지 한눈에 결정하고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.30",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.30",
    note: "2027년 창업지원사업 통합공고(제2026-693호), 국가창업시대Plus 추진전략(2026.12.10), 2027년 중기부 예산 확정 발표, 2026년 모두의 창업 2차 1라운드 진출자 선발 보도자료, 부가가치세법 및 시행령 제109조(간이과세 기준 1억 400만 원, 납부의무 면제 4,800만 원, 신규 간이과세자 영수증 발급 기간), 법인세법(과세표준 2억 원 이하 10%)을 2026년 12월 30일 기준으로 확인했습니다. 2027년 개별 사업의 세부 신청 자격과 세법 적용은 최종 모집공고와 홈택스·세무사 안내를 확인하세요.",
    sources: [
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      { label: "중소벤처기업부, 국가창업시대Plus 추진전략", url: STRATEGY_URL },
      { label: "대한민국 정책브리핑, 2027년 중기부 예산 확정", url: BUDGET_URL },
      { label: "대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발", url: MODOO2_ROUND1_URL },
      { label: "국가법령정보센터, 부가가치세법", url: VAT_ACT_URL },
      { label: "국가법령정보센터, 부가가치세법 시행령 제109조", url: VAT_DECREE_ARTICLE109_URL },
      { label: "국가법령정보센터, 법인세법", url: CORPORATE_TAX_ACT_URL },
      { label: "국세청 홈택스", url: HOMETAX_URL },
      { label: "K-Startup, 창업지원사업 공고", url: KSTARTUP_ONGOING_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00146-business-registration-2027-timing-and-type-guide-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00146-business-registration-2027-timing-and-type-guide-hero.jpg",
  paragraphs: [
    "사업자등록을 앞둔 예비창업자의 고민은 세 가지로 좁혀집니다. 언제 낼지, 개인과 법인 중 무엇을 고를지, 간이과세자와 일반과세자 중 어느 쪽이 맞을지입니다.",
    "특별한 예외가 없다면 2026년 12월 말만 피해 2027년 1월이 되자마자 등록하는 편이 깔끔합니다. PG 결제 연동, 플랫폼 입점, 세금계산서 발행 같은 실행 제약을 없애고 2027년 초기 창업자 공고까지 넓게 볼 수 있습니다.",
    "첫 창업 대부분은 설립비가 없고 절차가 간단한 개인사업자로 충분합니다. 외부 투자, 공동창업, 큰 초기 순이익 전망, 법인 전용 거래가 분명할 때 처음부터 법인을 검토합니다.",
    "개인사업자는 부가세 부담이 적은 간이과세자가 기본이지만, 즉시 세금계산서를 발행해야 하거나 초기 매입세액 환급이 필요하거나 간이과세 배제 업종·지역이면 처음부터 일반과세자로 내야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>사업자등록을 앞둔 예비창업자의 질문은 딱 세 가지입니다. 언제 낼지, 개인과 법인 중 무엇이 맞을지, 간이과세자와 일반과세자 중 어느 쪽을 고를지입니다.</p>
  <p>특별한 예외가 없다면 <strong>2026년 12월 말만 피해 2027년 1월이 되자마자 등록하는 편</strong>이 가장 깔끔합니다. 2027년 통합공고와 세법 기준으로 순서대로 짚어 보겠습니다.</p>

  <h2>1단계. 언제 낼까? 2027년 1월이면 바로 내세요</h2>
  <p>지원사업은 업력(3년 미만·7년 미만 등)으로 자격이 갈리니 사업자등록을 늦춰 업력을 아끼는 장점도 있습니다.</p>
  <p>하지만 실제로 돈을 벌려고 움직이면 사업자등록증 없이는 막히는 일이 많습니다. PG사 결제 연동, 스마트스토어·플랫폼 입점, 기업 고객 세금계산서 발행, 사업자 전용 광고 계정 세팅이 대표적입니다.</p>
  <p>업력 몇 달을 아끼려다 실행이 밀리기보다, 매출을 막는 제약을 먼저 없애고 팔아 보는 쪽이 남는 선택입니다.</p>

  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00146-business-registration-founder-launch-desk.jpg" alt="노트북과 카드 결제 단말기, 노트가 정돈된 초기 창업가의 책상" />
    <figcaption>결제 연동(PG)과 입점, 정산처럼 매출에 직결되는 절차는 사업자등록이 있어야 속도를 낼 수 있습니다.</figcaption>
  </figure>

  <h3>왜 2026년 12월 말 말고 2027년 1월인가요?</h3>
  <p>12월 말에 사업자를 내면 매출이 0원이어도 2026년 귀속 부가가치세·종합소득세 신고를 챙겨야 합니다. 며칠만 기다려 <strong>2027년 1월 개업</strong>으로 잡으면 세금 신고 한 번을 깔끔하게 줄입니다.</p>

  <h3>왜 지원사업 때문에 더 미루지 않아도 되나요?</h3>
  <p>2027년 창업지원사업 통합공고(제2026-693호) 전체 500여 건 중 예비창업자 전용 사업은 20건 미만이며 대부분 지역 소규모 사업입니다.</p>
  <p>예비창업패키지도 서바이벌 오디션 방식의 '모두의 창업'으로 합쳐졌습니다. 2026년 2차에는 약 <strong>9만 3천여 명</strong>이 지원해 1라운드 1만 명, <strong>2라운드 2,200명(100명 중 2~3명꼴)</strong>만 진출했습니다.</p>
  <p>2027년에는 연간 2만 명으로 늘고 1라운드 활동자금은 200만→500만 원, 사업화 자금은 평균 2,000만→3,000만 원으로 커집니다.</p>
  <p>그래도 서류·멘토링·발표 오디션을 계속 넘어야 본격 자금에 닿습니다. <strong>2027년 1월 사업자를 내고 초기 창업자(업력 1년 미만 등) 공고를 함께 노리는 편</strong>이 선택지가 넓습니다.</p>

  <div class="dh-note">
    <p><strong>내기 전에 먼저 확인할 예외 3가지</strong></p>
    <ul>
      <li>실업급여를 받고 있다면 수급 중 등록으로 문제가 생길 수 있으니 고용센터에 먼저 확인하세요.</li>
      <li>재직 중인 회사에 겸업 금지 조항이 있는지 근로계약서와 취업규칙을 확인하세요.</li>
      <li>'모두의 창업'에 꼭 지원할 계획이라면 기존과 다른 이종 업종 신규 창업 조건을 새 공고에서 확인하세요.</li>
    </ul>
  </div>

  <h2>2단계. 개인사업자 vs 법인사업자</h2>
  <p>첫 창업 대부분은 <strong>개인사업자</strong>로 시작하면 충분합니다. 설립비가 없고 홈택스에서 바로 낼 수 있으며, 매출이 커진 뒤 법인으로 전환해도 늦지 않습니다.</p>
  <p>다만 아래 네 가지 중 하나라도 뚜렷하다면 처음부터 법인을 검토하세요.</p>
  <ul>
    <li>투자사·엔젤 등 외부 투자를 받아 지분을 나눠야 하는 경우</li>
    <li>공동창업자와 지분·수익 배분·책임을 계약과 등기로 정리해야 하는 경우</li>
    <li>초기부터 연 순이익이 클 전망인 경우(법인세법 과세표준 2억 원 이하 10%, 지방소득세 포함 11%)</li>
    <li>거래처나 입찰 조건상 법인만 거래하는 업종인 경우</li>
  </ul>
  <p>법인은 등록면허세·등기 수수료 같은 설립 비용과 매달 세무 기장료가 듭니다. 법인 통장 돈도 급여나 배당 절차를 거쳐야 꺼내 쓸 수 있습니다.</p>

  <h2>3단계. 개인사업자라면 간이과세자 vs 일반과세자</h2>
  <p>법인사업자는 모두 일반과세자로 등록됩니다. 개인사업자라면 기본은 부가세 부담이 적은 <strong>간이과세자</strong>입니다.</p>
  <p>부가가치세법과 시행령 제109조 기준, 기존 사업자는 직전 연도 공급대가(부가세 포함 매출)가 <strong>1억 400만 원 미만</strong>(부동산임대업·과세유흥장소 등 일부 업종은 4,800만 원 미만)이면 간이과세 대상입니다.</p>
  <p>신규 개인사업자도 개시 연도 예상 공급대가가 1억 400만 원 미만이면 간이과세를 신고할 수 있습니다. 연 매출 <strong>4,800만 원 미만</strong>이면 부가세 납부는 면제되지만, 매출이 0원이어도 신고는 해야 합니다.</p>

  <h3>처음부터 일반과세자로 내야 하는 3가지</h3>
  <p><strong>기업 거래로 당장 세금계산서를 끊어야 할 때</strong>는 일반과세자를 고르세요. 기존 연 매출 4,800만 원 이상 간이과세자는 세금계산서를 낼 수 있지만, <strong>신규 간이과세자는 다음 해 6월 30일까지 영수증만 발급</strong>할 수 있습니다.</p>
  <p><strong>초반 인테리어·장비·재고 매입이 큰 경우</strong>도 일반과세자가 유리합니다. 일반과세자는 매입 부가세를 환급받지만, 간이과세자는 부가세 환급이 안 됩니다.</p>
  <p>도매업·일부 제조업·전문직·부동산매매업·국세청 고시 배제 지역 등 <strong>간이과세 배제 업종·지역</strong>은 자동으로 일반과세자가 됩니다.</p>
  <p class="dh-note"><strong>참고:</strong> 학원, 출판, 농수산물 판매 등 부가가치세가 없는 업종은 과세사업자가 아니라 <strong>면세사업자</strong>로 등록합니다.</p>

  <figure class="dh-image">
    <img src="/docshunt-assets/blog-inline/00146-business-registration-type-decision-flow.jpg" alt="2027년 사업자등록 시기, 개인과 법인, 간이과세자와 일반과세자를 3단계로 고르는 결정 흐름도" />
    <figcaption>1단계 시기(2027년 1월) → 2단계 형태(개인·법인) → 3단계 과세유형(간이·일반) 순서로 체크하면 1분 만에 결정할 수 있습니다.</figcaption>
  </figure>

  <h2>4단계. 10초 최종 정리표</h2>
  <table>
    <thead>
      <tr>
        <th>내 사업 상황</th>
        <th>추천 시기 · 유형</th>
        <th>이유</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1인 온라인 판매, 콘텐츠, 소규모 프리랜서 (초기 비용 적음)</td>
        <td><strong>2027년 1월 + 개인(간이)</strong></td>
        <td>불필요한 26년 세금 신고 생략, 부가세 부담 최소</td>
      </tr>
      <tr>
        <td>기업 대상 외주, 디자인, 개발, 대행사 (세금계산서 필수)</td>
        <td><strong>2027년 1월 + 개인(일반)</strong></td>
        <td>신규 간이과세자는 다음 해 6월 30일까지 세금계산서 발급 불가</td>
      </tr>
      <tr>
        <td>카페, 식당, 오프라인 매장 (초기 인테리어·장비 비용 큼)</td>
        <td><strong>2027년 1월 + 개인(일반)</strong></td>
        <td>초기 투자금 부가세 매입세액 환급 가능</td>
      </tr>
      <tr>
        <td>투자 유치 예정, 공동창업, 법인 거래 필수 업종</td>
        <td><strong>2027년 1월 + 법인</strong></td>
        <td>지분 관리·대외 신뢰도·법인세율(2억 이하 10%) 유리</td>
      </tr>
    </tbody>
  </table>

  <h2>등록 전·후에 바로 쓰는 공식 링크</h2>
  <ul>
    <li><strong>사업자등록 온라인 신청:</strong> <a href="${HOMETAX_URL}" target="_blank" rel="noopener noreferrer">국세청 홈택스</a></li>
    <li><strong>정부 지원사업 공식 공고:</strong> <a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup 창업지원사업 공고</a></li>
  </ul>
  <p>사업자를 내기로 정했다면 내 지역과 업력에 맞춰 2027년 통합공고에서 실제로 낼 수 있는 사업부터 추려 두세요.</p>

  <div class="dh-cta">
    <p class="dh-cta-lead">내 조건으로 2027년 지원사업을 바로 추려보고 PDF로 저장하세요.</p>
    <a class="dh-cta-button" href="${MATCH_CTA_URL}">내 조건에 맞는 지원사업 무료로 추려보기</a>
    <p class="guide-cta-note">로그인 없이 무료로 조건별 공고를 추리고 PDF로 받을 수 있습니다. 사업계획서 기본 초안도 처음 2번까지 무료로 써 볼 수 있습니다.</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.30 확인)</a></li>
      <li><a href="${STRATEGY_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 국가창업시대Plus 추진전략 (2026.12.30 확인)</a></li>
      <li><a href="${BUDGET_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 2027년 중기부 예산 확정 (2026.12.30 확인)</a></li>
      <li><a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발 (2026.12.30 확인)</a></li>
      <li><a href="${VAT_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 (2026.12.30 확인)</a></li>
      <li><a href="${VAT_DECREE_ARTICLE109_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 시행령 제109조 (2026.12.30 확인)</a></li>
      <li><a href="${CORPORATE_TAX_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 법인세법 (2026.12.30 확인)</a></li>
      <li><a href="${HOMETAX_URL}" target="_blank" rel="noopener noreferrer">국세청 홈택스</a></li>
      <li><a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 창업지원사업 공고</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
