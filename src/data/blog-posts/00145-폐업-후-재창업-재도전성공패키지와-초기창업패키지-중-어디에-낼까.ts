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
  modifiedDate: "2027.01.01",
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
    "폐업 후 재창업했을 때 어디에 낼 수 있는지는 새 사업자 업력과 같은 업종 여부에 달려 있습니다. 재도전성공패키지는 7년 이내면 같은 업종도 가능하고, 초기창업패키지는 3년 이내에 같은 업종 개인사업자라면 폐업 후 1년이 지나야 합니다.",
    "2026년 9월 1일 시행된 중소기업창업 지원법 시행령이 같은 업종 재창업 기준을 3년(부도·파산 2년)에서 1년으로 줄였습니다.",
    "2026년 기준 두 사업 모두 지원금은 최대 1억 원이지만, 1억 원 기준 현금 자부담은 재도전성공패키지가 667만 원 이상, 서울 초기창업패키지 기업이 1,429만 원 이상이었습니다.",
    "2027년 모집공고는 두 사업 모두 1월 예정이며 재도전성공패키지 담당이 중진공으로 바뀝니다. 공고가 나오면 자격과 중복 신청 조항을 다시 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>폐업 후 재창업했을 때 어디에 낼 수 있는지는 새 사업자 업력과 같은 업종 여부에 달려 있습니다.</p>
  <p><strong>재도전성공패키지</strong>는 7년 이내면 같은 업종이어도 신청할 수 있습니다. <strong>초기창업패키지</strong>는 3년 이내여야 하고, 같은 업종 개인사업자라면 폐업 뒤 1년이 지나 개업했어야 합니다.</p>
  <p>2027년 공고는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">통합공고</a>에 1월 예정으로 올라 있고 아직 나오지 않았습니다. 아래 조건과 금액은 2026년 공고 기준이며 '폐업 후 1년'만 2026년 9월 시행령을 따랐습니다.</p>

  <h2>내 상황에서는 어디에 낼 수 있나요?</h2>
  <p>3년과 7년은 새 사업자의 개업일(법인은 설립등기일)부터 공고일까지로 셉니다. 세금 체납·채무불이행이 있으면 공고 예외에 해당해야 신청할 수 있습니다.</p>

  <h3>개인사업자를 폐업하고 다시 연 경우</h3>
  <p><strong>다른 업종</strong>이거나 <strong>폐업 1년 이상 뒤 같은 업종</strong>으로 열었다면 두 사업 모두 검토할 수 있습니다(재도전 7년·초창패 3년 이내).</p>
  <p>업종은 <a href="/blog_detail/business-registration-industry-code">표준산업분류 5자리 코드</a>가 모두 같을 때 같은 업종으로 봅니다.</p>
  <p><strong>1년 안에 같은 업종</strong>으로 열었다면 재도전성공패키지만 가능합니다. 단, <a href="${IN_DEPTH_EVALUATION_URL}" target="_blank" rel="noopener noreferrer">재도전응원본부</a>(rechallenge.or.kr) 성실경영 심층평가를 통과해 '성실경영실패자'가 되면 예외로 열립니다.</p>
  <p>2026년 12월 심층평가 신청분은 서류 통과 후 2027년 심사위원회에서 다루므로 1월 공고 전에 끝나지 않을 수 있습니다.</p>

  <h3>법인을 폐업했거나 포괄양수도로 전환한 경우</h3>
  <p>옛 회사가 법인이었다면 폐업 신고만으로는 부족합니다. 2026년 2월 재도전성공패키지는 등기부상 해산(해산간주 포함)·임원 말소나 파산선고가 확인돼야 인정했습니다.</p>
  <p>4월 추경 공고는 기준이 더 엄격했으니 <a href="/guides/restart-success-package#closure">재도전성공패키지 안내의 폐업 인정 표</a>를 함께 보세요.</p>
  <p>옛 법인을 해산하지 않고 새 법인을 세웠다면 초기창업패키지는 지분을 봅니다. 본인·친족 지분이 양 법인 각 50%를 넘거나, 옛 법인·임원의 새 법인 지분이 50%를 넘으면 불가합니다.</p>
  <p><strong>포괄양수도</strong>로 법인 전환만 했다면 재도전성공패키지에서 폐업·재창업으로 인정되지 않습니다. 초기창업패키지 3년도 최초 개인사업자 개업일부터 셉니다.</p>

  <h3>순서가 바뀌었거나 새 사업자가 없다면</h3>
  <p>새 사업자를 낸 뒤에 옛 사업자를 닫았다면 그 폐업으로는 재도전성공패키지에 신청할 수 없습니다(신청기업 개업 전 다른 인정 가능한 폐업 이력도 없다면 불가). 초기창업패키지는 업종이 다르고 공고일까지 닫았다면 가능하며, 3년은 새 개업일부터 셉니다.</p>
  <p>새 사업자가 아직 없다면 초기창업패키지는 불가합니다. 재도전성공패키지는 2027년 통합공고에 '7년 이내 재창업자'로만 적혀 있어 새 공고와 재도전성공학교(4월 예정)를 함께 보세요.</p>
  <p>창업 여부가 애매하면 <a href="/blog_detail/startup-company-confirmation-certificate">창업기업확인서</a>를 미리 신청하세요(2026년 공고 기준 약 3주 소요).</p>

  <h2>예전 선정 이력과 '폐업 후 1년' 기준</h2>
  <p>2026년 재도전성공패키지는 과거 재도전 협약 이력이 있으면 제외됐습니다. 초기창업패키지는 아래 사업 협약 이력이 있으면 불가했고, 중도 포기 협약도 포함됐습니다.</p>
  <ul>
    <li>초기창업패키지(실험실특화형 포함)와 청년·글로벌창업사관학교</li>
    <li>창업도약패키지(2019~2020 창구·2020 마중/정글/엔업·2017~2021 성장촉진만 받은 경우 예외)</li>
    <li>창업중심대학(초기·도약기·레전드50+·실험실·딥테크특화, 예비창업자 제외)</li>
    <li>예비창업패키지 등 중기부 창업사업화 지원사업 합산 3회 이상 협약</li>
  </ul>
  <p>한편 2026년 9월 1일 시행된 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">중소기업창업 지원법 시행령</a>은 같은 업종 재창업 기준을 3년(부도·파산 2년)에서 <strong>1년</strong>으로 줄였습니다.</p>
  <p>시행 전 개업했어도 재창업 7년 미만이면 1년 기준을 따르며, 2027년 공고 기준표 반영 여부는 확인이 필요합니다.</p>
  <p>예를 들어 2025년 3월 10일 카페를 닫고 2026년 6월 1일 같은 업종으로 열었다면 1년이 넘어 둘 다 검토할 수 있습니다. 2025년 10월 1일에 열었다면 7개월 미만이라 재도전성공패키지만 해당합니다.</p>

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
        <td>본점 소재지별 10~30% 이상</td>
      </tr>
      <tr>
        <td>지원금 1억 원 시 현금</td>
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
        <td>폐업 원인 분석('문제인식') 서류 35점 + 성실경영평가(분식회계·고의부도·부당해고 확인)</td>
        <td>양식에 폐업 항목 없음</td>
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
  <p>낼 현금이 적고 폐업 원인을 당시 매출·비용으로 설명할 수 있다면 <strong>재도전성공패키지</strong>가 유리합니다.</p>
  <p>초기창업패키지는 특별지원 지역(자부담 10% 이상·현물 가능)을 빼면 어디서나 총사업비 10% 이상을 현금으로 내야 했습니다.</p>
  <p>지금 제품과 고객으로 보여 줄 게 많거나 특별지원 지역이라면 <strong>초기창업패키지</strong>를 먼저 보세요.</p>
  <p>재창업 3년이 다 되어 간다면 둘 다 준비하세요. 재도전성공패키지도 2026년 선정 규모의 80% 내외를 예비·3년 이내에서 우선 뽑았습니다.</p>

  <h2>둘 다 신청해도 협약은 한 곳만 맺습니다</h2>
  <p>2026년에는 최종 선정 뒤 <strong>협약체결확약서를 먼저 낸 사업 하나</strong>만 수행할 수 있었습니다. 확약서를 내면 창업진흥원의 다른 사업과 청년·글로벌창업사관학교 심사에서 제외됐습니다.</p>
  <p>당시 재도전성공패키지(3월 말)가 초기창업패키지(4월)보다 먼저 끝나 결과를 모르는 채 골라야 했습니다.</p>
  <p>2027년에는 재도전성공패키지 담당이 중소벤처기업진흥공단으로 바뀌므로 새 공고의 중복 신청 조항부터 확인하세요.</p>

  <h2>공고 전에 이 세 가지를 적어 두세요</h2>
  <ol>
    <li>옛 사업자의 폐업일(홈택스 폐업사실증명 확인)</li>
    <li>새 사업자의 개업일(법인은 등기부 설립등기일)</li>
    <li>두 사업자의 표준산업분류 5자리 코드</li>
  </ol>
  <p>방향을 정했다면 <a href="/guides/restart-success-package">재도전성공패키지 안내</a>나 <a href="/guides/early-startup-package">초기창업패키지 안내</a>로 이어 가세요. 사업자가 여러 개라면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준</a>부터 확인하세요.</p>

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
