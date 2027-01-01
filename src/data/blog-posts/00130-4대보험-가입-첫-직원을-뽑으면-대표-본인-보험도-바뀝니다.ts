import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const NHIS_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EA%B1%B4%EA%B0%95%EB%B3%B4%ED%97%98%EB%B2%95";
const NHIS_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EA%B1%B4%EA%B0%95%EB%B3%B4%ED%97%98%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const NHIS_RULE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EA%B1%B4%EA%B0%95%EB%B3%B4%ED%97%98%EB%B2%95%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99";
const LTC_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%85%B8%EC%9D%B8%EC%9E%A5%EA%B8%B0%EC%9A%94%EC%96%91%EB%B3%B4%ED%97%98%EB%B2%95";
const LTC_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%85%B8%EC%9D%B8%EC%9E%A5%EA%B8%B0%EC%9A%94%EC%96%91%EB%B3%B4%ED%97%98%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const NPS_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EC%97%B0%EA%B8%88%EB%B2%95";
const NPS_DECREE_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EC%97%B0%EA%B8%88%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const NPS_RULE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B5%AD%EB%AF%BC%EC%97%B0%EA%B8%88%EB%B2%95%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99";
const PREMIUM_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B0%8F%EC%82%B0%EC%97%85%EC%9E%AC%ED%95%B4%EB%B3%B4%EC%83%81%EB%B3%B4%ED%97%98%EC%9D%98%EB%B3%B4%ED%97%98%EB%A3%8C%EC%A7%95%EC%88%98%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0";
const PREMIUM_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B0%8F%EC%82%B0%EC%97%85%EC%9E%AC%ED%95%B4%EB%B3%B4%EC%83%81%EB%B3%B4%ED%97%98%EC%9D%98%EB%B3%B4%ED%97%98%EB%A3%8C%EC%A7%95%EC%88%98%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0%EC%8B%9C%ED%96%89%EB%A0%B9";
const EI_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B2%95";
const EI_DECREE_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const IACI_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%82%B0%EC%97%85%EC%9E%AC%ED%95%B4%EB%B3%B4%EC%83%81%EB%B3%B4%ED%97%98%EB%B2%95";

