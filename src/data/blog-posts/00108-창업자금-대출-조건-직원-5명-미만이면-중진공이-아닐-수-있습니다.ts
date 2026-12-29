import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const MSS_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534";
const KOSMES_PROCESS_URL = "https://www.kosmes.or.kr/nsh/SH/SBI/SHSBI003M0.do";
const KOSMES_SCHEDULE_URL = "https://www.kosmes.or.kr/nsh/SH/SBI/SHSBI099M0.do";
const SEMAS_FUND_URL = "https://ols.semas.or.kr/ols/man/SMAN010M/page.do";
const SMALL_BIZ_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EC%83%81%EA%B3%B5%EC%9D%B8%EA%B8%B0%EB%B3%B8%EB%B2%95";

export const post108 = {
  page: 1,
  index: 1,
  slug: "startup-loan-conditions",
  sourceUrl: "https://docshunt.ai/blog_detail/startup-loan-conditions",
  title: "창업자금 대출 조건, 직원 5명 미만이면 중진공이 아닐 수 있습니다",
  titleLines: ["창업자금 대출 조건,", "직원 5명 미만이면", "중진공이 아닐 수 있습니다"],
  titleLineBreaks: "always",
  description:
    "2027년 중진공 창업자금 대출 조건을 공고 원문으로 정리했습니다. 창업 7년 미만이거나 준비 중이면 신청할 수 있습니다. 청년전용창업자금 한도와 금리, 직원 5명 미만일 때 볼 예외, 신청 순서까지 담았습니다.",
  seo: {
    mainKeyword: "창업자금 대출 조건",
    supportKeywords: ["청년전용창업자금", "중진공 창업기업지원융자", "정책자금 소상공인 제외"],
    searchIntent:
      "예비창업자나 창업 7년 이내 대표가 중진공 창업자금 대출을 받을 수 있는지, 청년전용창업자금 대상과 한도·금리, 소상공인이면 어디로 가야 하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.24",
  modifiedDate: "2026.12.29",
  verification: {
    date: "2026.12.29",
    note: "창업기업지원융자와 청년전용창업자금의 대상, 한도, 기간, 금리, 신청 절차, 융자제한기업(소상공인 기준과 예외, 평가 탈락 후 6개월 제한)은 2026년 12월 22일 「2027년도 중소기업 정책자금 융자계획 공고」(제2026-686호) 4~13쪽에서 확인했습니다. 온라인 신청 서류, 신청서 제출 기한, 재심 대상은 2026년 12월 29일 중소벤처기업진흥공단 누리집의 융자절차 안내에서, 소상공인의 정의와 3년 유예는 국가법령정보센터의 「소상공인기본법」 제2조에서 확인했습니다. 기준금리와 지역별 신청일정은 중진공 누리집 공지를 따릅니다. 개별 기업의 대상 여부는 중진공 지역본부·지부나 정책자금 안내콜센터(1811-3655)에 확인해야 합니다.",
    sources: [
      { label: "중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호, 2026.12.22)", url: MSS_NOTICE_URL },
      { label: "중소벤처기업진흥공단, 정책자금융자 융자절차", url: KOSMES_PROCESS_URL },
      { label: "중소벤처기업진흥공단, 정책자금 신청일정", url: KOSMES_SCHEDULE_URL },
      { label: "소상공인시장진흥공단, 소상공인정책자금", url: SEMAS_FUND_URL },
      { label: "국가법령정보센터, 소상공인기본법 제2조", url: SMALL_BIZ_ACT_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00108-startup-loan-conditions-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00108-startup-loan-conditions-hero.jpg",
  paragraphs: [
    "중진공(중소벤처기업진흥공단) 창업자금은 창업한 지 7년이 안 됐거나 창업을 준비하고 있다면 신청할 수 있습니다. 대표자가 만 39세 이하라면 청년전용창업자금으로 운전자금 2억 원, 시설자금 10억 원까지 연 2.5% 고정금리로 빌릴 수 있습니다. 제조업이나 중점지원분야는 운전자금 3억 원, 시설자금 15억 원까지입니다.",
    "다만 중진공 정책자금은 소상공인을 원칙적으로 융자 대상에서 제외합니다. 제조업·광업·건설업·운수업은 상시근로자 10명 미만, 그 밖의 업종은 5명 미만이 소상공인 기준이고, 법상으로는 매출 규모가 소기업이어야 한다는 전제가 붙습니다. 제조업, 혁신성장·초격차·신산업 분야 소상공인과 소셜벤처 등은 예외이고, 중점지원분야 소상공인은 청년전용창업자금을 신청할 수 있습니다.",
    "예외에 해당하지 않는 소상공인이라면 소상공인시장진흥공단의 소상공인정책자금을 확인해야 합니다.",
    "중진공 융자는 대부분 지역별로 정해진 신청기간에 온라인으로 받습니다. 청년전용창업자금의 운전자금은 현장점검과 심의위원회 평가로 정합니다.",
    "단, 기업평가에서 탈락하면 원칙적으로 6개월이 지나야 다시 신청할 수 있습니다. 신청 연도가 바뀌면 6개월을 채우지 않아도 됩니다. 심의위원회가 정하는 청년전용창업자금의 운전자금은 재심 대상이 아닙니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>중진공(중소벤처기업진흥공단) 창업자금은 <strong>창업한 지 7년이 안 됐거나 창업을 준비하고 있다면 신청할 수 있습니다.</strong> 대표자가 만 39세 이하라면 <strong>청년전용창업자금</strong>으로 운전자금 2억 원, 시설자금 10억 원까지 연 2.5% 고정금리로 빌릴 수 있습니다. 제조업이나 중점지원분야는 운전자금 3억 원, 시설자금 15억 원까지입니다.</p>
  <p>그런데 업력보다 먼저 확인할 조건이 있습니다. 중진공 정책자금은 <strong>소상공인을 원칙적으로 융자 대상에서 뺍니다.</strong> 혼자 또는 직원 몇 명과 시작한 서비스업·유통업 창업자라면 이 기준에 해당할 가능성이 높으니, 한도와 금리를 보기 전에 내가 어느 기관 대상인지부터 가려야 합니다.</p>

  <div class="dh-note">
    <p><strong>기준 시점:</strong> <a href="${MSS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년도 중소기업 정책자금 융자계획 공고(제2026-686호, 2026.12.22)</a> 기준입니다. 신청은 2027년 1월 4일부터 예산이 소진될 때까지 받습니다.</p>
  </div>

  <h2>1단계: 소상공인이면 중진공 대신 어디로 가나</h2>
  <p><a href="${MSS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 공고의 융자제한기업</a>에는 「소상공인기본법 시행령」에 따른 소상공인이 들어 있습니다. 법에서 소상공인은 먼저 매출 규모로 <strong>소기업</strong>에 해당하고, 그중 상시근로자 수 기준을 갖춘 기업입니다(<a href="${SMALL_BIZ_ACT_URL}" target="_blank" rel="noopener noreferrer">「소상공인기본법」 제2조</a>). 직원이 적어도 매출이 소기업 범위를 넘으면 소상공인이 아닙니다. 대부분의 초기 창업기업은 소기업에 들기 때문에 실제로 갈리는 건 아래 상시근로자 기준입니다.</p>
  <table>
    <thead>
      <tr>
        <th>업종</th>
        <th>소상공인 기준(상시근로자)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>광업, 제조업, 건설업, 운수업</td>
        <td>10명 미만</td>
      </tr>
      <tr>
        <td>그 밖의 업종(도소매, 음식, 서비스 등)</td>
        <td>5명 미만</td>
      </tr>
    </tbody>
  </table>
  <p>소상공인이어도 아래에 해당하면 중진공 정책자금을 신청할 수 있습니다.</p>
  <ul>
    <li>제조업, 또는 혁신성장·초격차·신산업 분야를 영위하는 소상공인</li>
    <li>(예비)사회적기업, 협동조합, 마을기업, 자활기업, 소셜벤처인 소상공인</li>
    <li>규모가 커져 소상공인 기준을 넘었지만 아직 3년 유예기간인 기업</li>
    <li>중점지원분야(혁신성장, 초격차·신산업, 지역주력산업, 뿌리산업, 소재·부품·장비)를 영위하는 소상공인은 <strong>청년전용창업자금</strong> 신청 가능</li>
  </ul>
  <p>어느 예외에도 들지 않는 소상공인이라면 창업자금은 <a href="${SEMAS_FUND_URL}" target="_blank" rel="noopener noreferrer">소상공인시장진흥공단 소상공인정책자금</a> 쪽을 봐야 합니다. 중점지원분야에 내 업종이 들어가는지는 2027년 공고에 첨부된 참고자료(참고 1~4)에서 업종코드로 확인합니다.</p>

  <h2>2단계: 중진공 창업자금, 일반과 청년전용 차이</h2>
  <p>2027년부터 중진공 창업자금의 이름이 창업기반지원자금에서 <strong>창업기업지원융자</strong>로 바뀌었습니다. 일반 자금은 「중소기업창업 지원법」상 창업자로서 업력 7년 미만이면 되고, 예비창업자도 포함됩니다. 신산업 창업 분야는 사업 개시일부터 10년 이내까지 봅니다. 업력은 사업개시일부터 <strong>융자신청서 제출일까지</strong> 셉니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>창업기업지원융자(일반)</th>
        <th>청년전용창업자금</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>대상</td>
        <td>업력 7년 미만(예비창업자 포함)</td>
        <td>대표자 만 39세 이하, 업력 7년 미만(예비창업자 포함)</td>
      </tr>
      <tr>
        <td>한도</td>
        <td>연간 60억 원 이내(운전자금 연간 5억 원 이내)</td>
        <td>운전자금 2억 원, 시설자금 10억 원 이내<br />(제조업·중점지원분야는 3억 원, 15억 원 이내)</td>
      </tr>
      <tr>
        <td>금리</td>
        <td>정책자금 기준금리(변동) - 0.3%p</td>
        <td>2.5% 고정</td>
      </tr>
      <tr>
        <td>기간</td>
        <td>시설 10년, 운전 5년(거치 2년) 이내</td>
        <td>시설 10년, 운전 6년(거치 3년) 이내</td>
      </tr>
      <tr>
        <td>방식</td>
        <td>직접·대리대출, 성장공유형, 투자조건부</td>
        <td>직접대출. 운전자금은 심의위원회 평가, 시설자금은 기업평가로 결정</td>
      </tr>
    </tbody>
  </table>
  <p>거치는 원금은 두고 이자만 내는 기간입니다. 시설자금은 담보대출이면 4년, 신용대출이면 3년까지입니다. 정책자금 기준금리는 분기마다 바뀌어 중진공 누리집에 공지됩니다.</p>

  <h2>두 창업자에게 적용해 보면</h2>
  <p>아래는 기준을 적용하는 방법을 보여 주려고 만든 가상 사례입니다.</p>
  <ul>
    <li><strong>만 31세, 개업 1년 6개월, 혼자 운영하는 온라인 쇼핑몰:</strong> 매출이 소기업 범위이고 도소매·서비스 업종에 직원 5명 미만이라 소상공인입니다. 중점지원분야에 해당하지 않으면 중진공 창업자금은 막히고, 소상공인정책자금을 찾아야 합니다.</li>
    <li><strong>만 35세, 개업 5년, 직원 3명인 식품 제조업:</strong> 소상공인이지만 제조업이라 예외입니다. 업력 7년 미만이니 청년전용창업자금으로 운전자금 3억 원, 시설자금 15억 원까지 신청할 수 있습니다. 실제 금액은 심사 결과에 따라 정해집니다.</li>
  </ul>

  <h2>3단계: 신청은 이 순서로 진행됩니다</h2>
  <p><a href="${KOSMES_PROCESS_URL}" target="_blank" rel="noopener noreferrer">중진공 융자</a>는 대부분 지역별로 정해진 신청기간에 온라인으로 받습니다.</p>
  <ol>
    <li><strong>일정 확인:</strong> <a href="${KOSMES_SCHEDULE_URL}" target="_blank" rel="noopener noreferrer">중진공 신청일정</a>에서 우리 지역의 날짜를 봅니다. 청년전용창업자금은 상담 일정이 따로 있으니 지역본부나 지부에 물어보세요.</li>
    <li><strong>온라인 기업정보 입력:</strong> 대표자 신분증, 사업자등록증·표준재무제표·원천세 신고자료(자동 제출), 정보 제공 동의서.</li>
    <li><strong>성장성·잠재력 평가:</strong> 최근 3년간 고용이나 매출이 연평균 5% 이상 늘었는지 봅니다. 그렇지 않거나 기록이 2년이 안 되는 초기 기업은 AI 평가 등급을 반영합니다.</li>
    <li><strong>정책우선도 평가:</strong> 중점지원분야, 고용창출, 기술·경영혁신, 성장잠재력 등을 보고 심사할 기업을 고릅니다.</li>
    <li><strong>융자신청서 제출:</strong> 신청 기회를 받은 날부터 한 달 안에 올려야 하고, 넘기면 기회가 사라집니다. 납세증명서, 4대보험 완납증명서, 고용보험 가입자명부 등이 필요합니다.</li>
    <li><strong>기업평가:</strong> 현장 방문 또는 비대면으로 기술성, 사업성, 미래성장성, 경영능력, <strong>사업계획 타당성</strong>을 봅니다. 청년전용창업자금의 운전자금은 현장점검과 심의위원회 평가로 정합니다.</li>
    <li><strong>융자 결정과 대출:</strong> 평가 기준을 넘은 기업이 약정을 맺고 대출을 받습니다.</li>
  </ol>
  <p>마감일에는 신청이 몰리니 17시 전에 신용정보 동의 단계까지 들어가고 18시 전에 제출을 끝내라고 안내합니다.</p>

  <h2>첫 신청 전에 준비할 세 가지</h2>
  <ul>
    <li><strong>자금 사용 계획:</strong> 빌린 돈을 시설과 운전 중 어디에 얼마 쓸지 적습니다. 용도와 다르게 쓰면 대출금을 일찍 돌려줘야 할 수 있습니다. 운전자금이라면 3년 동안 정책자금 신청도 제한됩니다.</li>
    <li><strong>사업성을 보여 줄 숫자:</strong> 매출이나 고객 반응을 모읍니다. 업력이 짧으면 계약서, 사전 주문, 시제품 테스트 결과도 근거가 됩니다.</li>
    <li><strong>세금과 연체 기록:</strong> 체납이나 연체 정보가 있으면 신청이 제한되니 미리 확인합니다.</li>
  </ul>
  <p>단, 기업평가에서 탈락하면 원칙적으로 6개월이 지나야 다시 신청할 수 있습니다. 신청 연도가 바뀌면 6개월을 채우지 않아도 됩니다. 심의위원회가 정하는 청년전용창업자금의 운전자금은 재심 대상이 아닙니다.</p>

  <h2>자주 묻는 질문</h2>
  <p><strong>사업자등록 전인데 신청할 수 있나요?</strong><br />2027년 공고는 일반 자금과 청년전용창업자금 모두 창업을 준비하는 사람을 대상에 넣었습니다. 다만 온라인 신청 단계에서 사업자등록증 등 서류를 요구하므로 준비 시점은 지역본부나 지부에 확인하세요.</p>
  <p><strong>업력 계산은 언제를 기준으로 하나요?</strong><br />사업개시일부터 융자신청서 제출일까지입니다. 개인사업자를 법인으로 바꿨다면 처음 창업한 날부터 셉니다. 개업일을 어떻게 정하는지는 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>에 정리했습니다.</p>
  <p><strong>부채가 많으면 안 되나요?</strong><br />업종별 융자제한 부채비율이 있지만 업력 7년 미만 기업은 이 기준의 적용 예외입니다.</p>

  <div class="dh-cta">
    <p>정책자금 평가도 결국 사업계획의 타당성을 봅니다. 독스헌트에 기업 정보와 자금 사용 계획을 넣으면 평가 항목에 맞춰 사업계획서 초안을 정리할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-loan-conditions&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${MSS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호, 2026.12.22) (2026.12.29 확인)</a></li>
      <li><a href="${KOSMES_PROCESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업진흥공단, 정책자금융자 융자절차 (2026.12.29 확인)</a></li>
      <li><a href="${KOSMES_SCHEDULE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업진흥공단, 정책자금 신청일정 (2026.12.29 확인)</a></li>
      <li><a href="${SEMAS_FUND_URL}" target="_blank" rel="noopener noreferrer">소상공인시장진흥공단, 소상공인정책자금 (2026.12.29 확인)</a></li>
      <li><a href="${SMALL_BIZ_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 소상공인기본법 제2조 (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
