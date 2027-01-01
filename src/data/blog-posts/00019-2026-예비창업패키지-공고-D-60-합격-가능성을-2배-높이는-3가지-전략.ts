import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PRE_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const BUDGET_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156775671";
const K_STARTUP_URL = "https://www.k-startup.go.kr/";
const EVIDENCE_GUIDE_PATH = "/blog_detail/200-1";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post19 = {
  page: 2,
  index: 9,
  slug: "2026d6023",
  sourceUrl: "https://docshunt.ai/blog_detail/2026d6023",
  title: "예비창업패키지 준비, 공고가 나온 뒤 시작하면 마감까지 4주뿐입니다",
  description:
    "[지난 공고] 2026년 예비창업패키지는 2월 27일 공고, 3월 26일 접수 마감이었습니다. 시제품 화면, 고객 기록, 검증 계획처럼 4주 안에 만들기 어려운 것부터 챙기는 예비창업패키지 준비 순서를 공고문 기준으로 정리했습니다.",
  seo: {
    mainKeyword: "예비창업패키지 준비",
    supportKeywords: ["예비창업패키지 일정", "예비창업패키지 MVP", "예비창업패키지 공고"],
    searchIntent: "예비창업패키지 공고가 나오기 전에 무엇을 먼저 준비해야 접수 기간 안에 사업계획서를 낼 수 있는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2025.12.18",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.23",
    note: "공고일, 접수 기간, 평가 일정(안), 단계별 사업화 자금, 평가항목은 2026년 예비창업패키지 수정 공고(2차, 제2026-207호) 첨부 공고문에서 확인했습니다. 2026년 접수는 3월 26일에 끝난 지난 공고입니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다. 본문의 준비 일정표는 가상 예시이며, 이전 글의 작성자 개인 합격 경험담과 근거 없는 평가 기준 설명은 확인할 수 없어 삭제했습니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_STARTUP_NOTICE_URL },
      { label: "정책브리핑, 중소벤처기업부 재정운용전략 사전 브리핑", url: BUDGET_BRIEFING_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00019-pre-startup-package-preparation-timeline-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00019-pre-startup-package-preparation-timeline-hero.jpg",
  paragraphs: [
    "2026년 예비창업패키지는 2월 27일에 공고돼 3월 6일부터 3월 26일 18시까지 접수했습니다. 공고를 보고 시작하면 마감까지 4주 남짓이었습니다.",
    "사업계획서는 4주 안에 쓸 수 있어도 시제품 화면이나 고객 인터뷰 기록은 새로 만들기 빠듯합니다. 공고문 실현가능성 항목은 개발(개선) 방법과 경쟁력 확보 방안을 봤습니다.",
    "2026년 공고는 1단계 시장조사와 MVP 제작 등 준비 자금 2천만 원을 지원하고, 협약 중간 평가로 50% 내외를 골라 추가 지원했습니다.",
    "중소벤처기업부의 예비창업패키지는 2027년 통합공고에 없지만, 고객 기록과 시제품 화면 같은 근거는 다른 예비창업 공고에도 그대로 씁니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <div class="dh-note">
    <p><strong>지난 공고 안내</strong><br>2026년 예비창업패키지 접수는 2026년 3월 26일 18시에 끝났습니다.</p>
    <p>중소벤처기업부의 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없습니다.</p>
    <p>예비창업자가 지원 대상에 들어 있는 모두의 창업 프로젝트는 2027년 2월 또는 3월 공고 예정이니, 모집공고가 나오면 <a href="${K_STARTUP_URL}" target="_blank" rel="noopener noreferrer">K-Startup</a>에서 확인하세요.</p>
  </div>

  <p><strong>2026년 예비창업패키지는 2월 27일에 공고돼 3월 26일 18시에 접수가 끝났습니다.</strong></p>
  <p>공고를 보고 나서 준비를 시작하면 사업계획서를 쓰고 낼 시간이 4주 남짓입니다.</p>
  <p>글은 4주 안에 쓸 수 있습니다. 하지만 시제품 화면, 고객 인터뷰 기록, 테스트 결과 같은 근거는 그 안에 새로 만들기 어렵습니다.</p>

  <h2>2026년 예비창업패키지 진행 일정</h2>
  <p><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고</a>에 적힌 일정입니다. 평가 일정은 공고문에 "(안)"으로 표시됐고, 신청자 수 등에 따라 바뀔 수 있었습니다.</p>
  <ul>
    <li>2026년 2월 27일 공고 후 3월 6일 ~ 3월 26일 18시(K-Startup 온라인) 접수</li>
    <li>3월 중 요건검토, 3월 말 서류평가(최종 선정규모의 2배수 내외)</li>
    <li>4월 중 서류평가 통과자 대상 사전 인큐베이팅(BM 구체화·멘토링)</li>
    <li>5월 중 발표평가, 5월 말 1단계 선정</li>
  </ul>
  <p>선정 규모는 300명 내외, 사업화 자금은 평균 4천만 원이었습니다.</p>
  <p>서류평가와 발표평가 각 단계에서 70점 미만이면 선정 대상에서 제외됐습니다.</p>

  <h2>왜 시제품 계획을 구체적으로 물었을까요</h2>
  <p>2026년 공고는 사업화 자금을 두 단계로 나눠 지원했습니다.</p>
  <p>1단계에서는 사업모델(BM) 구체화를 위한 시장조사와 최소기능제품(MVP) 제작 등 사업화 준비 자금 2천만 원을 지원했습니다.</p>
  <p>협약 중간에 1단계 사업계획의 진척도와 향후 계획을 평가해 50% 내외를 골라 추가로 지원했습니다.</p>
  <p>평가항목 중 실현가능성은 "문제점을 해결하기 위한 개발(개선) 방법, 경쟁력 확보 방안"을 봤습니다.</p>
  <p>1단계에 무엇을 만들고 어떻게 확인할지가 구체적이어야 중간 평가에서도 진척도를 보여줄 수 있습니다.</p>
  <p>평가항목별 근거 문장 작성법은 <a href="${EVIDENCE_GUIDE_PATH}">예비창업패키지 사업계획서 근거 문장 글</a>에 따로 정리해 두었습니다.</p>

  <h2>공고 전에 만들어 둘 세 가지</h2>

  <h3>보여줄 수 있는 화면 하나</h3>
  <p>완성된 제품일 필요는 없습니다. 노코드 도구로 만든 신청 화면, 클릭되는 시안, 작동 영상이면 충분합니다.</p>
  <p>"무엇을 만들려는지"를 캡처 한 장으로 보여주면 실현가능성 문항이 계획만 적은 글에서 벗어납니다.</p>

  <h3>날짜가 적힌 고객 기록</h3>
  <p>누구를, 언제, 몇 명 만났고 무엇을 확인했는지 적은 인터뷰 메모나 설문 결과입니다.</p>
  <p>인원이 적더라도 날짜와 대상이 분명하면 문제인식 문항의 든든한 근거가 됩니다.</p>

  <h3>1단계 검증 계획</h3>
  <p>선정되면 1단계 자금으로 무엇을 만들고, 어떤 숫자로 진척을 확인할지 정리한 계획입니다.</p>
  <p>아직 화면을 만들지 못했다면 이 검증 계획부터 구체적으로 적어 두세요.</p>

  <h2>공고 8주 전부터 거꾸로 잡는 준비 흐름</h2>
  <p>전년과 비슷한 시기에 공고가 나온다고 보고 8주 전부터 거꾸로 잡으면 이런 순서가 됩니다. 실제 공고일은 해마다 달라집니다.</p>
  <table>
    <thead>
      <tr>
        <th>시점</th>
        <th>할 일</th>
        <th>남길 기록</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>공고 8~6주 전</td><td>고객 후보 10명 인터뷰</td><td>날짜·대상·질문·답을 적은 메모</td></tr>
      <tr><td>공고 6~3주 전</td><td>핵심 기능 하나만 담은 화면 제작, 3~5명에게 써보게 하기</td><td>화면 캡처, 사용 중 막힌 지점 메모</td></tr>
      <tr><td>공고 3주 전~공고</td><td>평가항목 네 개에 맞춰 내용 초안 작성, 자격 요건 확인</td><td>항목별 초안, 사업자등록 여부 확인</td></tr>
      <tr><td>공고 뒤 접수 기간</td><td>공고 양식에 옮기고 분량 조정, 가점 증빙 발급</td><td>제출 파일, 증빙 서류</td></tr>
    </tbody>
  </table>
  <p>2026년 공고는 사업자등록증이 없는 사람을 대상으로 했고, 자격 기준일은 2026년 1월 22일이었습니다.</p>
  <p>화면을 만들면서 사업자등록을 서두르기 전에, 지원할 공고의 기준일부터 먼저 확인하세요.</p>

  <h2>시제품을 미리 만들기 어려운 분야라면</h2>
  <p>바이오·의료, 소재, 하드웨어처럼 공고 전에 시제품을 만들기 어려운 분야도 있습니다.</p>
  <p>이럴 때 억지로 화면 하나를 만들 필요는 없습니다. 대신 실험 설계, 협력할 연구실이나 제조사와 나눈 대화 기록을 남기세요.</p>
  <p>1단계 자금으로 확인할 항목과 기준을 적고, 아직 모르는 지점을 솔직히 밝히는 편이 막연한 출시 약속보다 설득력 있습니다.</p>

  <h2>2027년 통합공고와 달라진 점</h2>
  <p>중소벤처기업부는 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">2027년 정부 예산안 브리핑</a>에서 예비창업패키지, 도전! K-스타트업 등을 '모두의 창업'으로 일원화할 계획이라고 밝혔습니다.</p>
  <p>12월에 나온 2027년 통합공고에는 모두의 창업 프로젝트가 2027년 2월 또는 3월 공고 예정으로 실렸습니다.</p>
  <p>접수일과 지원 금액은 모집공고를 봐야 알 수 있지만, 앞에서 챙긴 세 가지 준비물은 어떤 공고에도 그대로 쓸 수 있습니다.</p>

  <div class="dh-cta">
    <p>고객 기록과 화면 캡처를 모았다면 독스헌트에서 평가항목에 맞춘 초안을 미리 만들어 두고, 공고가 나오면 그 양식에 맞춰 옮겨 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=pre-startup-package-preparation&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트로 미리 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)</a></li>
      <li><a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 중소벤처기업부 재정운용전략 사전 브리핑</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
