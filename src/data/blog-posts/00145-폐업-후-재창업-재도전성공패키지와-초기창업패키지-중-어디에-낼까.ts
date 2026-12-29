import { FORM_DRAFT_NOTE, RESTART_SUCCESS_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const RESTART_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=175869";
const EARLY_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const STARTUP_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post145 = {
  page: 1,
  index: 1,
  slug: "restart-vs-early-startup-package",
  sourceUrl: "https://docshunt.ai/blog_detail/restart-vs-early-startup-package",
  title: "폐업 후 재창업, 재도전성공패키지와 초기창업패키지 중 어디에 낼까",
  titleLines: ["폐업 후 재창업,", "재도전성공패키지와", "초기창업패키지 중", "어디에 낼까"],
  titleLineBreaks: "always",
  description:
    "폐업 후 재창업했다면 7년 이내는 재도전성공패키지, 3년 이내이고 창업으로 인정되면 초기창업패키지도 신청할 수 있습니다. 같은 업종 1년 기준과 상황별 자격, 2026년 지원금·자부담·심사 차이를 표로 비교했습니다.",
  seo: {
    mainKeyword: "폐업 후 재창업",
    supportKeywords: ["재도전성공패키지", "초기창업패키지", "재창업 지원사업", "재도전성공패키지 자격"],
    searchIntent: "폐업한 뒤 다시 창업한 대표가 재도전성공패키지와 초기창업패키지 중 어느 쪽에 신청할 수 있고 어느 쪽이 맞는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.29",
  modifiedDate: "2026.12.29",
  verification: {
    date: "2026.12.29",
    note: "두 사업의 자격, 지원금, 자부담, 심사, 확약서 규칙은 2026년 재도전성공패키지 모집공고(제2026-87호)와 첨부 질의응답, 2026년 초기창업패키지(일반형) 모집공고(제2026-38호)와 첨부 양식 원문에서 확인했습니다. 같은 업종 재창업의 1년 기준은 2026년 9월 1일 시행된 「중소기업창업 지원법 시행령」 제2조와 부칙 제2조에서, 2027년 공고 예정 월과 지원 대상, 전문기관은 2027년 창업지원사업 통합공고(제2026-693호)에서 확인했습니다. 2027년 모집공고는 두 사업 모두 아직 나오지 않았습니다. 날짜 계산 예시는 가상 사례입니다.",
    sources: [
      {
        label: "K-Startup, 2026년도 재도전성공패키지 예비재창업자 및 재창업기업 모집공고(제2026-87호)와 첨부 양식·질의응답",
        url: RESTART_NOTICE_URL,
      },
      { label: "K-Startup, 2026년도 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호)와 첨부 양식", url: EARLY_NOTICE_URL },
      { label: "국가법령정보센터, 중소기업창업 지원법 시행령", url: STARTUP_DECREE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00145-restart-vs-early-startup-package-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00145-restart-vs-early-startup-package-hero.jpg",
  paragraphs: [
    "폐업 후 재창업했다면 새 사업자를 연 지 몇 년 됐는지와 예전과 같은 업종인지로 갈립니다. 재도전성공패키지는 7년 이내면 예전과 같은 업종이어도 신청할 수 있습니다. 초기창업패키지는 3년 이내여야 하고, 개인사업자를 닫고 같은 업종으로 다시 열었다면 폐업한 지 1년이 지나 개업했어야 합니다.",
    "개인사업자를 폐업하고 같은 업종으로 다시 열었다면 초기창업패키지는 폐업일부터 1년이 지났는지를 봅니다. 2026년 1월 공고는 3년(부도·파산은 2년)을 적었지만, 2026년 9월 1일 시행된 시행령이 이 기간을 1년으로 줄였습니다.",
    "2026년 기준 지원금은 두 사업 모두 최대 1억 원입니다. 지원금 1억 원에 필요한 현금은 재도전성공패키지가 667만 원 이상, 서울에 있는 초기창업패키지 기업이 1,429만 원 이상이었습니다. 재도전성공패키지는 서류평가에서 폐업 원인 분석을 봅니다.",
    "2027년 모집공고는 두 사업 모두 1월 예정이고 아직 나오지 않았습니다. 공고가 나오면 자격과 중복 신청 규칙을 다시 확인해야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>폐업 후 재창업했다면 새 사업자를 연 지 몇 년 됐는지와 예전과 같은 업종인지로 갈립니다. <strong>재도전성공패키지</strong>는 7년 이내면 예전과 같은 업종이어도 신청할 수 있습니다. <strong>초기창업패키지</strong>는 3년 이내여야 하고, 개인사업자를 닫고 같은 업종으로 다시 열었다면 폐업한 지 1년이 지나 개업했어야 합니다. 둘 다 해당하면 함께 신청하고 한 곳만 수행하는 것이 2026년 규칙이었습니다.</p>
  <p>아래 조건과 금액은 2026년 모집공고 기준이고, 같은 업종의 1년 기준만 2026년 9월에 바뀐 시행령을 따랐습니다. <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>는 두 사업의 모집공고를 1월로 예정했고, 본공고는 아직 나오지 않았습니다.</p>

  <h2>내 상황이면 어디에 낼 수 있나요?</h2>
  <p>3년과 7년은 모두 새 사업자의 개업일(법인은 설립등기일)부터 공고일까지로 셉니다.</p>
  <table>
    <thead>
      <tr>
        <th>내 상황</th>
        <th>재도전성공패키지</th>
        <th>초기창업패키지</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>개인사업자 폐업, <strong>1년 안에 같은 업종</strong>으로 개업</td>
        <td>7년 이내 가능</td>
        <td>불가(성실경영실패자로 인정받으면 예외)</td>
      </tr>
      <tr>
        <td>개인사업자 폐업, <strong>1년 이상 지나 같은 업종</strong>으로 개업</td>
        <td>7년 이내 가능</td>
        <td>3년 이내 가능(2026년 9월 바뀐 시행령 기준)</td>
      </tr>
      <tr>
        <td>개인사업자 폐업, <strong>다른 업종</strong>으로 개업</td>
        <td>7년 이내 가능</td>
        <td>3년 이내 가능</td>
      </tr>
      <tr>
        <td>폐업만 하고 새 사업자는 아직 없음</td>
        <td>2026년은 가능, 2027년은 공고 확인</td>
        <td>불가</td>
      </tr>
      <tr>
        <td>법인 폐업, 개인사업자로 개업</td>
        <td>7년 이내 가능, 옛 법인 등기 확인</td>
        <td>3년 이내 가능</td>
      </tr>
      <tr>
        <td>법인 폐업, 새 법인 설립</td>
        <td>7년 이내 가능, 옛 법인 등기 확인</td>
        <td>옛 법인을 해산했는지, 두 법인에서 내 쪽 지분(친족 등 포함)이 50%를 넘는지 확인</td>
      </tr>
    </tbody>
  </table>
  <p>업종은 <a href="/blog_detail/business-registration-industry-code">표준산업분류 5자리 코드</a>가 모두 같을 때 같은 업종으로 봅니다. 세금 체납이나 채무불이행이 있으면 두 사업 모두 예외 조건을 갖춰야 합니다.</p>
  <p><strong>예전에 지원사업에 선정된 적이 있다면</strong> 여기서도 갈립니다. 2026년 재도전성공패키지는 같은 사업으로 협약한 사람만 제외했습니다. 초기창업패키지는 초기창업패키지, 창업도약패키지, 청년·글로벌창업사관학교, 창업중심대학 가운데 하나라도 협약한 적이 있으면 제외했고, 예비창업패키지 등 중기부 창업사업화 지원사업에 세 번 이상 선정돼 협약한 경우도 제외했습니다.</p>
  <ul>
    <li><strong>옛 회사가 법인이었다면:</strong> 폐업 신고만으로는 부족합니다. 2026년 2월 공고는 등기부에서 해산(해산간주 포함)과 임원 말소, 또는 파산선고가 확인돼야 폐업으로 인정했습니다. 4월 추경 공고는 기준이 더 엄격했으니 <a href="/guides/restart-success-package#closure">인정되는 폐업 표</a>를 함께 보세요.</li>
    <li><strong>포괄양수도로 법인 전환만 했다면:</strong> 재도전성공패키지는 폐업과 재창업으로 보지 않습니다. 초기창업패키지의 3년도 처음 개인사업자 개업일부터 이어집니다.</li>
    <li><strong>새 사업자를 낸 뒤에 옛 사업자를 닫았다면:</strong> 그 폐업으로는 재도전성공패키지에 신청할 수 없습니다. 새 사업자를 내기 전에 폐업한 이력이 있어야 합니다. 초기창업패키지는 두 개인사업자의 업종이 다르고 옛 사업자를 공고일까지 닫았다면 신청할 수 있었습니다. 이때도 3년은 옛 사업자의 폐업일이 아니라 새 사업자의 개업일부터 셉니다.</li>
    <li><strong>아직 새 사업자를 내지 않았다면:</strong> 2027년 통합공고는 재도전성공패키지 대상을 '7년 이내 재창업자'로만 적었습니다. 예비 재창업자도 대상인 재도전성공학교(4월 공고 예정)를 함께 보세요.</li>
  </ul>
  <p>초기창업패키지는 서류평가를 통과하면 창업기업이 맞는지 증빙으로 확인했습니다. 내 경우가 애매하면 <a href="/blog_detail/startup-company-confirmation-certificate">창업기업확인서</a>를 미리 신청하세요. 2026년 공고는 발급에 약 3주가 걸린다고 안내했습니다.</p>

  <h2>같은 업종이면 '폐업 후 1년'을 확인하세요</h2>
  <p>2026년 1월 초기창업패키지 공고는 개인사업자를 폐업하고 3년(부도·파산은 2년)이 지나야 같은 업종 재창업을 창업으로 인정했습니다. 2026년 9월 1일 시행된 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a>은 이 기간을 <strong>1년</strong>으로 줄였습니다. 시행 전에 문을 연 회사도 재창업 7년이 안 됐으면 이 기준으로 봅니다. 2027년 공고가 기준표에 이를 어떻게 적을지는 본공고가 나와야 알 수 있습니다.</p>
  <p>가상으로 계산해 보겠습니다. 2025년 3월 10일에 개인 카페를 폐업한 대표가 2026년 6월 1일에 같은 업종으로 다시 열었다면 1년이 넘어 두 사업을 모두 볼 수 있습니다. 2025년 10월 1일에 열었다면 7개월이 채 안 돼 재도전성공패키지만 남습니다.</p>

  <h2>둘 다 된다면 현금과 심사 방식으로 고릅니다</h2>
  <table>
    <thead>
      <tr>
        <th>2026년 기준</th>
        <th>재도전성공패키지(2월 공고)</th>
        <th>초기창업패키지(일반형)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>지원금</td>
        <td>최대 1억 원, 평균 6,700만 원</td>
        <td>최대 1억 원, 평균 5,000만 원</td>
      </tr>
      <tr>
        <td>자부담(현금+현물)</td>
        <td>총사업비의 25% 이상</td>
        <td>본점 소재지에 따라 10~30% 이상</td>
      </tr>
      <tr>
        <td>지원금 1억 원일 때 현금</td>
        <td>667만 원 이상</td>
        <td>서울은 1,429만 원 이상</td>
      </tr>
      <tr>
        <td>선정 규모</td>
        <td>185개사 내외</td>
        <td>400개사 내외</td>
      </tr>
      <tr>
        <td>폐업을 보는 방식</td>
        <td>폐업 원인 분석이 든 '문제인식'이 서류 35점. 성실경영평가도 통과해야 함</td>
        <td>양식에 폐업을 묻는 칸 없음</td>
      </tr>
      <tr>
        <td>심사 순서</td>
        <td>서류 → 발표</td>
        <td>서류 → 심층 인터뷰 → 발표</td>
      </tr>
      <tr>
        <td>사업계획서 분량</td>
        <td>7쪽 이내</td>
        <td>15쪽 내외</td>
      </tr>
    </tbody>
  </table>
  <ul>
    <li><strong>재도전성공패키지가 맞는 경우:</strong> 당장 낼 현금이 적고, 왜 폐업했는지를 당시 매출과 비용으로 설명할 수 있습니다. 초기창업패키지는 특별지원 지역을 빼면 어디서나 총사업비의 10% 이상을 현금으로 내야 했습니다.</li>
    <li><strong>초기창업패키지가 맞는 경우:</strong> 본점이 자부담 10%인 특별지원 지역에 있거나, 폐업 원인보다 지금 제품과 고객으로 보여 줄 것이 많습니다.</li>
    <li><strong>재창업 3년이 가까운 경우:</strong> 둘 다 준비하세요. 재도전성공패키지도 2026년에는 선정 규모의 80% 내외를 예비재창업자와 재창업 3년 이내 기업에서 우선 선정했습니다.</li>
  </ul>

  <h2>둘 다 선정되면 한 곳만 할 수 있습니다</h2>
  <p>2026년에는 최종 선정 뒤 <strong>협약체결확약서를 먼저 낸 사업 하나</strong>만 수행했습니다. 확약서를 내면 그전에 신청한 창업진흥원의 다른 창업사업화 지원사업과 청년·글로벌창업사관학교 심사에서도 빠졌습니다. 최종 선정은 재도전성공패키지가 3월 말, 초기창업패키지가 4월 예정이었으니, 재도전성공패키지에 확약서를 낼 때는 초기창업패키지 결과를 모르는 채로 정해야 했습니다.</p>
  <p>2027년에는 이 규칙이 그대로인지 아직 알 수 없습니다. 통합공고를 보면 초기창업패키지는 그대로 창업진흥원이 맡고, 재도전성공패키지는 중소벤처기업진흥공단으로 담당이 바뀌기 때문입니다. 본공고가 나오면 두 공고문에서 중복 신청 조항부터 찾아보세요.</p>

  <h2>공고 전에 이 세 가지를 적어 두세요</h2>
  <ol>
    <li>옛 사업자의 폐업일. 홈택스에서 폐업사실증명을 떼면 나옵니다.</li>
    <li>새 사업자의 개업일. 법인은 등기부의 설립등기일입니다.</li>
    <li>두 사업자의 표준산업분류 5자리 코드.</li>
  </ol>
  <p>재도전성공패키지로 정했다면 <a href="/guides/restart-success-package">재도전성공패키지 안내</a>에서 인정되는 폐업과 폐업 원인 작성 예시를 보세요. 초기창업패키지로 정했다면 <a href="/guides/early-startup-package">초기창업패키지 안내</a>에 지역별 자부담과 사업계획서 예시가 있습니다. 사업자가 여러 개라면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준</a>부터 확인하세요.</p>

  <div class="dh-cta">
    <p class="dh-cta-lead">2026년 재도전성공패키지 양식은 폐업 원인부터 묻습니다.</p>
    <a class="dh-cta-button" href="${RESTART_SUCCESS_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=restart-vs-early-startup-package&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 폐업 원인 쓰기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${RESTART_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년도 재도전성공패키지 예비재창업자 및 재창업기업 모집공고(제2026-87호) (2026.12.29 확인)</a></li>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년도 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호) (2026.12.29 확인)</a></li>
      <li><a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 시행령 (2026.9.1. 시행, 2026.12.29 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
