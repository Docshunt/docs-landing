import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const INTEGRATED_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1064201&cbIdx=86";
const PRE_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const BUDGET_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156775671";
const K_STARTUP_URL = "https://www.k-startup.go.kr/";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post18 = {
  page: 2,
  index: 8,
  slug: "2026-2",
  sourceUrl: "https://docshunt.ai/blog_detail/2026-2",
  title: "창업지원사업 통합공고 508개, 예비창업패키지에 떨어지면 올해는 끝일까요?",
  description:
    "2026년 창업지원사업 통합공고에는 111개 기관의 508개 사업이 실렸습니다. 예비창업패키지에서 떨어진 뒤 유형별로 다음 사업을 찾는 법과, 같은 해 중복 수행 제한 때문에 먼저 확인할 조건을 정리했습니다.",
  seo: {
    mainKeyword: "창업지원사업 통합공고",
    supportKeywords: ["2026 창업지원사업", "예비창업패키지 탈락", "창업지원사업 종류"],
    searchIntent:
      "예비창업패키지 같은 대표 사업에서 떨어진 뒤, 같은 해에 신청할 수 있는 다른 창업지원사업을 찾고 제한 조건을 확인하고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2025.12.23",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.23",
    note: "기관 수, 사업 수, 유형별 예산은 중소벤처기업부가 2025년 12월 19일 배포한 2026년 창업지원사업 통합공고 보도자료 첨부 파일에서 확인했습니다. 중복 수행 제한과 협약체결확약서 규정은 2026년 예비창업패키지 수정 공고(2차, 제2026-207호)에서 확인했습니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다. 이전 글의 마스터 플랜 기능과 환급 비율 안내는 현재 조건과 달라 삭제했습니다.",
    sources: [
      { label: "중소벤처기업부, 정부·지자체 2026년 창업지원에 3조 4,645억원 투입(보도자료)", url: INTEGRATED_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_STARTUP_NOTICE_URL },
      { label: "정책브리핑, 중소벤처기업부 재정운용전략 사전 브리핑", url: BUDGET_BRIEFING_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00018-startup-support-integrated-notice-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00018-startup-support-integrated-notice-hero.jpg",
  paragraphs: [
    "2026년 창업지원사업 통합공고에는 중앙부처 15개와 지자체 96개, 총 111개 기관의 508개 사업과 3조 4,645억 원의 예산이 실렸습니다.",
    "사업화 유형이 181개, 시설·공간·보육이 158개이고 지자체 사업만 420개입니다. 예비창업패키지 한 곳에서 떨어져도 같은 해 찾아볼 사업은 남아 있습니다.",
    "다만 같은 해 중앙정부·공공기관 창업사업화 지원사업 수행 중 신청 제한과 협약체결확약서 제출 시 다른 사업 제외 규정을 먼저 확인해야 합니다.",
    "여러 사업에 지원할 때는 중복 제한과 발표 일정을 먼저 맞춰 보고, 고객 기록과 시제품 같은 핵심 근거는 한곳에 모아 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>예비창업패키지 결과를 받고 "올해는 끝났다"고 생각하는 분이 많습니다.</strong></p>
  <p>그런데 <a href="${INTEGRATED_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 창업지원사업 통합공고</a>에 실린 사업은 508개였습니다. 대표 사업 하나의 결과가 그해 기회 전체는 아닙니다.</p>
  <p>다만 아무 사업에나 같은 사업계획서를 내면 중복 제한에 걸릴 수 있어 순서를 정해 움직여야 합니다.</p>

  <h2>2026년 창업지원사업 통합공고 규모</h2>
  <p>중소벤처기업부가 2025년 12월 19일 배포한 보도자료 기준, 참여 기관은 111개(중앙부처 15개, 지자체 96개)입니다.</p>
  <p>전체 사업 수는 508개(중앙부처 88개, 지자체 420개), 전체 예산은 전년 3조 2,940억 원에서 늘어난 3조 4,645억 원이었습니다.</p>
  <p>예산은 융자·보증이 1조 4,245억 원(41.1%)으로 가장 컸지만, 사업 수로 보면 사업화와 보육 비중이 압도적입니다.</p>
  <table>
    <thead>
      <tr>
        <th>사업 유형</th>
        <th>사업 수</th>
        <th>예산</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>사업화</td><td>181개</td><td>8,151억 원</td></tr>
      <tr><td>시설·공간·보육</td><td>158개</td><td>1,633억 원</td></tr>
      <tr><td>멘토링·컨설팅·교육</td><td>57개</td><td>362억 원</td></tr>
      <tr><td>행사·네트워크</td><td>49개</td><td>401억 원</td></tr>
      <tr><td>글로벌 진출</td><td>32개</td><td>1,195억 원</td></tr>
      <tr><td>융자·보증</td><td>17개</td><td>1조 4,245억 원</td></tr>
      <tr><td>기술개발(R&amp;D)</td><td>11개</td><td>8,648억 원</td></tr>
      <tr><td>인력</td><td>3개</td><td>10억 원</td></tr>
    </tbody>
  </table>
  <p>사업화 유형만 181개이고, 지자체 사업이 420개입니다.</p>
  <p>전국 단위로 알려진 사업 말고도 우리 지역 지자체나 다른 부처의 사업화·보육 사업을 찾아볼 여지가 넓습니다.</p>
  <p>세부 공고는 각 부처와 지자체 누리집에서 따로 올라오고, 통합공고 목록은 <a href="${K_STARTUP_URL}" target="_blank" rel="noopener noreferrer">K-Startup</a>에서 확인할 수 있습니다.</p>

  <h2>여러 사업에 낼 때 먼저 확인할 제한</h2>
  <p>사업이 많다고 동시에 모두 수행할 수는 없습니다. <a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 공고</a>에는 세 가지 제한이 있었습니다.</p>

  <h3>같은 해 사업화 지원사업 수행 중이면 신청 제외</h3>
  <p>2026년 중앙정부·공공기관 창업사업화 지원사업을 수행 중인 사람은 신청할 수 없었습니다.</p>
  <p>반대로 같은 연도의 창업사업화 지원사업이 아니면 신청할 수 있다고 적혀 있었습니다.</p>

  <h3>확약서를 내면 다른 사업 선정 절차에서 제외</h3>
  <p>1단계 선정 뒤 협약체결확약서를 내면, 그 전에 신청한 창업진흥원의 다른 창업사업화 지원사업과 창업성공패키지(청년·글로벌·딥테크 청년창업사관학교) 선정 절차에서 제외됐습니다.</p>
  <p>공고 기간이 겹쳐 두 사업에 모두 선정되면 처음 확약서를 낸 한 사업만 수행할 수 있었습니다.</p>
  <p>2026년 예비창업패키지는 확약서를 제출 요청일 다음 영업일부터 3일 안에 내야 했습니다.</p>
  <p>고민할 시간이 짧으니 "일단 다 내고 보자"보다 지원한 사업들의 발표 일정과 우선순위를 미리 겹쳐 놓으세요.</p>

  <h3>이미 받은 사업 이력</h3>
  <p>공고문 붙임에 적힌 사업에 선정돼 협약한 이력이 있으면 연도와 관계없이 신청할 수 없었고, 중도 포기도 포함됐습니다.</p>
  <p>다만 2019년 이후 예비창업패키지에서 '최우수' 성과평가를 받고 공고일 기준 만 39세 이하인 사람은 예외였습니다.</p>

  <h2>떨어진 사업계획서에서 남길 것과 바꿀 것</h2>
  <p>다음 사업에 낼 때 처음부터 다시 쓸 필요는 없지만, 그대로 내서도 안 됩니다.</p>

  <h3>그대로 가져갈 것</h3>
  <p>고객 인터뷰 기록, 시제품 화면, 테스트 결과, 팀원 경력, 그리고 출처가 붙은 시장 숫자는 공고가 바뀌어도 그대로 씁니다.</p>

  <h3>공고마다 다시 맞출 것</h3>
  <p>문항 순서와 이름, 분량, 사업비 사용 계획, 지원 기간에 맞춘 일정은 공고 양식에 맞춰 새로 정리해야 합니다.</p>
  <p>지역 정착이나 글로벌 진출처럼 사업 목적에 맞는 성과 목표도 공고마다 다시 잡으세요.</p>
  <p>탈락 이유를 알 수 있다면 그 부분부터 고치는 편이 빠릅니다. 평가 기준이 달라 한 사업의 결과만으로 아이템 전체를 단정하기는 어렵습니다.</p>

  <h2>2027년에는 사업 이름이 바뀔 수 있습니다</h2>
  <p>중소벤처기업부는 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">2027년 정부 예산안 브리핑</a>에서 예비창업패키지, 도전! K-스타트업 등 예비창업 사업을 '모두의 창업'으로 일원화할 계획이라고 밝혔습니다.</p>
  <p>12월에 나온 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에는 중소벤처기업부의 예비창업패키지가 없습니다. 중복 제한은 지원할 사업의 모집공고에서 다시 확인하세요.</p>

  <div class="dh-cta">
    <p>독스헌트는 아이템·고객·핵심 근거를 사업 메모리에 모아 두고, K-Startup·기업마당 공고나 직접 올린 양식에 맞춰 새 초안을 만듭니다. 다음 공고를 고르면 거기서 시작해 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-support-integrated-notice&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트로 다음 공고 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${INTEGRATED_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 정부·지자체 2026년 창업지원에 3조 4,645억원 투입(보도자료)</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)</a></li>
      <li><a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 중소벤처기업부 재정운용전략 사전 브리핑</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
