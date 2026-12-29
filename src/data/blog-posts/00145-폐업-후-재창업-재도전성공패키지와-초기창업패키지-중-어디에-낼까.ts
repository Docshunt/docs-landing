import { FORM_DRAFT_NOTE, RESTART_SUCCESS_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const RESTART_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=175869";
const EARLY_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const STARTUP_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const IN_DEPTH_EVALUATION_URL =
  "https://www.rechallenge.or.kr/planweb/board/view.9is?dataUid=2c9b80739f840ea001a237dfd4332445&boardUid=40288095586a64e001586c59efce00f7&contentUid=2c9b80739f840ea001a0ad35c75a26cb";
const INTEGRATED_2027_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do?schM=view&pbancSn=180009";

export const post145 = {
  page: 1,
  index: 1,
  slug: "restart-vs-early-startup-package",
  sourceUrl: "https://docshunt.ai/blog_detail/restart-vs-early-startup-package",
  title: "폐업 후 재창업, 재도전성공패키지와 초기창업패키지 중 어디에 낼까",
  titleLines: ["폐업 후 재창업,", "재도전성공패키지와", "초기창업패키지 중", "어디에 낼까"],
  titleLineBreaks: "always",
  description:
    "폐업 후 재창업했다면 새 사업자를 낸 지 7년 이내는 재도전성공패키지, 3년 이내이고 창업으로 인정되면 초기창업패키지도 신청할 수 있습니다. 같은 업종 1년 기준과 상황별 자격, 2026년 지원금·자부담·심사 차이를 표로 비교했습니다.",
  seo: {
    mainKeyword: "폐업 후 재창업",
    supportKeywords: ["재도전성공패키지", "초기창업패키지", "재창업 지원사업", "재창업 초기창업패키지"],
    searchIntent: "폐업한 뒤 다시 창업한 대표가 재도전성공패키지와 초기창업패키지 중 어느 쪽에 신청할 수 있고 어느 쪽이 맞는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.29",
  modifiedDate: "2026.12.29",
  verification: {
    date: "2026.12.29",
    note: "두 사업의 자격, 지원금, 자부담, 심사, 확약서 규칙은 2026년 재도전성공패키지 모집공고(제2026-87호)와 첨부 질의응답, 2026년 초기창업패키지(일반형) 모집공고(제2026-38호)와 첨부 양식 원문에서 확인했습니다. 같은 업종 재창업의 1년 기준은 2026년 9월 1일 시행된 「중소기업창업 지원법 시행령」 제2조와 부칙 제2조에서, 2026년 12월에 신청한 성실경영 심층평가를 언제 다루는지는 재도전응원본부의 12월 3일 공지에서, 2027년 공고 예정 월과 지원 대상, 전문기관은 2027년 창업지원사업 통합공고(제2026-693호)에서 확인했습니다. 2027년 모집공고는 두 사업 모두 아직 나오지 않았습니다. 날짜 계산 예시는 가상 사례입니다.",
    sources: [
      {
        label: "K-Startup, 2026년도 재도전성공패키지 예비재창업자 및 재창업기업 모집공고(제2026-87호)와 첨부 양식·질의응답",
        url: RESTART_NOTICE_URL,
      },
      { label: "K-Startup, 2026년도 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호)와 첨부 양식", url: EARLY_NOTICE_URL },
      { label: "국가법령정보센터, 중소기업창업 지원법 시행령", url: STARTUP_DECREE_URL },
      { label: "재도전응원본부, 2026년도 성실경영 심층평가 심사위원회 안건 상정 마감안내", url: IN_DEPTH_EVALUATION_URL },
      { label: "K-Startup, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00145-restart-vs-early-startup-package-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00145-restart-vs-early-startup-package-hero.jpg",
  paragraphs: [
    "폐업 후 재창업했을 때 어디에 낼 수 있는지는 새 사업자를 연 지 몇 년 됐는지, 예전과 같은 업종인지에 달려 있습니다. 재도전성공패키지는 7년 이내면 예전과 같은 업종이어도 신청할 수 있습니다. 초기창업패키지는 3년 이내여야 하고, 개인사업자를 닫고 같은 업종으로 다시 열었다면 폐업한 지 1년이 지나 개업했어야 합니다.",
    "개인사업자를 폐업하고 같은 업종으로 다시 열었다면 초기창업패키지는 폐업일부터 1년이 지났는지를 봅니다. 2026년 1월 공고는 3년(부도·파산은 2년)을 적었지만, 2026년 9월 1일 시행된 시행령이 이 기간을 1년으로 줄였습니다.",
    "2026년 기준 지원금은 두 사업 모두 최대 1억 원입니다. 지원금 1억 원에 필요한 현금은 재도전성공패키지가 667만 원 이상, 서울에 있는 초기창업패키지 기업이 1,429만 원 이상이었습니다. 재도전성공패키지는 서류평가에서 폐업 원인 분석을 봅니다.",
    "2027년 모집공고는 두 사업 모두 1월 예정이고 아직 나오지 않았습니다. 공고가 나오면 자격과 중복 신청 규칙을 다시 확인해야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>폐업 후 재창업했을 때 어디에 낼 수 있는지는 새 사업자를 연 지 몇 년 됐는지, 예전과 같은 업종인지에 달려 있습니다. <strong>재도전성공패키지</strong>는 7년 이내면 예전과 같은 업종이어도 신청할 수 있습니다. <strong>초기창업패키지</strong>는 3년 이내여야 하고, 개인사업자를 닫고 같은 업종으로 다시 열었다면 폐업한 지 1년이 지나 개업했어야 합니다. 둘 다 해당하면 2026년에는 함께 신청한 뒤 한 곳을 골라야 했습니다.</p>
  <p>아래 조건과 금액은 2026년 모집공고 기준입니다. 같은 업종 재창업의 '폐업 후 1년' 기준만 2026년 9월에 바뀐 시행령을 따랐습니다. 두 사업의 2027년 모집공고는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">통합공고</a>(한 해 지원사업 일정을 모은 공고)에 1월 예정으로 올라 있고, 아직 나오지 않았습니다.</p>

  <h2>내 상황에서는 어디에 낼 수 있나요?</h2>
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
        <td>불가. 재도전응원본부의 성실경영 심층평가를 같은 업종으로 통과해 '성실경영실패자'로 인정받으면 예외</td>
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
        <td>7년 이내 가능(옛 법인 등기는 아래 설명 참고)</td>
        <td>3년 이내 가능</td>
      </tr>
      <tr>
        <td>법인 폐업, 새 법인 설립</td>
        <td>7년 이내 가능(옛 법인 등기는 아래 설명 참고)</td>
        <td>3년 이내 가능. 단, 옛 법인을 해산하지 않았다면 지분에 따라 불가(아래 설명 참고)</td>
      </tr>
    </tbody>
  </table>
  <p>업종은 <a href="/blog_detail/business-registration-industry-code">표준산업분류 5자리 코드</a>가 모두 같을 때 같은 업종으로 봅니다. 세금 체납이나 채무불이행이 있으면 공고가 정한 예외에 해당해야 두 사업에 신청할 수 있습니다.</p>
  <p>성실경영 심층평가는 <a href="${IN_DEPTH_EVALUATION_URL}" target="_blank" rel="noopener noreferrer">재도전응원본부</a>(rechallenge.or.kr)에 신청합니다. 2026년 12월에 신청했다면 서류평가를 통과한 뒤 2027년 심사위원회에서 다룹니다. 일정이 아직 나오지 않아 1월 공고 전에 끝나지 않을 수 있습니다.</p>
  <p><strong>예전에 지원사업에 선정된 적이 있다면</strong> 그 이력도 확인하세요. 2026년 재도전성공패키지는 전에 재도전성공패키지로 협약한 적이 있으면 신청할 수 없었습니다. 초기창업패키지는 제외 범위가 더 넓었습니다. 아래 사업에 선정돼 협약한 적이 있으면 신청할 수 없었습니다. 두 사업 모두 중간에 그만둔 협약도 이력에 넣었습니다.</p>
  <ul>
    <li><strong>초기창업패키지:</strong> 실험실특화형도 포함합니다.</li>
    <li><strong>창업도약패키지:</strong> 글로벌기업 협업 프로그램(2019~2020년 창구, 2020년 마중·정글·엔업)이나 성장촉진 프로그램(2017~2021년)만 지원받았다면 신청할 수 있었습니다.</li>
    <li><strong>청년창업사관학교와 글로벌창업사관학교</strong></li>
    <li><strong>창업중심대학:</strong> 초기 창업기업, 도약기 창업기업, 레전드50+, 실험실특화형, 딥테크특화로 협약한 경우입니다. 예비창업자로 협약한 이력은 이 목록에 없었습니다.</li>
  </ul>
  <p>선정된 횟수도 따로 셉니다. 예비창업패키지와 창업중심대학을 비롯해 공고가 정한 중기부 창업사업화 지원사업에 모두 합쳐 세 번 이상 선정돼 협약했다면 초기창업패키지에 신청할 수 없었습니다.</p>
  <p>옛 회사의 형태와 폐업한 순서에 따라 달라지는 점도 있습니다.</p>
  <ul>
    <li><strong>옛 회사가 법인이었다면:</strong> 폐업 신고만으로는 부족합니다. 재도전성공패키지의 2026년 2월 공고는 법인 등기부에서 해산(해산간주 포함)과 임원 말소, 또는 파산선고가 확인돼야 폐업으로 인정했습니다. 4월에 추가로 모집한 추경 공고는 기준이 더 엄격했으니 <a href="/guides/restart-success-package#closure">재도전성공패키지 안내의 폐업 인정 표</a>를 함께 보세요.</li>
    <li><strong>옛 법인을 해산하지 않고 새 법인을 세웠다면:</strong> 초기창업패키지는 지분을 봅니다. 본인과 친족 등의 지분을 합쳐 옛 법인과 새 법인에서 각각 50%를 넘으면 신청할 수 없습니다. 옛 법인과 그 임원이 가진 새 법인 지분을 합쳐 50%를 넘어도 신청할 수 없습니다.</li>
    <li><strong>포괄양수도로 법인 전환만 했다면:</strong> 포괄양수도는 사업의 권리와 의무를 모두 넘기는 계약입니다. 이렇게 옮긴 것은 재도전성공패키지에서 폐업으로도, 재창업으로도 인정되지 않습니다. 초기창업패키지의 3년도 법인 설립일이 아니라 처음 개인사업자 개업일부터 셉니다.</li>
    <li><strong>새 사업자를 낸 뒤에 옛 사업자를 닫았다면:</strong> 그 폐업으로는 재도전성공패키지에 신청할 수 없습니다. 새 사업자를 내기 전에 폐업한 이력이 있어야 합니다. 초기창업패키지는 두 개인사업자의 업종이 다르고 옛 사업자를 공고일까지 닫았다면 신청할 수 있었습니다. 이때도 3년은 옛 사업자의 폐업일이 아니라 새 사업자의 개업일부터 셉니다.</li>
    <li><strong>아직 새 사업자를 내지 않았다면:</strong> 재도전성공패키지는 2026년에 예비 재창업자도 받았습니다. 2027년에도 받는지는 모집공고에서 확인해야 합니다. 통합공고가 대상을 '7년 이내 재창업자'로만 적었기 때문입니다. 예비 재창업자도 대상인 재도전성공학교(4월 공고 예정)를 함께 보세요.</li>
  </ul>
  <p>초기창업패키지는 서류평가를 통과하면 창업기업이 맞는지 증빙 서류로 확인했습니다. 내 경우가 애매하면 <a href="/blog_detail/startup-company-confirmation-certificate">창업기업확인서</a>를 미리 신청하세요. 2026년 공고는 발급에 약 3주가 걸린다고 안내했습니다.</p>

  <h2>같은 업종이면 '폐업 후 1년'을 확인하세요</h2>
  <p>2026년 1월 초기창업패키지 공고는 개인사업자를 폐업하고 3년(부도·파산은 2년)이 지나야 같은 업종 재창업을 창업으로 인정했습니다. 2026년 9월 1일 시행된 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a>은 이 기간을 <strong>1년</strong>으로 줄였습니다. 시행 전에 문을 연 회사도 재창업한 지 7년이 안 됐다면 이 1년 기준으로 창업인지 따집니다. 초기창업패키지의 3년 이내 조건은 따로 갖춰야 합니다. 2027년 모집공고의 창업 여부 기준표에 1년이 어떻게 반영될지는 아직 알 수 없습니다.</p>
  <p>가상의 사례로 날짜를 따져 보겠습니다. 2025년 3월 10일에 개인 카페를 폐업한 대표가 2026년 6월 1일에 같은 업종으로 다시 열었다면 폐업하고 1년이 넘어 두 사업 모두 신청을 검토할 수 있습니다. 2025년 10월 1일에 열었다면 7개월이 채 안 돼 재도전성공패키지만 검토할 수 있습니다.</p>

  <h2>둘 다 신청할 수 있다면 자부담과 심사 방식으로 고르세요</h2>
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
        <td>지원금 1억 원일 때 내가 낼 현금</td>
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
        <td>폐업 원인 분석이 들어가는 '문제인식' 항목이 서류평가 35점. 성실경영평가(예전 회사의 분식회계·고의부도·부당해고 확인)도 통과해야 함</td>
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
    <li><strong>재도전성공패키지가 맞는 경우:</strong> 당장 낼 현금이 적고, 왜 폐업했는지를 당시 매출과 비용으로 설명할 수 있는 경우입니다. 초기창업패키지는 공고가 정한 특별지원 지역을 빼면 어디서나 총사업비(지원금+자부담)의 10% 이상을 현금으로 내야 했습니다.</li>
    <li><strong>초기창업패키지가 맞는 경우:</strong> 폐업 원인보다 지금 제품과 고객으로 보여 줄 것이 많은 경우입니다. 본점이 특별지원 지역에 있어도 살펴보세요. 자부담이 총사업비의 10% 이상으로 가장 낮고, 현금 대신 현물로도 채울 수 있었습니다.</li>
    <li><strong>재창업한 지 3년이 다 되어 가는 경우:</strong> 둘 다 준비하세요. 재도전성공패키지도 2026년에는 선정 규모의 80% 내외를 예비재창업자와 재창업 3년 이내 기업에서 우선 선정했습니다.</li>
  </ul>

  <h2>둘 다 신청해도 협약은 한 곳만 맺습니다</h2>
  <p>2026년에는 최종 선정 뒤 <strong>협약체결확약서를 먼저 낸 사업 하나</strong>만 수행할 수 있었습니다. 확약서는 협약을 맺겠다고 약속하는 서류입니다. 이 서류를 내면 이미 신청해 심사받던 창업진흥원의 다른 창업사업화 지원사업과 청년·글로벌창업사관학교에서도 제외됐습니다. 최종 선정은 재도전성공패키지가 3월 말, 초기창업패키지가 4월 예정이었으니, 재도전성공패키지에 확약서를 낼 때는 초기창업패키지 결과를 모르는 채로 정해야 했습니다.</p>
  <p>2027년에는 이 규칙이 그대로인지 아직 알 수 없습니다. 통합공고를 보면 초기창업패키지는 그대로 창업진흥원이 맡고, 재도전성공패키지는 중소벤처기업진흥공단으로 담당이 바뀌기 때문입니다. 모집공고가 나오면 두 공고문에서 중복 신청 조항부터 찾아보세요.</p>

  <h2>공고 전에 이 세 가지를 적어 두세요</h2>
  <ol>
    <li>옛 사업자의 폐업일. 홈택스에서 폐업사실증명을 떼면 나옵니다.</li>
    <li>새 사업자의 개업일. 법인은 등기부의 설립등기일입니다.</li>
    <li>두 사업자의 표준산업분류 5자리 코드.</li>
  </ol>
  <p>재도전성공패키지로 정했다면 <a href="/guides/restart-success-package">재도전성공패키지 안내</a>에서 인정되는 폐업과 폐업 원인 작성 예시를 보세요. 초기창업패키지로 정했다면 <a href="/guides/early-startup-package">초기창업패키지 안내</a>에 지역별 자부담과 사업계획서 예시가 있습니다. 지금 있거나 닫은 사업자가 여러 개라면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준</a>부터 확인하세요.</p>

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
      <li><a href="${IN_DEPTH_EVALUATION_URL}" target="_blank" rel="noopener noreferrer">재도전응원본부, 2026년도 성실경영 심층평가 심사위원회 안건 상정 마감안내 (2026.12.29 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
