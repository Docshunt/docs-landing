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
  modifiedDate: "2026.12.04",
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
    "첫 직원을 한 명 뽑으면 회사는 4대보험 신고 네 가지를 정해진 날 안에 해야 합니다. 건강보험은 사업장 적용신고와 직장가입자 자격 신고를 14일 안에, 고용·산재보험은 보험관계 성립신고를 14일 안에, 국민연금 사업장 신고와 자격취득 신고, 고용보험 피보험자격 취득 신고는 채용한 달의 다음 달 15일까지 합니다.",
    "개인사업자 대표는 직원이 없을 때 건강보험·국민연금 지역가입자이지만, 월 60시간 이상 일하는 직원이 생기면 건강보험 직장가입자와 국민연금 사업장가입자가 됩니다. 법인은 보수를 받는 이사와 임원도 법상 근로자에 들어갑니다.",
    "1개월 소정근로시간이 60시간 미만인 단시간근로자와 1개월 미만 일용근로자는 건강보험 직장가입자에서 빠지고, 국민연금도 원칙적으로 빠지지만 월 소득이 고시 금액 이상이면 1개월 이상 일한 단시간근로자도 들어갑니다. 고용보험은 월 60시간 또는 주 15시간 미만이면 빠지지만 3개월 이상 계속 일하는 사람과 일용근로자는 적용되고, 65세 이후 새로 고용한 사람은 실업급여 보험료를 걷지 않습니다. 산재보험은 근로자를 쓰는 모든 사업에 적용됩니다.",
    "2026년 요율로 월 보수 300만 원 직원 한 명을 계산하면 국민연금 각 14만 2,500원, 건강보험 각 10만 7,850원, 장기요양 각 약 1만 4,170원, 고용보험 실업급여 각 2만 7,000원이고 회사는 고용안정·직업능력개발 7,500원과 업종별 산재보험료를 더 냅니다. 2027년부터 국민연금은 각 5%로 오릅니다.",
    "고용·산재 성립신고를 게을리한 기간에 산재가 나면 근로복지공단은 지급한 보험급여의 50%를 사업주에게서 징수할 수 있고, 건강보험 사업장 신고를 하지 않으면 500만 원 이하의 과태료 대상입니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>첫 직원을 한 명 뽑으면 회사가 4대보험에 할 신고는 채용한 날부터 기한이 갑니다. 건강보험은 <strong>14일 안에</strong>, 고용·산재보험의 보험관계 성립신고도 <strong>14일 안에</strong>, 국민연금과 고용보험의 자격취득 신고는 <strong>채용한 달의 다음 달 15일까지</strong>입니다. 그리고 개인사업자라면 대표 본인의 건강보험과 국민연금도 지역가입자에서 회사 소속으로 바뀝니다.</p>
  <p>아래는 국민건강보험법, 국민연금법, 고용보험법, 고용산재보험료징수법과 각 시행령·시행규칙을 2026년 12월 4일에 확인한 기준입니다. 누가 가입 대상인지, 무엇을 언제까지 내는지, 직원 한 명에 매달 얼마가 드는지를 차례로 봅니다.</p>

  <h2>채용한 날부터 세는 네 가지 신고 기한</h2>
  <table>
    <thead>
      <tr><th>보험</th><th>회사가 할 신고</th><th>기한</th></tr>
    </thead>
    <tbody>
      <tr><td>건강보험</td><td>사업장 적용신고, 직장가입자 자격 신고</td><td>사업장이 된 때, 자격이 생긴 날부터 각각 14일 이내</td></tr>
      <tr><td>국민연금</td><td>당연적용사업장 해당 신고, 사업장가입자 자격취득 신고</td><td>해당하게 된 날이 속하는 달의 다음 달 15일까지</td></tr>
      <tr><td>고용보험·산재보험</td><td>보험관계 성립신고</td><td>보험관계가 성립한 날부터 14일 이내</td></tr>
      <tr><td>고용보험·산재보험</td><td>고용보험 피보험자격 취득 신고, 산재보험 근로자 고용 신고</td><td>고용한 날이 속하는 달의 다음 달 15일까지</td></tr>
    </tbody>
  </table>
  <p>근거는 <a href="${NHIS_ACT_URL}" target="_blank" rel="noopener noreferrer">국민건강보험법</a> 제7조·제9조와 <a href="${NHIS_RULE_URL}" target="_blank" rel="noopener noreferrer">같은 법 시행규칙</a> 제3조·제4조, <a href="${NPS_RULE_URL}" target="_blank" rel="noopener noreferrer">국민연금법 시행규칙</a> 제3조·제6조, <a href="${PREMIUM_ACT_URL}" target="_blank" rel="noopener noreferrer">고용산재보험료징수법</a> 제11조·제16조의10제3항, <a href="${EI_DECREE_URL}" target="_blank" rel="noopener noreferrer">고용보험법 시행령</a> 제7조입니다. 국민연금은 근로자를 1명 이상 쓰는 사업장이면 당연적용사업장이 되고(<a href="${NPS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국민연금법 시행령</a> 제19조), 고용보험과 산재보험은 근로자를 쓰는 모든 사업에 적용됩니다(<a href="${EI_ACT_URL}" target="_blank" rel="noopener noreferrer">고용보험법</a> 제8조, <a href="${IACI_ACT_URL}" target="_blank" rel="noopener noreferrer">산업재해보상보험법</a> 제6조. 대통령령으로 정한 일부 사업은 예외).</p>
  <p>날짜로 바꿔 보면 이렇습니다. 아래는 설명을 위한 가정입니다. 2027년 1월 4일(월)에 주 5일 근무 직원을 처음 채용했다면 건강보험 신고와 고용·산재 성립신고는 1월 18일(월)까지, 국민연금 신고와 고용보험 피보험자격 취득 신고는 2월 15일(월)까지입니다. 14일짜리 두 건이 먼저 끝나므로, 첫 출근 주에 직원의 주민등록번호와 월 보수액, 근로계약서를 받아 두면 한 번에 처리하기 쉽습니다.</p>

  <h2>개인사업자 대표는 지역가입자에서 빠집니다</h2>
  <p>직원이 없는 개인사업자 대표는 건강보험에서 직장가입자가 될 수 없습니다. 국민건강보험법 시행령 제9조제4호가 &lsquo;근로자가 없거나 월 60시간 미만 단시간근로자만 고용하고 있는 사업장의 사업주&rsquo;를 직장가입자에서 빼기 때문입니다. 반대로 월 60시간 이상 일하는 직원이 한 명 생기면 대표도 그 사업장의 사용자로서 직장가입자가 됩니다(법 제6조제2항, 제9조제1항제1호). 국민연금도 같은 구조라, 당연적용사업장의 근로자와 사용자는 모두 사업장가입자가 됩니다(<a href="${NPS_ACT_URL}" target="_blank" rel="noopener noreferrer">국민연금법</a> 제8조제1항, 18세 이상 60세 미만).</p>
  <p>그래서 대표 본인의 보험료도 다시 계산됩니다. 지역가입자일 때 건강보험료는 소득과 재산으로, 국민연금 보험료는 신고한 소득으로 매겨졌는데, 이제 직장가입자·사업장가입자 방식으로 다시 매겨집니다. 대표 본인의 소득을 어떻게 신고하고 보험료를 어떻게 내는지는 직원과 다르게 적용될 수 있으니, 사업장 신고를 할 때 각 공단에 함께 물어보는 편이 안전합니다.</p>
  <p>법인은 출발점이 다릅니다. 건강보험과 국민연금 모두 법인의 이사와 그 밖의 임원을 근로자에 넣으므로(국민건강보험법 제3조제1호, 국민연금법 제3조제1항제1호), 대표이사가 보수를 받고 있다면 직원이 없어도 신고 대상이 될 수 있습니다. 국민연금은 소득이 없는 법인 이사를 근로자에서 뺍니다(국민연금법 시행령 제2조제3호).</p>

  <h2>신고하지 않아도 되는 직원</h2>
  <ul>
    <li><strong>월 60시간 미만 단시간근로자:</strong> 1개월 소정근로시간이 60시간 미만이면 건강보험 직장가입자에서 빠지고(<a href="${NHIS_DECREE_URL}" target="_blank" rel="noopener noreferrer">국민건강보험법 시행령</a> 제9조제1호), 국민연금도 원칙적으로 빠집니다(국민연금법 시행령 제2조제4호). 다만 국민연금은 1개월 이상 계속 일하면서 월 소득이 보건복지부장관이 고시한 금액 이상이면 근로시간이 짧아도 근로자로 보고(같은 호 라목), 3개월 이상 계속 일하며 사용자 동의를 받아 가입을 원하는 경우도 근로자로 봅니다.</li>
    <li><strong>고용보험의 단시간 기준:</strong> 1개월 60시간 미만이거나 1주 15시간 미만이면 빠지지만, 같은 사업에서 <strong>3개월 이상 계속</strong> 일하는 근로자와 <strong>일용근로자</strong>는 근로시간과 상관없이 적용 대상입니다(고용보험법 시행령 제3조제2항).</li>
    <li><strong>1개월 미만 일용근로자:</strong> 건강보험 직장가입자에서 빠집니다(국민건강보험법 제6조제2항제1호). 국민연금은 1개월 이상 계속 일하면서 월 8일 이상 또는 60시간 이상 일하는 등의 조건이면 근로자에 들어갑니다.</li>
    <li><strong>65세 이후 새로 고용한 사람:</strong> 고용보험법 제4장·제5장이 적용되지 않고(고용보험법 제10조제2항), 고용보험료 중 실업급여 보험료도 걷지 않습니다(고용산재보험료징수법 제13조제3항). 65세 전부터 피보험자격을 유지하던 사람이 계속 일하는 경우는 예외입니다.</li>
  </ul>
  <p>산재보험에는 이런 시간 기준이 없습니다. 하루 몇 시간 나오는 아르바이트라도 근로자를 쓰는 사업이면 산재보험이 적용됩니다. 다만 월 60시간 미만 근로자는 산재보험 고용 신고를 하지 않아도 되는 경우가 있습니다(고용산재보험료징수법 제16조의10제3항 단서).</p>
  <p>예를 들어 주 2일, 하루 4시간 일하는 아르바이트는 한 달 소정근로시간이 60시간에 못 미칩니다(주 8시간에 약 4.3주). 이 직원 한 명만 있다면 개인사업자 대표는 건강보험 지역가입자로 남습니다. 국민연금은 이 직원의 월 소득이 고시 금액 이상인지 따로 봐야 합니다. 고용보험은 3개월 이상 계속 일하면 적용 대상이므로, 처음부터 3개월 넘게 일하기로 계약했다면 3개월이 지나기를 기다리지 말고 취득 신고를 언제 기준으로 할지 근로복지공단에 확인하세요.</p>

  <h2>월 300만 원 직원 한 명, 매달 나가는 보험료</h2>
  <p>아래는 비과세 소득이 없는 월 보수 300만 원 직원 한 명을 가정해 2026년 요율로 계산한 금액입니다. 실제 고지액은 공단이 정한 보수월액과 끝전 처리에 따라 조금 다를 수 있습니다.</p>
  <table>
    <thead>
      <tr><th>보험</th><th>2026년 요율</th><th>직원 몫</th><th>회사 몫</th></tr>
    </thead>
    <tbody>
      <tr><td>국민연금</td><td>9.5%(각 4.75%)</td><td>142,500원</td><td>142,500원</td></tr>
      <tr><td>건강보험</td><td>7.19%(각 3.595%)</td><td>107,850원</td><td>107,850원</td></tr>
      <tr><td>장기요양보험</td><td>보수의 0.9448%에 해당</td><td>약 14,170원</td><td>약 14,170원</td></tr>
      <tr><td>고용보험 실업급여</td><td>1.8%(각 0.9%)</td><td>27,000원</td><td>27,000원</td></tr>
      <tr><td>고용안정·직업능력개발</td><td>0.25%(150명 미만)</td><td>없음</td><td>7,500원</td></tr>
      <tr><td>산재보험</td><td>업종별</td><td>없음</td><td>업종 요율 × 보수</td></tr>
      <tr><td><strong>합계(산재 제외)</strong></td><td></td><td><strong>약 291,520원</strong></td><td><strong>약 299,020원</strong></td></tr>
    </tbody>
  </table>
  <p>국민연금은 <a href="${NPS_ACT_URL}" target="_blank" rel="noopener noreferrer">국민연금법</a> 부칙(법률 제20903호) 제4조에 따라 사업장가입자 본인과 사용자가 2026년에 각각 4.75%를 내고, <strong>2027년에는 각각 5%</strong>로 오릅니다. 같은 직원이면 내년 1월부터 양쪽이 한 달에 7,500원씩 더 냅니다. 건강보험료율 7.19%는 국민건강보험법 시행령 제44조, 직원과 회사가 반씩 내는 구조는 법 제76조입니다. 장기요양보험료는 건강보험료에 장기요양보험료율(시행령상 0.9448%)과 건강보험료율의 비율을 곱해 계산하고 건강보험료와 함께 걷습니다(<a href="${LTC_ACT_URL}" target="_blank" rel="noopener noreferrer">노인장기요양보험법</a> 제8·9조, <a href="${LTC_DECREE_URL}" target="_blank" rel="noopener noreferrer">같은 법 시행령</a> 제4조). 고용보험료율은 <a href="${PREMIUM_DECREE_URL}" target="_blank" rel="noopener noreferrer">고용산재보험료징수법 시행령</a> 제12조, 실업급여는 반씩, 고용안정·직업능력개발 부분과 산재보험료는 회사가 냅니다(법 제13조).</p>
  <p>지원사업 사업계획서에 인건비를 적을 때 월 급여만 넣으면 회사가 실제로 쓰는 돈이 빠집니다. 위 예시라면 급여 300만 원에 회사 몫 약 30만 원과 산재보험료가 더 듭니다. 직원과 회사가 내는 보험료 일부를 지원받을 수 있는지는 <a href="/blog_detail/durunuri-eligibility">두루누리 지원대상 글</a>에서 따로 다뤘습니다.</p>

  <h2>기한을 넘기면 회사가 떠안는 것</h2>
  <ul>
    <li><strong>산재 사고가 미신고 기간에 나면:</strong> 고용·산재 성립신고를 게을리한 기간에 일어난 재해에 산재보험급여가 나가면, 근로복지공단은 그 급여의 <strong>50%</strong>를 사업주에게서 징수합니다. 한도는 그 기간에 냈어야 할 산재보험료의 5배입니다(고용산재보험료징수법 제26조, 시행령 제34조). 직원은 보상을 받고, 그 일부를 회사가 물어내는 구조입니다.</li>
    <li><strong>건강보험 사업장 신고를 안 하면:</strong> 법 제7조를 어기고 신고하지 않은 사용자는 500만 원 이하의 과태료 대상입니다(국민건강보험법 제119조제3항제1호).</li>
  </ul>
  <p>늦게 신고해도 보험관계는 법이 정한 날에 이미 성립해 있으므로(고용산재보험료징수법 제7조), 늦어진 만큼 보험료를 거슬러 내는 일이 생길 수 있습니다. 이미 기한을 넘겼다면 지금 신고하고, 소급 보험료와 가산금은 각 공단에 확인하세요.</p>

  <h2>자주 묻는 것</h2>
  <p><strong>직원이 국민연금은 빼 달라고 하면?</strong> 당연적용사업장의 18세 이상 60세 미만 근로자는 본인 뜻과 상관없이 사업장가입자가 됩니다(국민연금법 제8조제1항). 직원이 원한다고 신고를 빼 주는 선택지는 법에 없습니다.</p>
  <p><strong>수습 기간에는 안 넣어도 되나?</strong> 이 글에서 확인한 법령에는 수습 기간을 따로 빼 주는 규정이 없습니다. 위 기준은 고용한 날부터 적용되니, 예외가 있는지는 각 공단에 확인하세요.</p>
  <p><strong>직원이 그만두면?</strong> 건강보험은 사용관계가 끝난 다음 날 자격이 바뀌고(국민건강보험법 제9조제1항제3호), 국민연금과 고용보험의 자격상실 신고도 취득 신고처럼 다음 달 15일까지입니다(국민연금법 시행규칙 제6조, 고용보험법 시행령 제7조).</p>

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
