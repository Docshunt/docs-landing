import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const SBA_BREAK_EVEN_URL = "https://www.sba.gov/breakevenpointcalculator";
const PRE_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const EARLY_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const VAT_ACT_29_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95/%EC%A0%9C29%EC%A1%B0";

export const post142 = {
  page: 1,
  index: 1,
  slug: "break-even-point-business-plan",
  sourceUrl: "https://docshunt.ai/blog_detail/break-even-point-business-plan",
  title: "손익분기점 계산, 사업계획서에 월 판매량과 버틸 자금까지 쓰는 법",
  titleLines: ["손익분기점 계산,", "사업계획서에 월 판매량과", "버틸 자금까지 쓰는 법"],
  titleLineBreaks: "always",
  description:
    "손익분기점은 고정비를 개당 남는 돈으로 나눠 구합니다. 2만 2천 원짜리 간식 박스를 가상 예시로 월 판매량과 매출액을 계산하고, 부가세·대표 급여·지원금 때문에 숫자가 틀어지는 곳과 사업계획서에 옮길 문장을 정리했습니다.",
  seo: {
    mainKeyword: "손익분기점",
    supportKeywords: ["손익분기점 계산", "손익분기점 공식", "손익분기점 매출액", "공헌이익"],
    searchIntent: "손익분기점 공식으로 한 달에 몇 개를 팔아야 본전인지 계산하고, 그 숫자를 지원사업 사업계획서에 어떻게 쓰는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.16",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.16",
    note: "계산식은 미국 중소기업청(SBA) 손익분기점 안내, 양식 항목과 평가지표는 K-Startup에 올라온 2026년 예비창업패키지 수정 공고(제2026-207호)와 2026년 초기창업패키지(일반형) 공고의 첨부 파일, 공급가액은 부가가치세법 제29조에서 2026년 12월 16일 확인했습니다. 간식 박스의 가격·비용·판매량은 모두 가상 숫자이고, 양식에 옮기는 위치와 문장은 독스헌트의 해석입니다. 2027년 양식은 반영하지 않았습니다.",
    sources: [
      { label: "미국 중소기업청(SBA), 손익분기점 안내와 계산기", url: SBA_BREAK_EVEN_URL },
      {
        label:
          "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식·[별첨 4] 질의응답",
        url: PRE_STARTUP_NOTICE_URL,
      },
      {
        label: "K-Startup, 2026년 초기창업패키지(일반형) 창업기업 모집공고문·(별첨1) 사업계획서 양식",
        url: EARLY_STARTUP_NOTICE_URL,
      },
      { label: "국가법령정보센터, 부가가치세법 제29조(과세표준)", url: VAT_ACT_29_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00142-break-even-point-business-plan-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00142-break-even-point-business-plan-hero.jpg",
  paragraphs: [
    "손익분기점은 번 돈과 쓴 돈이 같아지는 판매량입니다. 한 달 고정비를 '판매가에서 변동비를 뺀 금액'으로 나누면 나옵니다. 고정비가 월 400만 원이고 하나 팔 때 8,000원이 남는다면 월 500개가 손익분기점입니다.",
    "창업 초기에는 부가세가 포함된 가격을 넣거나, 대표 급여를 고정비에서 빼거나, 지원금으로 낸 비용을 지우면서 숫자가 틀어지기 쉽습니다.",
    "사업계획서에는 손익분기점 판매량과 함께 그 지점에 닿기까지 걸리는 기간, 그동안 모자라는 누적 자금을 같이 적는 편이 쓸모 있습니다.",
    "2026년 예비창업패키지와 초기창업패키지 양식에는 손익분기점 칸이 따로 없으므로, 3장 성장전략의 비즈니스 모델과 자금확보 전략에 나눠 쓰면 됩니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>손익분기점은 번 돈과 쓴 돈이 같아지는 판매량입니다.</p>
  <p><strong>한 달 고정비를 '판매가에서 변동비를 뺀 금액'으로 나누면</strong> 나옵니다. 고정비가 월 400만 원이고 하나 팔 때 8,000원이 남는다면 월 500개가 손익분기점입니다.</p>
  <p>나눗셈은 한 줄이지만 사업계획서에 넣으려면 두 가지를 더 따져야 합니다. 넣은 숫자가 맞는지, 그리고 월 500개가 될 때까지 무슨 돈으로 버틸지입니다.</p>

  <h2>손익분기점 공식은 판매량과 매출액 두 가지입니다</h2>
  <p><a href="${SBA_BREAK_EVEN_URL}" target="_blank" rel="noopener noreferrer">미국 중소기업청(SBA) 안내</a>는 총비용과 총매출이 같아 손실도 이익도 없는 지점을 손익분기점으로 설명합니다.</p>
  <ul>
    <li><strong>손익분기점 판매량</strong> = 고정비 ÷ (판매가 − 개당 변동비)</li>
    <li><strong>손익분기점 매출액</strong> = 손익분기점 판매량 × 판매가</li>
  </ul>
  <p>괄호 안의 '판매가 − 개당 변동비'를 공헌이익이라고 합니다. 하나 팔 때마다 고정비를 갚는 데 보태는 돈입니다.</p>
  <p>공헌이익이 0원 이하라면 아무리 많이 팔아도 본전이 오지 않습니다. 이때는 판매 목표가 아니라 가격이나 원가를 먼저 고쳐야 합니다.</p>
  <p>고정비와 변동비는 <strong>하나 더 팔았을 때 늘어나는지</strong>로 나눕니다. 매달 같은 금액을 쓰는 검색 광고는 고정비, 주문당 떼는 판매 수수료는 변동비입니다.</p>

  <h2>간식 박스 예시: 월 500개, 매출 1,000만 원이 본전</h2>
  <p>반려견 간식 박스를 온라인으로 파는 일반과세자 1인 창업자라고 해 보겠습니다(모두 부가세 제외).</p>
  <p>소비자가 22,000원에서 부가세 2,000원을 뺀 <strong>판매가는 20,000원</strong>입니다. 개당 변동비는 재료·포장 7,000원, 배송 3,500원, 결제·판매 수수료 1,500원으로 총 <strong>12,000원</strong>입니다.</p>
  <p>개당 <strong>공헌이익은 8,000원</strong>입니다. 월 고정비는 작업실 70만, 시간제 직원 90만, 보험·통신·프로그램 15만, 정액 광고 25만, 대표 급여 200만 원으로 총 <strong>400만 원</strong>입니다.</p>
  <p>400만 원 ÷ 8,000원은 <strong>월 500개</strong>, 매출로는 <strong>월 1,000만 원</strong>입니다. 월 20일 기준 하루 25개씩 감당할 수 있는지부터 따져야 합니다.</p>

  <h2>창업 초기에 숫자가 틀어지는 세 곳</h2>

  <h3>부가세가 든 가격을 그대로 넣었을 때</h3>
  <p><a href="${VAT_ACT_29_URL}" target="_blank" rel="noopener noreferrer">부가가치세법 제29조</a>도 공급가액에 부가세를 넣지 않습니다. 판매가에 22,000원을 넣으면 월 400개로 계산되지만, 실제로는 80만 원 적자입니다.</p>
  <p>간이과세자는 계산이 다르니 <a href="/blog_detail/simplified-taxpayer-criteria">간이과세자 기준</a>을 먼저 보세요.</p>

  <h3>대표 급여를 고정비에서 뺐을 때</h3>
  <p>대표 급여 200만 원을 빼면 본전은 월 250개로 절반이 됩니다. 이는 '무급 기준 본전'이므로 사업계획서에는 급여 포함·제외 두 숫자와 급여 시작 시점을 함께 적으세요.</p>

  <h3>지원금으로 낸 비용을 지웠을 때</h3>
  <p><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 질의응답</a> 기준 사업비는 협약 기간에만 쓰고 잔액은 반납합니다. 손익분기점은 지원금 없이 구하고, 지원금은 버틸 자금에 넣으세요.</p>

  <h2>500개가 될 때까지 모자라는 돈은 얼마일까</h2>
  <p>첫 달부터 500개가 팔리지는 않습니다. 여섯 달에 걸쳐 늘어난다고 보고 달마다 '판매량 × 8,000원 − 400만 원'을 쌓았습니다.</p>
  <table>
    <thead>
      <tr>
        <th>개월</th>
        <th>판매량</th>
        <th>그달 손익</th>
        <th>누적</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>60개</td><td>−352만 원</td><td>−352만 원</td></tr>
      <tr><td>2</td><td>120개</td><td>−304만 원</td><td>−656만 원</td></tr>
      <tr><td>3</td><td>200개</td><td>−240만 원</td><td>−896만 원</td></tr>
      <tr><td>4</td><td>300개</td><td>−160만 원</td><td>−1,056만 원</td></tr>
      <tr><td>5</td><td>400개</td><td>−80만 원</td><td>−1,136만 원</td></tr>
      <tr><td>6</td><td>500개</td><td>0원</td><td>−1,136만 원</td></tr>
    </tbody>
  </table>
  <p>여섯째 달에 본전에 닿지만 그때까지 <strong>1,136만 원</strong>이 모자랍니다. 개업 전 장비·보증금과 팔고 남을 재고만 따로 더하세요(팔린 재료비는 이미 반영).</p>
  <p>월 손익이 0원이 된 달과 원금을 되찾은 달은 다릅니다. 월 600개로 매달 80만 원이 남으면 1,136만 원 회수에 약 15개월이 더 걸립니다.</p>

  <h2>가격과 원가가 10% 움직이면</h2>
  <ul>
    <li>판매가 10% 할인(18,000원): 공헌이익 6,000원 → 본전 <strong>월 667개</strong>(+167개)</li>
    <li>재료·포장비 10% 상승(7,700원): 공헌이익 7,300원 → 본전 <strong>월 548개</strong></li>
    <li>월 고정비 10% 증가(440만 원): 본전 <strong>월 550개</strong></li>
  </ul>
  <p>할인이 가장 크게 흔듭니다. 재료비를 깎기 전에 고객이 22,000원을 내는지부터 확인하세요.</p>

  <h2>지원사업 사업계획서에는 이렇게 옮깁니다</h2>
  <p>2026년 예비창업패키지와 <a href="${EARLY_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">초기창업패키지(일반형)</a> 양식에는 손익분기점 칸이 없습니다. 3장 성장전략의 두 세부항목에 나눠 쓰면 됩니다.</p>
  <ul>
    <li><strong>비즈니스 모델(수익화 모델):</strong> "박스당 20,000원(부가세 별도)에서 변동비를 빼면 8,000원이 남습니다. 대표 급여 포함 월 고정비 400만 원 기준 손익분기점은 월 500개, 급여 제외 초기에는 월 250개입니다."</li>
    <li><strong>투자유치(자금확보) 전략:</strong> "출시 6개월 차 월 500개가 목표입니다. 그때까지 누적 부족액 1,136만 원은 자기 자금 700만 원과 대출 436만 원으로 마련합니다."</li>
  </ul>
  <p>숫자 뒤에는 견적서·택배 요금표·예약 주문 기록을 붙이고 미확인 값은 '가정'으로 표시하세요. <a href="/blog_detail/business-plan-market-size-tam-sam-som">TAM SAM SOM 계산</a>과 <a href="/blog_detail/business-plan-revenue-model">사업계획서 수익모델</a> 글로 규모와 가격 근거를 함께 맞춰 보세요.</p>

  <h2>계산할 때 자주 묻는 세 가지</h2>

  <h3>상품이 여러 개라면</h3>
  <p>판매 비율로 평균 공헌이익을 냅니다. 8,000원과 5,000원 상품을 7대 3으로 팔면 평균 7,100원, 월 고정비 400만 원 기준 총 564개가 본전입니다.</p>

  <h3>구독 서비스도 같은 공식인가요?</h3>
  <p>판매량 대신 유료 회원 수를 넣습니다. 월 이용료에서 회원당 서버비·결제 수수료·응대비를 빼고 월 고정비를 나누되, 월 해지율을 감안해 신규 목표를 잡으세요.</p>

  <h3>대출 원금도 고정비에 넣나요?</h3>
  <p>이자는 고정비에 넣고 원금은 뺍니다. 다만 통장에서 매달 빠져나가므로 앞의 누적 부족액에는 원금 상환액까지 더해야 실제 필요 자금이 나옵니다.</p>

  <div class="dh-cta">
    <p>판매가, 변동비, 고정비를 정했다면 독스헌트에 아이템 정보와 지원할 공고를 함께 넣어 보세요. 양식 순서에 맞춘 사업계획서 초안을 받은 뒤, 성장전략의 수익모델과 자금 문장을 직접 계산한 숫자로 바꾸면 됩니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=break-even-point-business-plan&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${SBA_BREAK_EVEN_URL}" target="_blank" rel="noopener noreferrer">미국 중소기업청(SBA), 손익분기점 안내와 계산기(2026.12.16 확인)</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식·[별첨 4] 질의응답(2026.12.16 확인)</a></li>
      <li><a href="${EARLY_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 초기창업패키지(일반형) 창업기업 모집공고문·(별첨1) 사업계획서 양식(2026.12.16 확인)</a></li>
      <li><a href="${VAT_ACT_29_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 제29조(과세표준)(2026.12.16 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
