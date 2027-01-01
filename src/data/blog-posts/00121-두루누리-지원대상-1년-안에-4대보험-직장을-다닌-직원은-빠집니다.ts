import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const INTRO_URL = "https://insurancesupport.or.kr/durunuri/intro.php";
const FAQ_URL = "https://insurancesupport.or.kr/bbs/bbs_list.php?code=faq";
const STEP_URL = "https://insurancesupport.or.kr/request/step.php";
const CARD_NEWS_URL =
  "https://insurancesupport.or.kr/bbs/bbs_view.php?bbs_data=aWR4PTE4NjAyOSZzdGFydFBhZ2U9Jmxpc3RObz0mdGFibGU9JmNvZGU9aW5zdXJlJnNlYXJjaF9pdGVtPSZzZWFyY2hfb3JkZXI9JmNhdGVfbmFtZT0=&Vert";
const NPS_URL = "https://m.nps.or.kr/pnsinfo/ntpsklg/getOHAF0006M0.do";
const INSURE_CENTER_URL = "https://www.4insure.or.kr";
const LEVY_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B0%8F%EC%82%B0%EC%97%85%EC%9E%AC%ED%95%B4%EB%B3%B4%EC%83%81%EB%B3%B4%ED%97%98%EC%9D%98%EB%B3%B4%ED%97%98%EB%A3%8C%EC%A7%95%EC%88%98%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0";

