import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const KSTARTUP_ONGOING_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const SVC_SEOUL_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=178802";
const SONGPA_ICT_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179824";
const GYEONGGI_WOMEN_BI_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179839";
const INCHEON_ONE_PERSON_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179748";
const KONGJU_BI_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179819";
const EARLY_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const PORTALS_POST = "/blog_detail/1780626861627x947397884088036900";

export const post06 = {
  page: 1,
  index: 6,
  slug: "k-startup-application-guide",
  sourceUrl: "https://docshunt.ai/blog_detail/k-startup-application-guide",
  title: "K-Startup 사업공고, 위쪽 요약 칸만 보고 신청해도 될까",
  titleLines: ["K-Startup 사업공고,", "위쪽 요약 칸만 보고", "신청해도 될까"],
  titleLineBreaks: "always",
  description:
    "K-Startup 사업공고 상세 페이지의 요약 칸은 운영기관이 고른 태그라 본문 신청대상과 다를 때가 있습니다. 지원분야부터 제외대상, 제출서류, 접수 방식, 첨부 공고문까지 읽는 순서를 실제 공고로 정리했습니다.",
  seo: {
    mainKeyword: "K-Startup 사업공고",
    supportKeywords: ["K-Startup 공고 보는 법", "창업지원사업 공고 신청대상", "K-Startup 접수"],
    searchIntent:
      "K-Startup에서 찾은 사업공고 상세 페이지를 열었을 때 어떤 칸을 어떤 순서로 읽어야 내가 신청할 수 있는지, 무엇을 준비해 어디로 접수하는지 판단할 수 있는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.05.08",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.23",
    note: "상세 페이지의 칸 구성과 순서, 각 공고의 요약 태그·신청대상·제외대상·제출서류·접수 방식은 2026년 11월 23일 K-Startup에 게시된 다섯 건의 공고 상세 화면에서 확인했습니다. 첨부 공고문은 열어보지 않았습니다. 공고는 마감 후 모집마감 목록으로 옮겨지고 내용이 수정될 수 있습니다. K-Startup 직접 접수의 실명인증·기업인증, 마감 시각, 제출완료 절차는 접수가 끝난 2026년 초기창업패키지(일반형) 모집공고 첨부 공고문 기준입니다. 메모 예시는 이해를 돕기 위한 가상의 예시입니다.",
    sources: [
      { label: "K-Startup, 사업공고 모집중 목록", url: KSTARTUP_ONGOING_URL },
      { label: "K-Startup, 2026 SVC Seoul 멤버십(확장형) 모집공고", url: SVC_SEOUL_URL },
      { label: "K-Startup, 2027년 송파ICT청년창업지원센터 입주 모집 공고", url: SONGPA_ICT_URL },
      { label: "K-Startup, 2027년 상반기 경기도여성창업보육센터 입주기업 모집 공고", url: GYEONGGI_WOMEN_BI_URL },
      { label: "K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고(인천테크노파크)", url: INCHEON_ONE_PERSON_URL },
      { label: "K-Startup, 2026년 5차 국립공주대학교 창업보육센터 입주기업 모집 2차 연장공고", url: KONGJU_BI_URL },
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00006-k-startup-notice-reading-order-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00006-k-startup-notice-reading-order-hero.jpg",
  paragraphs: [
    "K-Startup 사업공고 상세 페이지 위쪽 요약 칸은 운영기관이 고른 태그여서 본문 신청대상·제외대상과 다를 수 있습니다. 요약 칸은 해당 없는 공고를 거르는 용도로만 씁니다.",
    "신청대상을 읽은 바로 아래 제외대상에서 직장 건강보험 가입자, 다른 공공 공간 입주 중, 창업 제외 업종, 체납 여부를 함께 확인해야 합니다.",
    "제출서류는 발급일 조건과 파일 형식부터 표시하고, 접수 바로가기가 K-Startup인지 운영기관 폼·홈페이지·이메일인지와 마감 시각을 따로 메모합니다.",
    "상세 페이지는 요약본이므로 평가 항목·가점·세부 요건은 첨부 공고문을 최종 기준으로 확인해야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>K-Startup 사업공고</strong> 위쪽 요약 칸만 보고 신청 여부를 정하면 낭패를 볼 수 있습니다.</p>
  <p>지원분야·지역·창업업력 칸은 운영기관이 정해진 보기에서 고른 태그일 뿐, 실제 자격은 본문의 <strong>신청대상과 제외대상</strong>, 그리고 첨부 공고문이 정합니다.</p>
  <p>2026년 11월 23일 K-Startup에 올라온 <a href="${SVC_SEOUL_URL}" target="_blank" rel="noopener noreferrer">2026 SVC Seoul 멤버십(확장형) 공고</a>는 창업업력에 '예비창업자'가 적혀 있었지만, 본문에서는 예비창업자 중에서도 <strong>2026년 예비창업패키지나 재도전성공패키지 협약자만</strong> 신청할 수 있다고 제한했습니다.</p>
  <p>어느 사이트에서 공고를 찾는지는 <a href="${PORTALS_POST}">정부지원사업 공고 찾는 곳 글</a>을 참고하시고, 공고 상세 페이지를 위에서 아래로 읽는 순서부터 짚어 보겠습니다.</p>

  <h2>상세 페이지 6단 구성</h2>
  <p>K-Startup 공고 상세 페이지는 내용은 달라도 칸 순서가 같습니다.</p>
  <ol>
    <li>요약 칸(지원분야, 대상연령, 기관구분, 담당부서, 지역, 접수기간, 주관기관명, 대상, 창업업력, 연락처)</li>
    <li>신청방법 및 대상(신청기간·시각, 접수 바로가기, 신청대상, 제외대상)</li>
    <li>제출서류</li>
    <li>선정절차 및 평가방법</li>
    <li>모집개요와 지원내용(모집 규모, 기간, 비용, 지원 항목)</li>
    <li>문의처와 첨부파일(공고문, 신청서 양식)</li>
  </ol>
  <p>이 순서대로 내려가되 2번의 신청대상과 제외대상을 한 묶음으로 읽어야 헛수고를 줄일 수 있습니다.</p>

  <h2>요약 칸은 '아닌 공고'만 거르는 용도</h2>
  <p>지역이 내 시·도도 '전국'도 아니거나, 대상연령이나 지원분야가 맞지 않으면 요약 칸에서 바로 닫으면 됩니다.</p>
  <p>반대로 요약 칸이 맞는다고 신청이 되는 건 아닙니다. 2026년 11월 23일 확인한 공고에서도 요약과 본문이 이렇게 갈렸습니다.</p>
  <table>
    <thead>
      <tr>
        <th>공고</th>
        <th>요약 칸</th>
        <th>본문에서 더 좁혀진 조건</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="${SVC_SEOUL_URL}" target="_blank" rel="noopener noreferrer">SVC Seoul 멤버십(확장형)</a></td>
        <td>창업업력: 예비창업자, 7년미만, 10년미만</td>
        <td>예비창업자는 2026년 예비창업패키지·재도전성공패키지 협약자만. 10년은 신산업창업 분야 기업만.</td>
      </tr>
      <tr>
        <td><a href="${SONGPA_ICT_URL}" target="_blank" rel="noopener noreferrer">송파ICT청년창업지원센터</a></td>
        <td>창업업력: 예비창업자~3년미만, 대상연령: 만 20~39세</td>
        <td>공고일 기준 만 39세 이하. 기창업자는 입주 후 1개월 내 사업장 이전, 예비창업자는 3개월 내 센터를 사업장으로 등록.</td>
      </tr>
      <tr>
        <td><a href="${KONGJU_BI_URL}" target="_blank" rel="noopener noreferrer">국립공주대학교 창업보육센터</a></td>
        <td>창업업력: 예비창업자, 7년미만</td>
        <td>기창업자는 기술집약형 업종, 입주 확정 시 3개월 내 본점 이전.</td>
      </tr>
    </tbody>
  </table>
  <p>반대로 요약 칸이 본문보다 좁은 공고도 있습니다. <a href="${GYEONGGI_WOMEN_BI_URL}" target="_blank" rel="noopener noreferrer">경기도여성창업보육센터 공고</a>는 창업업력에 '3년미만'만 적혀 있었지만 본문 신청대상에는 경기도 주소 여성 예비창업자도 들어 있었습니다.</p>

  <h2>신청대상 바로 아래 제외대상 읽기</h2>
  <p>신청대상에 맞아도 제외대상에서 빠지는 경우가 많습니다. 자주 나오는 걸림돌은 세 가지입니다.</p>

  <h3>직장 건강보험 가입자와 중복 지원</h3>
  <p><a href="${INCHEON_ONE_PERSON_URL}" target="_blank" rel="noopener noreferrer">인천 1인 창조기업 지원센터 공고</a>는 건강보험자격득실확인서상 직장가입자를 제외했습니다. 재직 중 창업을 준비한다면 여기서 걸립니다.</p>
  <p>송파 공고는 공고일 현재 다른 지자체·공공기관에서 사무공간 같은 유사 창업지원을 받고 있으면 제외하되, 입주 전 종료나 중도 포기 시에는 신청을 허용했습니다.</p>

  <h3>업종과 체납 규제</h3>
  <p>「중소기업창업 지원법 시행령」 제4조의 창업 제외 업종, 채무불이행, 국세·지방세 체납 규제는 여러 공고에 공통으로 들어 있습니다.</p>

  <h2>제출서류는 발급 조건부터 표시하기</h2>
  <p>서류 이름보다 괄호 안 발급일과 제출 형식을 먼저 확인하세요.</p>
  <p>송파 공고는 4대보험 가입자명부(3개월 이내 발급), 부가가치세 과세표준증명(2025.1~2026.3분기), 사업자등록증 PDF를 '기업명_대표자명' zip 파일 하나로 묶어 올리라고 했습니다.</p>
  <p>인천 공고는 4대보험 가입자명부와 건강보험자격득실확인서를 2026년 11월 이후 발급분으로 제한했고, 예비창업자는 사업자등록증 대신 사실증명원을 내도록 했습니다.</p>
  <p>공주대 공고는 지정 발표자료 양식을 K-Startup이 아니라 산학협력단 홈페이지에서 내려받도록 안내했습니다. '해당시'와 기한 붙은 서류를 먼저 체크해 두세요.</p>

  <h2>접수 바로가기와 마감 시각 확인</h2>
  <p>K-Startup에 올라온 공고라도 접수 창구와 마감 시각(15시~23시)이 제각각입니다.</p>
  <ul>
    <li>K-Startup 사업신청 — SVC Seoul 멤버십(확장형), 2026.12.11 17:00 마감</li>
    <li>운영기관 온라인 폼 — 송파ICT청년창업지원센터, 2026.12.13 23:00 마감</li>
    <li>이메일 접수 — 인천 1인 창조기업(2026.12.04 18:00), 공주대 창업보육센터(2026.12.08 18:00)</li>
    <li>운영기관 홈페이지 — 경기도여성창업보육센터, 2026.12.04 15:00 마감</li>
  </ul>
  <p>K-Startup 직접 접수 사업은 준비가 더 듭니다. <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형) 공고</a>는 실명인증과 기업인증(개인사업자는 공동·금융인증서, SCI기업실명인증, 국세청 사업자 확인 중 하나)을 요구했습니다.</p>
  <p>접수는 16시 정각에 마감됐고 마감 2~3일 전 신청을 권했습니다. '제출완료' 버튼과 임시저장의 차이는 <a href="/blog_detail/k-startup-business-plan-submission-complete">K-Startup 사업계획서 제출 글</a>에서 확인하세요.</p>

  <h2>평가 방법은 첨부 공고문이 최종 기준</h2>
  <p>상세 페이지의 '선정절차 및 평가방법'은 송파 공고 "서면심사, 대면심사"처럼 한 줄뿐인 경우가 많습니다. SVC Seoul도 요건검토 뒤 가입 안내라고만 적었습니다.</p>
  <p>마지막으로 첨부파일의 '공고문'을 열어 평가 항목, 가점, 일정을 확인하고 신청서·사업계획서 양식도 함께 내려받으세요.</p>
  <p>상세 페이지와 첨부 공고문이 다르면 공고문과 운영기관 안내를 따르는 편이 안전합니다.</p>

  <h2>공고 하나당 남길 메모 다섯 줄</h2>
  <p>공고를 다 읽었다면 다섯 가지만 한 장에 적어 두세요. 신청대상 충족 근거(예: 개업일 2025.3.10, 업력 1년 8개월), 제외대상 점검(직장가입자·중복 입주 여부), 기한 붙은 서류, 접수 방식과 마감 시각, 첨부 공고문의 평가 항목과 지정 양식 여부입니다.</p>
  <p>업력 계산이 애매하다면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>에서 개업일과 법인 전환 사례를 먼저 확인하세요.</p>

  <div class="dh-cta">
    <p>공고문을 다 읽었다면 남은 일은 그 공고의 양식과 평가 항목에 맞춘 사업계획서입니다. 독스헌트에 공고문을 넣으면 신청대상과 평가 항목에 맞춰 사업계획서 초안을 정리할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=k-startup-application-guide&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 사업공고 모집중 목록 (2026.11.23 확인)</a></li>
      <li><a href="${SVC_SEOUL_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026 SVC Seoul 멤버십(확장형) 모집공고 (2026.11.23 확인)</a></li>
      <li><a href="${SONGPA_ICT_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 송파ICT청년창업지원센터 입주 모집 공고 (2026.11.23 확인)</a></li>
      <li><a href="${GYEONGGI_WOMEN_BI_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 상반기 경기도여성창업보육센터 입주기업 모집 공고 (2026.11.23 확인)</a></li>
      <li><a href="${INCHEON_ONE_PERSON_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고(인천테크노파크) (2026.11.23 확인)</a></li>
      <li><a href="${KONGJU_BI_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 5차 국립공주대학교 창업보육센터 입주기업 모집 2차 연장공고 (2026.11.23 확인)</a></li>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고 (2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