export const post130 = {
  page: 1,
  index: 1,
  slug: "four-major-insurance-first-employee",
  sourceUrl: "https://docshunt.ai/blog_detail/four-major-insurance-first-employee",
  title: "4대보험 가입, 첫 직원을 뽑으면 대표 본인 보험도 바뀝니다",
  titleLines: ["4대보험 가입", "첫 직원을 뽑으면", "대표 본인 보험도 바뀝니다"],
  titleLineBreaks: "always",
  description:
    "4대보험 가입은 첫 직원을 뽑은 날부터 기한이 갑니다. 건강보험은 14일, 국민연금과 고용보험 취득 신고는 다음 달 15일까지이고, 개인사업자 대표도 직장가입자로 바뀝니다. 빠지는 직원과 월 보험료 예시까지 정리했습니다.",
  seo: {
    mainKeyword: "4대보험 가입",
    supportKeywords: ["4대보험 가입방법", "4대보험 신고", "사업장 성립신고", "4대보험 요율"],
    searchIntent:
      "첫 직원을 뽑는 예비·초기 창업자가 4대보험을 언제까지 어디에 신고해야 하고, 대표 본인과 회사가 내는 보험료가 어떻게 달라지는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.04",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.04",
    note: "건강보험의 가입자 범위·사업장 신고·자격 변동 신고·보험료율·부담 비율·과태료(국민건강보험법 제3·6·7·9·76·119조, 2026년 11월 27일 시행본)와 직장가입자 제외 대상·보험료율(같은 법 시행령 제9·44조), 신고 서식(같은 법 시행규칙 제3·4조), 장기요양보험료의 통합 징수와 산정(노인장기요양보험법 제8·9조, 같은 법 시행령 제4조), 국민연금의 근로자·사용자 정의와 사업장가입자·신고·보험료(국민연금법 제3·8·21·88조와 부칙 법률 제20903호 제4조), 근로자 제외 대상과 당연적용사업장(같은 법 시행령 제2·19조), 신고 기한(같은 법 시행규칙 제3·6조), 고용·산재보험의 보험관계 성립과 신고·보험료 부담·근로자 고용 신고·미신고 재해 시 급여 징수(고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 제5·7·11·13·16조의10·26조, 같은 법 시행령 제12·34조), 고용보험 적용 범위와 적용 제외·피보험자격 신고(고용보험법 제8·10·15조, 같은 법 시행령 제3·7조), 산재보험 적용 범위(산업재해보상보험법 제6조)를 국가법령정보센터에서 2026년 12월 4일 확인했습니다. 월 보수 300만 원 직원과 2027년 1월 4일 채용은 설명을 위한 가정입니다. 내 사업장의 적용 여부와 정확한 보험료는 국민건강보험공단, 국민연금공단, 근로복지공단에 확인하세요.",
    sources: [
      { label: "국가법령정보센터, 국민건강보험법", url: NHIS_ACT_URL },
      { label: "국가법령정보센터, 국민건강보험법 시행령", url: NHIS_DECREE_URL },
      { label: "국가법령정보센터, 국민건강보험법 시행규칙", url: NHIS_RULE_URL },
      { label: "국가법령정보센터, 노인장기요양보험법", url: LTC_ACT_URL },
      { label: "국가법령정보센터, 노인장기요양보험법 시행령", url: LTC_DECREE_URL },
      { label: "국가법령정보센터, 국민연금법", url: NPS_ACT_URL },
      { label: "국가법령정보센터, 국민연금법 시행령", url: NPS_DECREE_URL },
      { label: "국가법령정보센터, 국민연금법 시행규칙", url: NPS_RULE_URL },
      { label: "국가법령정보센터, 고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률", url: PREMIUM_ACT_URL },
      { label: "국가법령정보센터, 고용산재보험료징수법 시행령", url: PREMIUM_DECREE_URL },
      { label: "국가법령정보센터, 고용보험법", url: EI_ACT_URL },
      { label: "국가법령정보센터, 고용보험법 시행령", url: EI_DECREE_URL },
      { label: "국가법령정보센터, 산업재해보상보험법", url: IACI_ACT_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00130-four-major-insurance-first-employee-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00130-four-major-insurance-first-employee-hero.jpg",
  paragraphs: [
    "첫 직원을 뽑으면 4대보험 신고 기한이 바로 시작됩니다. 건강보험 적용·자격 신고와 고용·산재 성립신고는 14일 이내, 국민연금과 고용보험 취득 신고는 다음 달 15일까지입니다.",
    "개인사업자 대표는 월 60시간 이상 직원이 생기면 건강보험 직장가입자와 국민연금 사업장가입자로 바뀝니다. 법인은 보수를 받는 이사·임원도 근로자에 포함됩니다.",
    "월 60시간 미만 단시간근로자와 1개월 미만 일용근로자는 건강보험에서 빠지지만, 국민연금과 고용보험은 월 소득이나 3개월 이상 계속 근로 조건에 따라 가입 대상이 됩니다. 산재보험은 시간 기준 없이 적용됩니다.",
    "2026년 요율로 월 보수 300만 원 직원은 직원 몫 약 29만 1,520원, 회사 몫 약 29만 9,020원(산재 별도)이 듭니다. 2027년부터 국민연금은 양쪽 각각 5%로 오릅니다.",
    "성립신고를 미룬 기간에 산재가 나면 지급 급여의 50%를 사업주에게 징수할 수 있고, 건강보험 사업장 신고를 안 하면 500만 원 이하 과태료 대상입니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>첫 직원을 뽑으면 그날부터 4대보험 신고 기한이 흐릅니다.</p>
  <p>건강보험 신고와 고용·산재 성립신고는 <strong>14일 이내</strong>, 국민연금과 고용보험 취득 신고는 <strong>다음 달 15일까지</strong>입니다.</p>
  <p>개인사업자라면 대표 본인의 건강보험과 국민연금도 지역가입자에서 회사 소속으로 바뀝니다.</p>

  <h2>채용일부터 세는 네 가지 신고 기한</h2>

  <h3>14일 이내: 건강보험과 고용·산재 성립신고</h3>
  <p>건강보험 사업장 적용신고와 직장가입자 자격 신고는 14일 안에 해야 합니다(<a href="${NHIS_ACT_URL}" target="_blank" rel="noopener noreferrer">국민건강보험법</a> 제7·9조, <a href="${NHIS_RULE_URL}" target="_blank" rel="noopener noreferrer">시행규칙</a> 제3·4조).</p>
  <p>고용·산재보험의 보험관계 성립신고도 성립일부터 14일 이내입니다(<a href="${PREMIUM_ACT_URL}" target="_blank" rel="noopener noreferrer">고용산재보험료징수법</a> 제11조).</p>

  <h3>다음 달 15일까지: 국민연금과 고용·산재 근로자 신고</h3>
  <p>국민연금 당연적용사업장 신고와 자격취득 신고는 다음 달 15일까지입니다(<a href="${NPS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국민연금법 시행령</a> 제19조, <a href="${NPS_RULE_URL}" target="_blank" rel="noopener noreferrer">시행규칙</a> 제3·6조).</p>
  <p>고용보험 취득 신고와 산재보험 고용 신고도 고용한 달의 다음 달 15일까지입니다(<a href="${EI_DECREE_URL}" target="_blank" rel="noopener noreferrer">고용보험법 시행령</a> 제7조, 징수법 제16조의10제3항).</p>
  <p>고용·산재는 근로자를 쓰는 모든 사업에 적용됩니다(<a href="${EI_ACT_URL}" target="_blank" rel="noopener noreferrer">고용보험법</a> 제8조, <a href="${IACI_ACT_URL}" target="_blank" rel="noopener noreferrer">산업재해보상보험법</a> 제6조).</p>
  <p>예를 들어 2027년 1월 4일(월) 첫 직원을 뽑았다면 14일짜리 두 건은 1월 18일(월)까지, 나머지는 2월 15일(월)까지입니다. 첫 주에 주민등록번호·월 보수액·계약서를 받아 한 번에 처리하세요.</p>

  <h2>개인사업자 대표도 직장가입자로 바뀝니다</h2>
  <p>직원이 없거나 월 60시간 미만 단시간근로자만 있으면 개인사업자 대표는 건강보험 직장가입자에서 제외됩니다(<a href="${NHIS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국민건강보험법 시행령</a> 제9조제4호).</p>
  <p>월 60시간 이상 직원이 생기면 대표도 건강보험 직장가입자(법 제6조제2항·제9조제1항제1호)와 국민연금 사업장가입자(<a href="${NPS_ACT_URL}" target="_blank" rel="noopener noreferrer">국민연금법</a> 제8조제1항, 18~60세 미만)가 됩니다.</p>
  <p>보험료 산정 방식이 바뀌니 사업장 신고 때 대표 소득 신고 기준을 공단에 함께 확인하세요.</p>
  <p>법인은 보수를 받는 이사·임원도 근로자에 포함돼(건강보험법 제3조제1호, 국민연금법 제3조제1항제1호) 직원이 없어도 신고 대상이 됩니다. 단, 국민연금은 무보수 이사를 뺍니다(시행령 제2조제3호).</p>

  <h2>신고에서 빠지는 직원과 예외 조건</h2>

  <h3>월 60시간 미만 단시간근로자</h3>
  <p>건강보험 직장가입자에서 빠지고(시행령 제9조제1호), 국민연금도 원칙적으로 제외됩니다(국민연금법 시행령 제2조제4호).</p>
  <p>다만 국민연금은 1개월 이상 일하며 월 소득이 고시 금액 이상이거나, 3개월 이상 일하며 사용자 동의로 가입을 원하면 포함됩니다.</p>

  <h3>고용보험의 단시간 기준</h3>
  <p>월 60시간 또는 주 15시간 미만이면 빠지지만, <strong>3개월 이상 계속</strong> 일하는 근로자와 <strong>일용근로자</strong>는 적용됩니다(고용보험법 시행령 제3조제2항).</p>

  <h3>1개월 미만 일용근로자와 65세 이후 신규 채용</h3>
  <p>1개월 미만 일용근로자는 건강보험에서 빠집니다(법 제6조제2항제1호). 국민연금은 1개월 이상·월 8일 또는 60시간 이상 등 조건을 채우면 들어갑니다.</p>
  <p>65세 이후 새로 고용한 사람은 실업급여 보험료를 걷지 않습니다(고용보험법 제10조제2항, 징수법 제13조제3항). 65세 전 피보험자격 유지자는 예외입니다.</p>

  <h3>산재보험은 시간 기준이 없습니다</h3>
  <p>하루 몇 시간 일하는 알바라도 산재보험이 적용됩니다. 다만 월 60시간 미만은 고용 신고를 생략하는 경우가 있습니다(징수법 제16조의10제3항 단서).</p>
  <p>주 2일·하루 4시간(월 60시간 미만) 알바만 있다면 개인 대표는 지역가입자로 남습니다. 처음부터 3개월 이상 계약했다면 고용보험 취득 시점을 공단에 확인하세요.</p>

  <h2>월 300만 원 직원 한 명, 매달 나가는 보험료</h2>
  <p>비과세 없는 월 보수 300만 원 직원을 2026년 요율로 계산하면 이렇습니다.</p>
  <table>
    <thead>
      <tr><th>보험</th><th>2026년 요율</th><th>직원 몫</th><th>회사 몫</th></tr>
    </thead>
    <tbody>
      <tr><td>국민연금</td><td>9.5%(각 4.75%)</td><td>142,500원</td><td>142,500원</td></tr>
      <tr><td>건강보험</td><td>7.19%(각 3.595%)</td><td>107,850원</td><td>107,850원</td></tr>
      <tr><td>장기요양보험</td><td>보수의 0.9448%</td><td>약 14,170원</td><td>약 14,170원</td></tr>
      <tr><td>고용보험 실업급여</td><td>1.8%(각 0.9%)</td><td>27,000원</td><td>27,000원</td></tr>
      <tr><td>고용안정·직업능력개발</td><td>0.25%(150명 미만)</td><td>없음</td><td>7,500원</td></tr>
      <tr><td>산재보험</td><td>업종별</td><td>없음</td><td>업종 요율 × 보수</td></tr>
      <tr><td><strong>합계(산재 제외)</strong></td><td></td><td><strong>약 291,520원</strong></td><td><strong>약 299,020원</strong></td></tr>
    </tbody>
  </table>
  <p>국민연금은 부칙(법률 제20903호) 제4조에 따라 <strong>2027년부터 각각 5%</strong>로 올라 양쪽이 월 7,500원씩 더 냅니다.</p>
  <p>건강보험료율 7.19%(시행령 제44조, 법 제76조)와 장기요양 0.9448%는 함께 걷습니다(<a href="${LTC_ACT_URL}" target="_blank" rel="noopener noreferrer">노인장기요양보험법</a> 제8·9조, <a href="${LTC_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a> 제4조).</p>
  <p>실업급여는 반씩, 고용안정·직업능력개발과 산재보험은 회사가 냅니다(<a href="${PREMIUM_DECREE_URL}" target="_blank" rel="noopener noreferrer">징수법 시행령</a> 제12조, 법 제13조).</p>
  <p>사업계획서 인건비에는 급여 외에 회사 몫 약 30만 원과 산재보험료까지 같이 넣으세요. 보험료 지원은 <a href="/blog_detail/durunuri-eligibility">두루누리 지원대상 글</a>에서 확인할 수 있습니다.</p>

  <h2>기한을 넘기면 회사가 떠안는 부담</h2>
  <p>성립신고를 미룬 기간에 산재 사고가 나면 공단은 지급 급여의 <strong>50%</strong>를 사업주에게 징수합니다(징수법 제26조, 시행령 제34조). 한도는 미납 기간 산재보험료의 5배입니다.</p>
  <p>건강보험 사업장 신고 위반은 500만 원 이하 과태료 대상입니다(제119조제3항제1호).</p>
  <p>늦게 신고해도 성립일부터 소급 보험료가 붙을 수 있으니(징수법 제7조) 기한이 지났다면 서둘러 신고하세요.</p>

  <h2>자주 묻는 세 가지</h2>

  <h3>직원이 국민연금을 빼 달라고 하면</h3>
  <p>18세 이상 60세 미만 근로자는 본인 뜻과 무관하게 당연 가입입니다(국민연금법 제8조제1항). 합의해도 뺄 수 없습니다.</p>

  <h3>수습 기간에는 안 넣어도 되나</h3>
  <p>법령에 수습 기간 제외 규정은 없습니다. 고용일부터 그대로 적용됩니다.</p>

  <h3>직원이 그만두면 언제 신고하나</h3>
  <p>건강보험은 사용관계 종료 다음 날 자격이 바뀝니다(제9조제1항제3호). 국민연금·고용보험 자격상실 신고는 다음 달 15일까지입니다(국민연금법 시행규칙 제6조, 고용보험법 시행령 제7조).</p>

  <div class="dh-note">
    <p><strong>정확한 고지액과 적용 여부는 각 공단에 확인하세요</strong></p>
    <p>2026년 12월 4일 기준 4대보험 관련 법령을 바탕으로 적었습니다. 실제 고지액은 보수월액과 끝전 처리에 따라 달라질 수 있습니다.</p>
  </div>

  <div class="dh-cta">
    <p>지원사업 사업계획서의 인력 계획에는 채용 시기와 월 인건비를 함께 적습니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들고, 인건비 칸에 4대보험 회사 몫까지 넣어 다시 맞춰 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=four-major-insurance-first-employee&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${NHIS_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민건강보험법 제3·6·7·9·76·119조 (2026.11.27 시행본, 2026.12.4 확인)</a></li>
      <li><a href="${NHIS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민건강보험법 시행령 제9·44조 (2026.12.4 확인)</a></li>
      <li><a href="${NHIS_RULE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민건강보험법 시행규칙 제3·4조 (2026.9.28 시행본, 2026.12.4 확인)</a></li>
      <li><a href="${LTC_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 노인장기요양보험법 제8·9조 (2026.12.4 확인)</a></li>
      <li><a href="${LTC_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 노인장기요양보험법 시행령 제4조 (2026.12.4 확인)</a></li>
      <li><a href="${NPS_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민연금법 제3·8·21·88조, 부칙 법률 제20903호 제4조 (2026.10.20 시행본, 2026.12.4 확인)</a></li>
      <li><a href="${NPS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민연금법 시행령 제2·19조 (2026.12.4 확인)</a></li>
      <li><a href="${NPS_RULE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 국민연금법 시행규칙 제3·6조 (2026.12.4 확인)</a></li>
      <li><a href="${PREMIUM_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 제5·7·11·13·16조의10·26조 (2026.10.8 시행본, 2026.12.4 확인)</a></li>
      <li><a href="${PREMIUM_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 고용산재보험료징수법 시행령 제12·34조 (2026.12.4 확인)</a></li>
      <li><a href="${EI_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 고용보험법 제8·10·15조 (2026.12.4 확인)</a></li>
      <li><a href="${EI_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 고용보험법 시행령 제3·7조 (2026.12.4 확인)</a></li>
      <li><a href="${IACI_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 산업재해보상보험법 제6조 (2026.12.4 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
