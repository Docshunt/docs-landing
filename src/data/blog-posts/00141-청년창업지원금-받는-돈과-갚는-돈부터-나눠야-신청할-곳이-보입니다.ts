import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const MODOO_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";
const EARLY_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const ACADEMY_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176107";
const POLICY_FUND_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534";
const KOSMES_SCHEDULE_URL = "https://www.kosmes.or.kr/nsh/SH/SBI/SHSBI099M0.do";
const KSTARTUP_ONGOING_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post141 = {
  page: 1,
  index: 1,
  slug: "youth-startup-grant-types",
  sourceUrl: "https://docshunt.ai/blog_detail/youth-startup-grant-types",
  title: "청년창업지원금, 받는 돈과 갚는 돈부터 나눠야 신청할 곳이 보입니다",
  description:
    "청년창업지원금이라는 이름의 단일 사업은 없습니다. 모두의 창업, 초기창업패키지, 청년창업사관학교, 청년전용창업자금을 받는 돈과 갚는 돈으로 나눠 나이와 업력 조건, 금액, 2027년 공고 시기를 비교했습니다.",
  seo: {
    mainKeyword: "청년창업지원금",
    supportKeywords: ["청년전용창업자금", "창업지원금", "청년창업 지원사업"],
    searchIntent:
      "만 39세 이하 예비창업자나 창업 3년 이내 대표가 받을 수 있는 청년창업지원금에 무엇이 있고, 나이 조건이 실제로 붙는 곳과 갚아야 하는 돈이 어떤 것인지 알고 고르고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.15",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "청년전용창업자금과 창업기업지원융자(일반)의 대상, 한도, 기간, 금리, 신청 시작일, 평가 방법과 소상공인 제한은 2026년 12월 22일 「2027년도 중소기업 정책자금 융자계획 공고」(제2026-686호) 3~13쪽에서 2026년 12월 29일 확인했습니다. 모두의 창업의 신청자격, 라운드별 지원금, 동시 수행 제한은 「2026년 모두의 창업 2차 통합 모집공고」(제2026-511호)에서, 초기창업패키지의 업력 기준일, 사업화 자금, 지역별 자기부담 비율, 협약체결확약서 규칙은 「2026년 초기창업패키지(일반형) 창업기업 모집공고」(제2026-38호)에서, 청년창업사관학교의 나이·업력 기준일, 예비창업자 조건, 사업화 자금과 자기부담 구성, 확약서 규칙은 「2026년 창업성공패키지 청년창업사관학교 기본과정 입교생 모집 공고」(제2026-60호)에서 같은 날 다시 확인했습니다. 2027년 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없고 초기창업패키지가 1월, 모두의 창업이 2월 또는 3월, 청년창업사관학교가 3월 공고 예정인 것은 2026년 12월 23일 확인했습니다. 상황별 추천 순서와 34세 예시는 독스헌트의 정리와 가상 예시입니다.",
    sources: [
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      { label: "중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)", url: POLICY_FUND_2027_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: MODOO_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호)", url: EARLY_STARTUP_NOTICE_URL },
      { label: "K-Startup, 2026년 창업성공패키지 청년창업사관학교 기본과정 입교생 모집 공고(제2026-60호)", url: ACADEMY_NOTICE_URL },
      { label: "중소벤처기업진흥공단, 정책자금 신청일정", url: KOSMES_SCHEDULE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00141-youth-startup-grant-types-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00141-youth-startup-grant-types-hero.jpg",
  paragraphs: [
    "'청년창업지원금'이라는 이름의 단일 사업은 없습니다. 청년 창업자가 찾는 돈은 정해진 비목에 쓰고 갚지 않는 사업화 자금과, 나중에 갚아야 하는 정책자금 융자 두 갈래로 나뉩니다.",
    "대표적인 네 사업 가운데 만 39세 이하 나이 조건이 붙는 곳은 청년창업사관학교와 청년전용창업자금 두 곳뿐입니다. 그래서 나이보다 받는 돈인지 갚는 돈인지, 사업자등록이 있는지부터 나누면 신청할 곳이 좁혀집니다.",
    "청년전용창업자금은 2027년 공고가 나와 1월 4일부터 예산 소진 시까지 신청을 받습니다. 운전자금 2억 원·시설자금 10억 원 이내(제조업·중점지원분야 3억 원·15억 원), 연 2.5% 고정금리입니다.",
    "받는 돈 세 사업은 2027년 1월(초기창업패키지), 2~3월(모두의 창업), 3월(청년창업사관학교)에 공고가 나올 예정입니다. 초기창업패키지와 청년창업사관학교는 함께 신청할 수 있었지만 협약은 한 곳만 맺습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>'청년창업지원금'이라는 이름의 사업 하나가 따로 있지는 않습니다.</p>
  <p>청년 창업자가 찾는 돈은 크게 두 갈래입니다. 정해진 비목에 쓰면 갚지 않는 <strong>사업화 자금</strong>과, 대출이라 나중에 갚아야 하는 <strong>정책자금 융자</strong>입니다.</p>
  <p>대표적인 네 사업 가운데 만 39세 이하 나이 조건이 붙는 곳은 청년창업사관학교와 청년전용창업자금 두 곳뿐입니다.</p>
  <p>먼저 받는 돈인지 갚는 돈인지, 지금 사업자등록이 있는지부터 나누면 신청할 곳이 좁혀집니다.</p>
  <p>대출인 청년전용창업자금은 2027년 공고가 나와 <strong>1월 4일부터 신청</strong>을 받습니다. 받는 돈 세 사업은 2027년 1~3월 공고 예정이라 조건과 금액을 2026년 공고 기준으로 적었습니다.</p>

  <h2>네 사업을 한 표에 놓으면</h2>
  <table>
    <thead>
      <tr>
        <th>사업(돈의 성격)</th>
        <th>나이</th>
        <th>사업자·업력</th>
        <th>금액</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업</a>(받는 돈)</td>
        <td>제한 없음</td>
        <td>사업자등록 전, 또는 창업 7년 이내 다른 업종 창업</td>
        <td>1라운드 200만 원, 2라운드 최대 2천만~3천만 원</td>
      </tr>
      <tr>
        <td><a href="${EARLY_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">초기창업패키지</a>(받는 돈)</td>
        <td>제한 없음</td>
        <td>창업 3년 이내</td>
        <td>최대 1억 원(평균 5천만 원), 자기부담 10~30% 이상</td>
      </tr>
      <tr>
        <td><a href="${ACADEMY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">청년창업사관학교</a>(받는 돈)</td>
        <td>39세 이하</td>
        <td>예비창업자·창업 3년 이내(경험창업자 7년 이내)</td>
        <td>최대 1억 원(평균 7천만 원), 자기부담 30% 이상</td>
      </tr>
      <tr>
        <td><a href="${POLICY_FUND_2027_URL}" target="_blank" rel="noopener noreferrer">청년전용창업자금</a>(갚는 돈)</td>
        <td>대표자 만 39세 이하</td>
        <td>업력 7년 미만 또는 창업 예정</td>
        <td>운전 2억·시설 10억(제조·중점 3억·15억), 연 2.5% 고정</td>
      </tr>
    </tbody>
  </table>
  <p>나이와 창업일은 모집공고의 기준일로 셉니다. 2026년에는 초기창업패키지가 2023년 1월 23일~2026년 1월 22일 창업 기업을, 청년창업사관학교가 1986년 1월 31일 이후 출생 대표를 받았습니다.</p>
  <p>2027년 통합공고에는 청년창업사관학교 대상에 창업 7년 이내 딥테크 기업도 들어 있습니다.</p>

  <h2>받는 돈은 얼마까지 지원하나요?</h2>
  <p>사업화 자금은 갚지 않는 대신 시제품 제작·마케팅·직원 인건비 등 정해진 비목에만 씁니다.</p>

  <h3>모두의 창업(2026년 2차 공고)</h3>
  <p>1라운드에 뽑히면 창업활동자금 200만 원을 받았습니다. 2라운드는 일반·기술트랙 최대 2천만 원, 로컬트랙 최대 3천만 원까지 지원했습니다.</p>

  <h3>초기창업패키지(일반형)</h3>
  <p>평균 5천만 원, 최대 1억 원입니다. 본점 지역에 따라 총사업비의 10~30% 이상을 직접 부담합니다.</p>
  <p>서울처럼 지방우대 지역이 아니면 30% 이상이며, 그중 현금이 총사업비의 10% 이상이어야 했습니다.</p>

  <h3>청년창업사관학교</h3>
  <p>평균 7천만 원, 최대 1억 원이며 총사업비 30% 이상을 자부담합니다. 현금 10% 이상을 넣고 나머지는 대표·참여 직원 인건비 같은 현물로 채울 수 있습니다.</p>
  <p>정부지원금 7천만 원이면 총사업비 1억 원 이상, 현금 1천만 원 이상이 필요합니다. 납부 방식은 <a href="/blog_detail/youth-startup-academy-eligibility">청년창업사관학교 자격</a>, 정산은 <a href="/blog_detail/grant-budget-settlement">사업비 정산</a> 글에서 보세요.</p>

  <h2>청년전용창업자금은 누가 빌릴 수 있나요?</h2>
  <p><a href="${POLICY_FUND_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 공고</a> 기준 <strong>대표자 만 39세 이하·업력 7년 미만</strong>(창업 예정 포함)이면 신청할 수 있습니다.</p>
  <p>2027년 1월 4일부터 예산 소진 시까지 접수합니다. 지역별 상담 일정은 <a href="${KOSMES_SCHEDULE_URL}" target="_blank" rel="noopener noreferrer">중진공 신청일정</a>에서 확인하고 가까운 지역본부·지부에 문의하세요.</p>
  <p>한도는 운전자금 2억 원·시설자금 10억 원 이내(제조업·중점지원분야 3억 원·15억 원), 금리는 연 2.5% 고정입니다.</p>
  <p>상환 기간은 운전자금 6년(거치 3년), 시설자금 10년(거치 담보 4년·신용 3년) 이내입니다. 운전자금은 사업계획서 심의위원회 평가, 시설자금은 기업평가로 결정합니다.</p>
  <p>소상공인(광업·제조·건설·운수업 10명 미만, 그 외 5명 미만)은 원칙 제외지만 제조업·중점지원분야라면 신청할 수 있습니다. 대안은 <a href="/blog_detail/startup-loan-conditions">창업자금 대출 조건</a> 글을 보세요.</p>

  <h2>두 사업에 함께 신청해도 되나요?</h2>
  <p>2026년 초기창업패키지와 청년창업사관학교는 함께 신청할 수 있었지만 협약은 한 곳만 가능했습니다. 한 곳과 협약한 이력이 있으면 뒤에도 다른 곳에 신청할 수 없었습니다.</p>
  <p>최종 선정 뒤 '협약체결확약서'를 내면 먼저 신청한 다른 사업 심사에서 빠집니다. 모두의 창업도 같은 해 중기부 창업사업화 지원사업을 수행 중이면 불가했습니다.</p>
  <p>2027년 공고는 초기창업패키지 1월, 모두의 창업 2~3월, 청년창업사관학교 3월 예정입니다. 자부담 현금과 교육 의무를 비교해 우선순위를 정해 두세요.</p>
  <p>융자는 확약서 규칙과 별개입니다. 사업화 자금과 대출을 함께 쓸 계획이라면 순서를 중진공 지역본부에 먼저 확인하세요.</p>

  <h2>내 상황에서는 어디부터 볼까요?</h2>

  <h3>사업자등록 전이라면</h3>
  <p><a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업</a>(2~3월 예정)을 먼저 보세요. 만 39세 이하라면 3월 예정인 청년창업사관학교도 후보입니다(2026년 기준 예비창업자 가능, 협약 전 사업자등록 필수).</p>

  <h3>창업 3년 이내라면</h3>
  <p>1월 예정인 초기창업패키지를 먼저 챙기고, 만 39세 이하면 3월 청년창업사관학교를 함께 보세요.</p>

  <h3>저금리 대출이 필요하다면</h3>
  <p>만 39세 이하는 1월 4일부터 열리는 청년전용창업자금을, 나이가 넘었다면 나이 제한이 없는 중진공 창업기업지원융자(일반, 업력 7년 미만)를 확인하세요.</p>

  <h2>만 34세, 2025년 5월 개업한 1인 대표 예시</h2>
  <p>온라인 교육 콘텐츠를 파는 개인사업자를 2025년 5월에 혼자 연 만 34세 대표라고 해 보겠습니다.</p>
  <ul>
    <li>초기창업패키지(1월 공고)와 청년창업사관학교(3월 공고, 2026년 기준 1곳 선택)의 2026년 나이·업력 기준에 맞으며, 2027년 공고와 제외 조건은 별도 확인해야 합니다.</li>
    <li>모두의 창업은 이미 사업자가 있어 다른 업종으로 새로 창업할 때 해당합니다.</li>
    <li>청년전용창업자금은 직원이 없는 소상공인이라 중점지원분야 여부(중진공 판단)를 따져야 하며, 교과·입시 교육은 융자제외 업종입니다.</li>
  </ul>
  <p>1월 초기창업패키지부터 준비하면 그 사업계획서를 3월 청년창업사관학교에도 고쳐 쓸 수 있습니다. 업력 계산은 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준</a> 글에서 확인하세요.</p>

  <div class="dh-note">
    <p><strong>2027년 공고 확인 상황(2026년 12월 29일)</strong></p>
    <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 중소벤처기업부의 예비창업패키지는 없습니다. 사업자등록 전이라면 모두의 창업을 먼저 보세요.</p>
    <p>사업별 모집공고는 <a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup 모집중 공고</a>에 올라오며 예정보다 늦어질 수 있습니다. 2027년 금액과 자기부담 비율은 새 모집공고로 확인하세요.</p>
  </div>

  <div class="dh-cta">
    <p>초기창업패키지와 청년창업사관학교는 신청할 때 사업계획서를 내고, 청년전용창업자금도 운전자금은 사업계획서를 평가합니다. 독스헌트에 아이템 정보와 지원할 공고를 넣으면 공고 양식에 맞춘 초안을 먼저 받아 볼 수 있습니다. 두 사업을 같이 준비한다면 같은 정보로 양식만 바꿔 만들 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=youth-startup-grant-types&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)(2026.12.23 확인)</a></li>
      <li><a href="${POLICY_FUND_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)(2026.12.29 확인)</a></li>
      <li><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)(2026.12.29 확인)</a></li>
      <li><a href="${EARLY_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호)(2026.12.29 확인)</a></li>
      <li><a href="${ACADEMY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 창업성공패키지 청년창업사관학교 기본과정 입교생 모집 공고(제2026-60호)(2026.12.29 확인)</a></li>
      <li><a href="${KOSMES_SCHEDULE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업진흥공단, 정책자금 신청일정(2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
