import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PRE_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const KOSIS_SALON_TABLE_URL = "https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1K52F03";
const MARKETING_HANDBOOK_URL = "https://pressbooks.cuny.edu/amarketinghandbook/chapter/__unknown__-4/";
const TECHCRUNCH_URL = "https://techcrunch.com/2022/03/09/how-to-calculate-your-startups-tam-sam-and-som/";

export const post81 = {
  page: 1,
  index: 1,
  slug: "business-plan-market-size-tam-sam-som",
  sourceUrl: "https://docshunt.ai/blog_detail/business-plan-market-size-tam-sam-som",
  title: "TAM SAM SOM 뜻과 예시, 미용실 앱으로 사업계획서 시장규모 계산하기",
  titleLines: ["TAM SAM SOM", "뜻과 예시, 미용실 앱으로", "사업계획서 시장규모", "계산하기"],
  titleLineBreaks: "always",
  description:
    "TAM SAM SOM은 전체 시장, 팔 수 있는 시장, 정한 기간에 얻을 시장입니다. 국가통계포털의 2024년 미용실 사업체 수에 가상의 월 이용료를 곱해 세 숫자를 차례로 계산하고, 지원사업 사업계획서 어느 칸에 옮길지 정리했습니다.",
  seo: {
    mainKeyword: "TAM SAM SOM",
    supportKeywords: ["사업계획서 시장규모", "TAM SAM SOM 뜻", "TAM SAM SOM 예시", "시장규모 계산법"],
    searchIntent:
      "TAM SAM SOM이 무슨 뜻이고 어떻게 계산하는지 실제 숫자가 들어간 예시로 이해한 뒤 지원사업 사업계획서의 시장규모를 쓰고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.13",
  modifiedDate: "2026.12.15",
  verification: {
    date: "2026.12.15",
    note: "미용실(두발 미용업) 사업체 수와 종사자 수는 국가통계포털(KOSIS) 전국사업체조사의 2024년 값을 2026년 12월 15일 직접 조회했습니다. 사업계획서 항목은 2026년 예비창업패키지 수정 공고(제2026-207호)의 [별첨 1] 양식에서 확인했고, 공고문과 양식 본문에서 TAM·SOM이라는 표현은 찾지 못했습니다. 월 이용료, 방문 횟수, 계약 비율은 계산 방식을 보여 주기 위한 가상의 가정입니다.",
    sources: [
      { label: "국가통계포털(KOSIS), 전국사업체조사 시도·산업·종사자규모별 사업체수, 종사자수", url: KOSIS_SALON_TABLE_URL },
      {
        label: "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식",
        url: PRE_STARTUP_NOTICE_URL,
      },
      { label: "A Marketing Handbook(CUNY Pressbooks), TAM-SAM-SOM", url: MARKETING_HANDBOOK_URL },
      { label: "TechCrunch, How to calculate your startup's TAM, SAM and SOM(2022.3.9)", url: TECHCRUNCH_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00081-tam-sam-som-salon-app-example-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00081-tam-sam-som-salon-app-example-hero.jpg",
  paragraphs: [
    "TAM은 제품을 살 만한 고객 전체가 만드는 시장, SAM은 그중 내 제품과 지역으로 팔 수 있는 시장, SOM은 정한 기간 안에 실제로 얻을 수 있다고 설명할 수 있는 시장입니다. 세 숫자 모두 고객 수 × 가격 × 기간이라는 같은 식으로 계산하고 고객 수만 좁힙니다.",
    "국가통계포털 전국사업체조사에서 2024년 두발 미용업 사업체는 전국 115,310곳, 서울의 종사자 1~4명 사업체는 17,696곳입니다. 월 3만 원짜리 예약 앱이라고 가정하면 TAM은 약 415억 1,160만 원, SAM은 약 63억 7,056만 원입니다.",
    "SOM은 점유율을 먼저 정하지 않고 영업량에서 거꾸로 셉니다. 1년에 500곳을 방문해 10곳 중 1곳이 계약한다고 가정하면 50곳, 연 1,800만 원입니다. 매달 고르게 계약한다면 첫해에 실제로 들어오는 매출은 약 975만 원입니다.",
    "2026년 예비창업패키지 양식에는 TAM·SAM·SOM이라는 칸이 없습니다. TAM과 SAM은 문제 인식의 시장 현황에, SOM은 성장전략의 목표 시장 진입 전략에 나눠 쓰면 됩니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>TAM은 살 만한 고객 전체가 만드는 시장, SAM은 그중 내 제품과 지역으로 팔 수 있는 시장, SOM은 정한 기간 안에 실제로 얻을 수 있는 시장입니다.</strong> 세 숫자는 모두 <strong>고객 수 × 가격 × 기간</strong>이라는 같은 식으로 계산하고, 아래로 내려갈수록 고객 수만 줄어듭니다.</p>
  <p>뜻은 금방 이해해도 내 사업계획서에 옮기려면 막힙니다. 그래서 이 글에서는 미용실 예약 앱 하나를 정해 놓고, 국가통계포털에서 조회한 2024년 미용실 수로 세 숫자를 끝까지 계산해 봅니다.</p>

  <h2>TAM SAM SOM 뜻, 한 표로 보기</h2>
  <p>국내에서는 흔히 '탐, 샘, 솜'으로 읽습니다. 아래 영문 이름은 <a href="${MARKETING_HANDBOOK_URL}" target="_blank" rel="noopener noreferrer">뉴욕시립대(CUNY) 공개 교재 A Marketing Handbook</a>의 표기입니다. 자료에 따라 TAM의 A를 Addressable로 쓰는 등 이름이 조금씩 다르지만 좁혀 가는 순서는 같습니다.</p>
  <table>
    <thead>
      <tr>
        <th>용어</th>
        <th>뜻</th>
        <th>스스로 물을 질문</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>TAM</strong><br />Total Available Market</td>
        <td>제품·서비스에 대한 전체 수요</td>
        <td>이 문제를 겪는 고객이 모두 산다면 얼마인가</td>
      </tr>
      <tr>
        <td><strong>SAM</strong><br />Serviceable Available Market</td>
        <td>TAM 중 내 제품이 겨냥하고 지역상 닿을 수 있는 부분</td>
        <td>지금 제품과 영업 지역으로 팔 수 있는 고객은 누구인가</td>
      </tr>
      <tr>
        <td><strong>SOM</strong><br />Serviceable Obtainable Market</td>
        <td>SAM 중 경쟁 속에서 얻을 수 있는 몫</td>
        <td>정한 기간에 우리 인원으로 몇 곳과 계약할 수 있는가</td>
      </tr>
    </tbody>
  </table>

  <h2>TAM SAM SOM 예시: 월 3만 원 미용실 예약 앱</h2>
  <p>고객은 미용실, 가격은 월 3만 원, 기간은 12개월로 고정합니다. 미용실 한 곳이 1년에 내는 돈은 36만 원입니다. 미용실 수는 <a href="${KOSIS_SALON_TABLE_URL}" target="_blank" rel="noopener noreferrer">국가통계포털 전국사업체조사</a>의 '두발 미용업' 2024년 값이고, <strong>월 이용료와 계약 수는 계산을 보여 주기 위한 가상의 가정</strong>입니다.</p>
  <table>
    <thead>
      <tr>
        <th>범위</th>
        <th>고객 수</th>
        <th>× 연 36만 원</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>TAM</strong></td>
        <td>전국 두발 미용업 115,310곳</td>
        <td>약 415억 1,160만 원</td>
      </tr>
      <tr>
        <td><strong>SAM</strong></td>
        <td>서울, 종사자 1~4명 17,696곳</td>
        <td>약 63억 7,056만 원</td>
      </tr>
      <tr>
        <td><strong>SOM</strong></td>
        <td>1년 안에 계약할 50곳(가정)</td>
        <td>1,800만 원</td>
      </tr>
    </tbody>
  </table>
  <p>여기서 TAM은 미용실들이 버는 매출의 합계가 아니라 <strong>미용실이 예약 앱에 낼 수 있는 돈의 합계</strong>입니다. 기사에서 본 '미용 시장 ○조 원'을 TAM 자리에 넣으면 고객의 매출과 내 매출이 섞입니다. 내가 파는 것이 앱이라면 앱 이용료로 세야 합니다.</p>

  <h2>고객을 바꾸면 SAM이 20분의 1이 됩니다</h2>
  <p>같은 미용실 앱이라도 핵심 기능이 '직원 근무표 관리'라면 어떨까요. 같은 표에서 서울의 종사자 1~4명 미용실은 사업체 17,696곳에 종사자 20,727명입니다. 한 곳에 평균 1.2명꼴이라 근무표를 짤 직원이 없는 곳이 많다고 짐작할 수 있습니다.</p>
  <p>그래서 고객을 종사자 5~9명인 곳으로 바꾸면 서울에 878곳이 남습니다. 같은 가격이면 SAM은 약 3억 1,608만 원으로, 앞의 63억 원대와 20배 차이가 납니다. 이때는 작아진 숫자를 숨기기보다 다음 중 하나를 고르는 편이 낫습니다.</p>
  <ul>
    <li><strong>지역을 넓힙니다.</strong> 전국의 종사자 5~9명 두발 미용업은 2,982곳입니다. 대신 서울 밖의 미용실에 어떻게 팔지도 적어야 합니다.</li>
    <li><strong>가격을 다시 봅니다.</strong> 직원이 여럿인 곳이 근무표 관리에 얼마를 낼지 인터뷰로 확인합니다.</li>
    <li><strong>기능을 바꿉니다.</strong> 혼자 일하는 원장에게 필요한 예약·노쇼 관리를 먼저 만들면 17,696곳이 다시 고객이 됩니다.</li>
  </ul>
  <p>SAM을 계산하는 쓸모가 여기에 있습니다. 제품의 첫 기능과 첫 고객이 서로 맞는지 숫자로 드러납니다.</p>

  <h2>SOM은 점유율이 아니라 영업량에서 거꾸로</h2>
  <p>"SAM의 5%를 확보하겠습니다"라고 쓰면 왜 5%인지 설명할 길이 없습니다. <a href="${TECHCRUNCH_URL}" target="_blank" rel="noopener noreferrer">TechCrunch의 계산법 글</a>도 연차별 점유율을 더 구체적으로 잡으려면 예상 판매량부터 쌓아 올리는 방식을 쓰라고 권합니다. 앞의 50곳은 이렇게 나온 숫자입니다. 모두 가정입니다.</p>
  <ol>
    <li>대표 혼자 일주일에 미용실 10곳을 방문합니다.</li>
    <li>1년에 50주를 영업하면 500곳입니다.</li>
    <li>10곳 중 1곳이 계약한다고 보면 50곳입니다. 서울 SAM의 약 0.3%입니다.</li>
  </ol>
  <p>이렇게 쓰면 어디가 약한 가정인지도 보입니다. '10곳 중 1곳'은 아직 근거가 없으니, 신청 전에 20곳쯤 직접 찾아가 실제 반응으로 바꿀 수 있습니다. 답변을 근거로 정리하는 방법은 <a href="/blog_detail/customer-interview-evidence-business-plan">사업계획서 고객 인터뷰 작성법</a>에 있습니다.</p>
  <div class="dh-note">
    <p><strong>SOM과 첫해 매출은 다릅니다</strong></p>
    <p>1,800만 원은 50곳이 12개월을 모두 쓸 때의 금액입니다. 계약이 1월부터 12월까지 매달 고르게 생기고 계약한 달부터 요금을 받는다면, 한 곳당 평균 이용 기간은 6.5개월이라 첫해 매출은 약 975만 원입니다. 매출 계획에 SOM을 그대로 옮기면 두 배 가까이 부풀려집니다.</p>
  </div>

  <h2>지원사업 사업계획서에는 이렇게 나눠 씁니다</h2>
  <p><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 양식</a>에는 TAM·SAM·SOM이라는 칸이 없습니다. 세 용어를 꼭 써야 하는 것은 아니고, 시장 이야기를 쓰는 두 곳에 숫자를 나눠 넣으면 됩니다.</p>
  <ul>
    <li><strong>1. 문제 인식:</strong> 양식이 '국내·외 시장 현황 및 문제점'을 쓰라고 한 자리입니다. TAM과 SAM, 그리고 고객을 좁힌 이유를 적습니다.</li>
    <li><strong>3. 성장전략:</strong> '목표 시장 진입 전략'을 쓰는 자리입니다. SOM과 방문·계약 계획을 적습니다.</li>
  </ul>
  <p>미용실 앱이라면 아래처럼 옮길 수 있습니다. 앞의 가정을 그대로 쓴 예시 문장입니다.</p>
  <blockquote>
    <p>서울의 종사자 1~4명 두발 미용업은 17,696곳입니다(국가데이터처, 「전국사업체조사」, 2024년 기준, 2026.12.15 확인). 월 이용료 3만 원을 적용하면 연 약 63억 7,056만 원 규모입니다. 첫 1년은 주 10곳씩 500곳을 방문해 50곳과 계약하는 것이 목표이며, 계약 비율 10%는 아직 가정이라 협약 초기 두 달의 방문 기록으로 검증하겠습니다.</p>
  </blockquote>
  <p>출처 한 줄을 적는 형식과 내 업종의 통계를 찾는 순서는 <a href="/blog_detail/market-research-public-statistics-business-plan">시장조사 통계 찾는 법</a>에서 이어집니다.</p>

  <h2>국가통계포털에서 같은 표 여는 법</h2>
  <ol>
    <li><a href="${KOSIS_SALON_TABLE_URL}" target="_blank" rel="noopener noreferrer">시도·산업·종사자규모별 사업체수 표</a>를 열고 오른쪽 위 '조회설정'을 누릅니다.</li>
    <li>'산업별'에서 내 고객의 업종을 검색합니다. 미용실은 '두발 미용업', 피부관리실은 '피부 미용업'으로 나뉘어 있습니다.</li>
    <li>'행정구역별'에서 영업할 지역을, '종사자규모별'에서 고객의 크기를 고르고 '조회'를 누릅니다.</li>
    <li>표 위쪽의 연도를 함께 적습니다. 이 글을 확인한 날에는 2024년이 최신이었습니다.</li>
  </ol>

  <h2>TAM SAM SOM을 쓸 때 많이 묻는 것</h2>
  <p><strong>SOM의 기간은 몇 년으로 잡나요?</strong><br />정해진 규칙은 찾지 못했습니다. 지원사업이라면 협약기간이나 첫 1년처럼 계획서의 일정표와 같은 기간을 쓰고, 숫자 옆에 기간을 적어 두세요.</p>
  <p><strong>시장규모와 사업규모는 같은 말인가요?</strong><br />다릅니다. 시장규모는 고객들이 쓰는 돈의 크기이고, 사업규모는 보통 우리 회사의 매출·인원이나 이번 사업에 드는 돈의 크기를 말합니다. 공고나 양식에 '사업규모'가 나오면 그 문서가 무엇을 가리키는지 먼저 확인하세요.</p>
  <p><strong>맞는 통계가 없는 새로운 제품이면요?</strong><br />고객이 지금 그 문제에 쓰는 돈에서 시작합니다. 대신 쓰는 제품의 가격이나 들이는 시간을 인터뷰로 묻고, 몇 명에게 확인했는지 밝힌 뒤 고객 수에 곱합니다. 통계에서 온 숫자와 내 가정은 문장을 나눠 적습니다.</p>

  <div class="dh-cta">
    <p>세 숫자를 계산했다면 이제 양식의 문장으로 옮길 차례입니다. 독스헌트에서 지원할 공고를 고르고 아이템 정보를 넣으면 양식 순서대로 된 사업계획서 초안을 받을 수 있습니다. 시장 현황과 목표 시장 문단에 계산한 숫자와 출처를 채워 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=business-plan-market-size-tam-sam-som&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${KOSIS_SALON_TABLE_URL}" target="_blank" rel="noopener noreferrer">국가통계포털(KOSIS), 전국사업체조사 시도·산업·종사자규모별 사업체수, 종사자수(2024년 값, 2026.12.15 확인)</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식(2026.12.15 확인)</a></li>
      <li><a href="${MARKETING_HANDBOOK_URL}" target="_blank" rel="noopener noreferrer">A Marketing Handbook(CUNY Pressbooks), TAM-SAM-SOM(2026.12.15 확인)</a></li>
      <li><a href="${TECHCRUNCH_URL}" target="_blank" rel="noopener noreferrer">TechCrunch, How to calculate your startup's TAM, SAM and SOM(2022.3.9, 2026.12.15 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