export const post121 = {
  page: 1,
  index: 1,
  slug: "durunuri-eligibility",
  sourceUrl: "https://docshunt.ai/blog_detail/durunuri-eligibility",
  title: "두루누리 지원대상, 1년 안에 4대보험 직장을 다닌 직원은 빠집니다",
  titleLines: ["두루누리 지원대상", "1년 안에 4대보험 직장을", "다닌 직원은 빠집니다"],
  titleLineBreaks: "always",
  description:
    "두루누리 지원대상은 근로자 10명 미만 사업의 월평균보수 270만 원 미만 신규가입 직원과 그 사업주입니다. 직전 1년 가입 이력, 월급별 지원액, 신청 시기와 소급 불가, 대표 본인 제외까지 첫 직원 채용 전에 확인할 기준을 정리했습니다.",
  seo: {
    mainKeyword: "두루누리 지원대상",
    supportKeywords: ["두루누리 사회보험", "두루누리 신청방법", "개인사업자 4대보험", "두루누리 신규가입자"],
    searchIntent:
      "첫 직원을 채용하려는 창업자가 그 직원과 사업주 몫 보험료를 두루누리로 지원받을 수 있는지, 얼마를 언제부터 받는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.30",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.30",
    note: "지원대상(근로자 10명 미만 사업, 월평균보수 270만 원 미만, 직전 1년간 고용보험·국민연금 자격취득 이력이 없는 신규가입자), 지원수준 80%와 보험별 월 상한액, 2018년 1월 1일부터 합산 36개월, 재산·종합소득·공공기관 제외, 10명 미만 판단 방법, 다음 달 보험료에서 빼는 지원 방법은 두루누리 사회보험 누리집의 두루누리 소개에서, 인원 산정에서 사용자를 빼는 기준과 신청한 달부터 지원하고 소급하지 않는 기준, 취득신고를 늦게 한 경우, 다음 해 자동 연장 조건은 같은 누리집의 자주 묻는 질문에서, 신청 경로와 제출서류는 가입·신청 절차에서, 2026년 보험별 지원액 계산식과 230만 원 상한 기준은 근로복지공단의 2026년 두루누리 안내(2026년 2월 3일 게시)에서, 국민연금 신규가입자 판단에서 지원신청 사업장의 가입 이력을 제외하는 기준과 국민연금 계속 지원의 해당 연도 월평균 기준, 근로자별 36개월 상한은 국민연금공단의 연금보험료지원(두루누리) 안내에서, 고용보험료 지원의 법적 근거는 보험료징수법 제21조에서 2026년 11월 30일 확인했습니다. 월급 200만 원 직원과 세 지원자 예시는 설명을 위한 가정입니다.",
    sources: [
      { label: "두루누리 사회보험, 두루누리 소개", url: INTRO_URL },
      { label: "두루누리 사회보험, 자주 묻는 질문", url: FAQ_URL },
      { label: "두루누리 사회보험, 가입·신청 절차", url: STEP_URL },
      { label: "근로복지공단, 2026년 달라지는 두루누리 사회보험료 지원사업", url: CARD_NEWS_URL },
      { label: "국민연금공단, 연금보험료지원(두루누리)", url: NPS_URL },
      { label: "국가법령정보센터, 보험료징수법 제21조", url: LEVY_ACT_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00121-durunuri-eligibility-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00121-durunuri-eligibility-hero.jpg",
  paragraphs: [
    "두루누리 지원대상은 근로자 10명 미만 사업장의 월평균보수 270만 원 미만 신규가입 직원과 그 사업주입니다. 지원신청일 직전 1년간 고용보험·국민연금 자격취득 이력이 없어야 하며, 두 보험료의 80%를 최대 36개월 지원합니다.",
    "첫 직원을 뽑을 때 가장 많이 걸리는 기준이 신규가입자입니다. 몇 달 전까지 4대보험 직장에 다닌 사람은 월급이 270만 원보다 적어도 2021년부터 지원대상에서 빠집니다.",
    "2026년 기준 월평균보수 200만 원 신규가입 직원 1명이면 사업주는 매달 94,400원, 직원은 90,400원을 덜 냅니다. 월평균보수 230만~270만 원 미만은 230만 원 기준으로 계산해 사업주 월 최대 108,560원이 상한입니다.",
    "지원은 신청한 날이 속한 달부터 시작하며 소급하지 않습니다. 대표 본인 보험료와 건강·산재보험은 지원되지 않고, 직원의 전년도 재산 과세표준 6억 원 이상이나 종합소득 4,300만 원 이상이면 제외됩니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>두루누리 지원대상은 <strong>근로자 10명 미만 사업의 월평균보수 270만 원 미만 신규가입 직원과 그 사업주</strong>입니다.</p>
  <p>신규가입자는 지원신청일 직전 1년간 고용보험·국민연금 자격취득 이력이 없는 사람입니다.</p>
  <p>대상이 되면 직원과 사업주 몫 고용보험료·국민연금의 80%를 최대 36개월 지원합니다.</p>
  <p>첫 직원을 뽑을 때 가장 많이 걸리는 기준이 이 신규가입자 요건입니다. 석 달 전까지 4대보험 직장에 다녔다면 월급이 270만 원 아래여도 빠집니다.</p>
  <p>2021년부터 기가입자는 지원하지 않습니다. 기준은 <a href="${INTRO_URL}" target="_blank" rel="noopener noreferrer">두루누리 사회보험 누리집</a>과 <a href="${CARD_NEWS_URL}" target="_blank" rel="noopener noreferrer">근로복지공단 2026년 안내</a>(2026년 11월 30일 확인)를 따릅니다.</p>

  <h2>직원 한 명씩 따져 보는 네 가지 조건</h2>
  <p>두루누리는 사업장 단위가 아니라 직원별로 판단합니다. <a href="${LEVY_ACT_URL}" target="_blank" rel="noopener noreferrer">보험료징수법 제21조</a>도 사업 규모·보수·재산·소득을 <strong>근로자 기준</strong>으로 정합니다.</p>

  <h3>근로자 수 10명 미만 사업장</h3>
  <p>대표는 빼고 셉니다. 법인은 법인등록번호, 개인사업자는 사업자등록번호 단위로 보며 공공기관은 제외됩니다.</p>
  <p>신규 사업장은 신청 달 직전 3개월(성립 3개월 미만이면 그 기간) 연속 10명 미만이고, 신청 달 말일도 10명 미만이면 됩니다(<a href="${FAQ_URL}" target="_blank" rel="noopener noreferrer">두루누리 자주 묻는 질문</a>).</p>
  <p>출산전후휴가나 육아휴직 중인 직원은 인원에서 뺍니다.</p>

  <h3>월평균보수 270만 원 미만</h3>
  <p>월평균보수가 270만 원 이상이면 제외됩니다. 230만 원 이상 270만 원 미만은 230만 원 기준으로 계산합니다.</p>
  <p>연도 중 월급이 올라 연간 추정 월평균보수가 상한의 110%를 넘으면 지원 제외를 신청해야 합니다.</p>
  <p>대상이 아닌데 받은 지원금은 환수될 수 있습니다(보험료징수법 제21조의2).</p>

  <h3>직전 1년간 가입 이력 없는 신규가입자</h3>
  <p>최근 1년 안에 4대보험 직장에 다녔는지 지원자에게 먼저 물어보세요.</p>
  <p>국민연금은 신청하는 우리 사업장에서 생긴 가입 이력을 빼고 판단합니다(<a href="${NPS_URL}" target="_blank" rel="noopener noreferrer">국민연금공단 안내</a>).</p>
  <p>고용보험은 같은 예외 여부가 안내에 없습니다. 채용한 달 바로 신청하고, 입사 후 몇 달 지났다면 근로복지공단(1588-0075)에 확인하세요.</p>

  <h3>재산 6억 원·종합소득 4,300만 원 미만</h3>
  <p>전년도 재산 과세표준 합계 6억 원 미만, 종합소득 4,300만 원 미만이어야 합니다.</p>
  <p>공단이 공적 자료로 확인하며, 자료 입수 시기에 따라 전전년도 소득을 볼 수도 있습니다.</p>

  <h2>지원자 세 명에게 대입해 보면</h2>
  <p>예를 들어 2026년 12월에 첫 직원을 뽑는 1인 개인사업자 앞에 세 지원자가 있다고 해 보겠습니다.</p>

  <h3>지원자 A — 대상</h3>
  <p>2026년 2월 졸업 뒤 아르바이트만 했고 4대보험 이력이 없으며 월급 220만 원을 제안했습니다. 네 조건을 모두 채웁니다.</p>
  <p>아르바이트라도 고용보험·국민연금에 가입됐다면 신규가입자가 아닐 수 있으니 애매하면 근로복지공단(1588-0075)에 확인하세요.</p>

  <h3>지원자 B — 제외</h3>
  <p>2026년 8월까지 직원 30명 회사에서 일하다 퇴사했고 월급 230만 원을 제안했습니다. 직전 1년 내 가입 이력이 있어 빠집니다.</p>

  <h3>지원자 C — 제외</h3>
  <p>2024년 퇴사 후 2년 쉬었고 월급 280만 원을 제안했습니다. 이력은 되지만 270만 원 이상이라 빠지며, 월급을 낮춰 신고하면 환수 대상입니다.</p>

  <h2>월급 200만 원이면 매달 얼마나 줄어들까</h2>
  <p>2026년 기준 사업주는 고용보험 1.15%·국민연금 4.75%, 직원은 고용보험 0.9%·국민연금 4.75%의 각 80%를 지원받습니다.</p>
  <p>월평균보수 200만 원 직원 1명으로 계산하면 이렇습니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>원래 보험료</th>
        <th>두루누리 지원</th>
        <th>실제 부담</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>사업주 고용보험</td>
        <td>23,000원</td>
        <td>18,400원</td>
        <td>4,600원</td>
      </tr>
      <tr>
        <td>사업주 국민연금</td>
        <td>95,000원</td>
        <td>76,000원</td>
        <td>19,000원</td>
      </tr>
      <tr>
        <td>직원 고용보험</td>
        <td>18,000원</td>
        <td>14,400원</td>
        <td>3,600원</td>
      </tr>
      <tr>
        <td>직원 국민연금</td>
        <td>95,000원</td>
        <td>76,000원</td>
        <td>19,000원</td>
      </tr>
    </tbody>
  </table>
  <p>사업주는 월 94,400원(연 1,132,800원), 직원은 월 90,400원을 덜 냅니다.</p>
  <p>230만~270만 원 미만은 230만 원 기준으로 계산해 사업주 월 108,560원, 직원 월 103,960원이 상한입니다.</p>
  <p>지원금은 통장 입금이 아니라 기한 내 완납 시 다음 달 고지서에서 차감됩니다. 첫 달은 전액 내야 하고 체납 시 지원이 빠지며, 건강·산재보험은 제외입니다.</p>

  <h2>신청은 채용한 달 안에 끝내야 합니다</h2>
  <p>두루누리는 <strong>신청한 달부터</strong> 지원하며 소급하지 않습니다. 12월 1일이든 31일이든 12월분부터 받지만 1월 신청은 12월분이 빠집니다.</p>
  <p>취득신고를 늦게 했다면 신고한 달부터 지원합니다(<a href="${FAQ_URL}" target="_blank" rel="noopener noreferrer">자주 묻는 질문</a>). 채용한 달 안에 취득신고와 신청을 함께 끝내세요.</p>

  <h3>처음 직원을 뽑는 사업장</h3>
  <p><a href="${INSURE_CENTER_URL}" target="_blank" rel="noopener noreferrer">4대사회보험 정보연계센터</a> 사업장회원 가입 후 성립신고 때 두루누리에 체크합니다.</p>
  <p>서면은 보험관계성립신고서와 피보험자격취득신고서를 관할 지사에 제출합니다.</p>

  <h3>이미 4대보험에 가입한 사업장</h3>
  <p>같은 센터의 두루누리 보험료 지원 메뉴에서 신청하거나 지원신청서를 냅니다.</p>
  <p>상세 절차는 <a href="${STEP_URL}" target="_blank" rel="noopener noreferrer">가입·신청 절차</a>에 있고 문의는 근로복지공단(1588-0075)·국민연금공단(1355)입니다.</p>

  <h2>다음 해 연장 조건과 지원이 끊기는 때</h2>
  <p>연말 수혜 중이면 다음 해 별도 신청 없이 이어질 수 있습니다. 고용보험은 그해 <strong>지원기간</strong> 월평균, 국민연금은 <strong>1년 전체</strong> 월평균 근로자 수가 10명 미만이어야 합니다.</p>
  <p>상반기 인원이 많았다가 줄었다면 고용보험만 이어지고 국민연금은 끊길 수 있습니다. 지원기간은 2018년 1월 1일부터 근로자별 합산 최대 36개월입니다.</p>
  <p>말일 기준 고용보험 가입 근로자가 3개월 연속 10명 이상이면 제외신청서를 내야 합니다.</p>
  <p>재산·종합소득 기준을 넘으면 공적 자료 입수 다음 달 중단되고, 요건을 다시 채우면 그다음 달 재개됩니다. 휴·폐업으로 다음 달 부과 보험료가 없으면 미지원입니다.</p>

  <h2>대표들이 자주 헷갈리는 세 가지</h2>

  <h3>대표 본인의 국민연금도 줄어드나요?</h3>
  <p>아닙니다. 고용된 근로자와 그 사업주 몫만 대상이며, 국민연금 인원 산정 때도 사용자(대표)는 뺍니다.</p>

  <h3>외국인 직원도 받을 수 있나요?</h3>
  <p>고용보험 피보험자격 취득 외국인은 고용보험료를 지원받습니다. 국민연금 가입 외국인은 인원 수에는 들어가지만 지원대상은 아닙니다.</p>

  <h3>다른 고용 지원금과 같이 받아도 되나요?</h3>
  <p>두루누리 안내에는 중복 기준이 따로 없습니다. 채용 지원금을 함께 신청한다면 해당 지침이나 고용센터에 먼저 확인하세요.</p>

  <div class="dh-cta">
    <p>첫 직원을 뽑았다면 지원사업 사업계획서의 고용 실적과 인력 운영 계획 칸도 바뀝니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들어 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=durunuri-eligibility&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${INTRO_URL}" target="_blank" rel="noopener noreferrer">두루누리 사회보험, 두루누리 소개 (2026.11.30 확인)</a></li>
      <li><a href="${FAQ_URL}" target="_blank" rel="noopener noreferrer">두루누리 사회보험, 자주 묻는 질문 (2026.11.30 확인)</a></li>
      <li><a href="${STEP_URL}" target="_blank" rel="noopener noreferrer">두루누리 사회보험, 가입·신청 절차 (2026.11.30 확인)</a></li>
      <li><a href="${CARD_NEWS_URL}" target="_blank" rel="noopener noreferrer">근로복지공단, 2026년 달라지는 두루누리 사회보험료 지원사업 (2026.02.03 게시, 2026.11.30 확인)</a></li>
      <li><a href="${NPS_URL}" target="_blank" rel="noopener noreferrer">국민연금공단, 연금보험료지원(두루누리) (2026.11.30 확인)</a></li>
      <li><a href="${LEVY_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 보험료징수법 제21조·제21조의2 (2026.11.30 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
