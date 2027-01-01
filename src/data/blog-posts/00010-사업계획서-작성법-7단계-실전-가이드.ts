import { EARLY_STARTUP_FORM_URL, FORM_DRAFT_NOTE } from "@/data/app-forms";

import type { BlogPost } from "./types";

const EARLY_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";
const MODOO_NOTICE_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148970279";

export const post10 = {
  page: 1,
  index: 10,
  slug: "1777343094612x229953857115337000",
  sourceUrl: "https://docshunt.ai/blog_detail/1777343094612x229953857115337000",
  title: "사업계획서 작성법, 공고 받은 날부터 제출까지 이 순서로",
  titleLines: ["사업계획서 작성법,", "공고 받은 날부터", "제출까지 이 순서로"],
  titleLineBreaks: "always",
  description:
    "사업계획서 작성법이 처음이라면 공고 읽기부터 자격 확인, 근거 자료, 초안, 사업비, 제출까지 여섯 단계로 준비하세요. 문제인식·실현가능성·성장전략·팀 구성을 어떻게 쓰는지 반찬가게 예문으로 보여 드립니다.",
  seo: {
    mainKeyword: "사업계획서 작성법",
    supportKeywords: ["사업계획서 쓰는 순서", "사업계획서 처음 쓰는 법", "예비창업자 사업계획서"],
    searchIntent:
      "사업계획서를 처음 쓰는 예비창업자가 정부지원사업 공고를 받은 날부터 제출까지 무엇을 어떤 순서로 해야 하는지, 각 단계에서 만들어야 할 결과물을 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.04.28",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.28",
    note: "마감 시각과 접수 기간, 첨부 양식 사용 의무, 평가항목 4개와 단계별 60점 미만 제외, 신청 자격, 협약 기간, 지원금과 자기부담금, 파일 용량 제한, 제출완료 버튼과 마감 후 수정 불가, 마감 2~3일 전 신청 권장, 주관기관 선택, 대필·표절 제재는 2026년 초기창업패키지(일반형) 모집공고(제2026-38호) 첨부 공고문에서, 분량과 개인정보 표기, 차별성을 쓰는 칸, 사업비 표는 같은 공고의 별첨 1 사업계획서 양식에서 2026년 12월 28일에 확인했습니다. 2027년 공고 예정 시기와 예비창업패키지가 목록에 없다는 내용은 2027년 창업지원사업 통합공고(제2026-693호)에서 2026년 12월 23일에 확인했습니다. 2차 모두의 창업의 AI 생성률·표절률 검증 도입은 2026년 8월 19일 정책브리핑 기사로 2026년 11월 23일에 확인했습니다. 초기창업패키지 공고는 접수가 끝난 지난 공고입니다. 단계별 소요 기간과 작업 방법은 독스헌트의 실무 권고이며 공고가 정한 규칙이 아닙니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      { label: "정책브리핑, 2차 모두의 창업 선발 규모 1만 명, 2배 확대", url: MODOO_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00010-first-business-plan-six-step-order-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00010-first-business-plan-six-step-order-hero.jpg",
  paragraphs: [
    "사업계획서를 처음 쓴다면 공고 읽기, 자격 확인, 근거 자료 모으기, 평가항목별 초안, 숫자·일정·사업비 맞추기, 서식 정리와 제출 확인 순서로 진행하세요.",
    "2026년 초기창업패키지(일반형)는 1월 23일부터 2월 13일 16시까지 3주 동안 접수했습니다. 첨부 양식이 아니면 평가에서 제외했고, 단계별 60점 미만이면 선정 규모와 관계없이 탈락했습니다.",
    "평가항목은 문제인식, 실현가능성, 성장전략, 팀(기업) 구성 네 가지였습니다. 근거 자료를 먼저 모은 뒤 각 질문에 한 문장씩 답하며 초안을 잡으세요.",
    "정부지원금은 최대 1억 원, 평균 5천만 원이었고 자부담은 지역에 따라 총사업비의 10~30% 이상이었습니다. 일정표의 각 줄과 사업비 비목이 서로 맞아야 합니다.",
    "제출완료 버튼을 눌러야 접수가 끝나고 마감 뒤에는 수정할 수 없었습니다. AI는 문장과 순서 정리에만 쓰고 출처 없는 숫자는 넣지 마세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>사업계획서를 처음 쓴다면 <strong>공고문에서 자격과 제출 양식</strong>부터 확인하세요.</p>
  <p>공고 읽기 → 자격 확인 → 근거 자료 모으기 → 평가항목별 초안 → 숫자·일정·사업비 맞추기 → 서식 정리와 제출 확인 순서로 움직이면 다시 쓰는 일이 줄어듭니다.</p>

  <div class="dh-note">
    <p><strong>지난 공고 안내</strong><br><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형)</a>은 1월 23일부터 2월 13일 16시까지 3주 동안 접수했고 현재 마감됐습니다. 2027년 공고는 1월 예정이니 3단계 근거 자료부터 미리 모아 두세요.</p>
  </div>

  <div class="dh-cta dh-cta--top">
    <p class="dh-cta-lead">2026년 접수는 끝났지만, 독스헌트에서 초안을 미리 써 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${EARLY_STARTUP_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=1777343094612x229953857115337000&amp;utm_content=blog_form_top" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지 양식으로 사업계획서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <h2>1단계: 공고문에서 먼저 표시할 다섯 곳</h2>
  <p>공고를 받은 첫날, 다섯 줄을 메모 한 장에 옮겨 적으세요. 2026년 초기창업패키지 기준은 이랬습니다.</p>
  <ul>
    <li>마감 시각은 2월 13일 <strong>16시</strong>였고, 그때까지 '제출완료'를 누른 기업만 평가했습니다.</li>
    <li>공고에 첨부된 사업계획서 양식이 아니면 평가 대상에서 제외했습니다.</li>
    <li>평가항목은 문제인식, 실현가능성, 성장전략, 팀(기업) 구성 네 가지입니다.</li>
    <li>평가 단계별 점수가 60점 미만이면 선정 규모와 관계없이 제외했습니다.</li>
    <li>사업신청서는 온라인 입력, 사업계획서는 파일로 올렸고 공동·각자대표는 대표자 신분증·동의서를 함께 냈습니다.</li>
  </ul>
  <p>시점별 제출서류는 <a href="/blog_detail/startup-support-application-documents-checklist">창업지원사업 제출서류 글</a>에서 확인할 수 있습니다.</p>

  <h2>2단계: 쓰기 전에 자격부터 확인하기</h2>
  <p>자격이 안 되는 공고에 3주를 쓰는 것이 가장 큰 손해입니다. 1~2일차 안에 끝내세요.</p>
  <p>2026년 초기창업패키지는 공고일 기준 <strong>창업 3년 이내</strong>(2023.1.23~2026.1.22) 기업 대표만 신청할 수 있었습니다. 창업일은 개인사업자 개업연월일, 법인 설립등기일 기준입니다.</p>
  <p>사업자가 여러 개라면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>을 보세요. 서류 통과 후 내는 <a href="/blog_detail/startup-company-confirmation-certificate">창업기업확인서</a>는 발급에 약 3주가 걸리니 미리 확인해야 합니다.</p>
  <p>아직 사업자등록 전이라면 초기창업패키지에 낼 수 없습니다. <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 예비창업패키지는 빠져 있으니 2~3월 예정인 <a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업</a>을 확인하세요.</p>

  <h2>3단계: 초안보다 근거 자료를 먼저 모으기</h2>
  <p>문장부터 쓰면 "시장이 크다" 같은 말이 먼저 나오고 근거를 끼워 맞추게 됩니다. 1주차에는 자료 폴더부터 채우세요.</p>
  <ul>
    <li>누구를 언제 만나 무엇을 물었는지 그대로 적은 고객 대화 기록</li>
    <li>시제품 외주·장비·재료의 실제 견적서와 단가표</li>
    <li>기관명, 발표 연도, 표 번호까지 적어 둔 통계와 보고서</li>
    <li>팀 구성에 넣을 경력·자격·이전 성과 증빙</li>
  </ul>
  <p>파일명 앞에 출처를 붙여 두면 본문 옆에 바로 적기 편합니다. 숫자 검증 기준은 <a href="/blog_detail/business-plan-ai-source-number-verification">사업계획서 AI 숫자 검증 글</a>을 참고하세요.</p>

  <h2>4단계: 평가항목 네 개에 맞춰 초안 쓰기</h2>
  <p>2주차에는 PSST 네 항목을 아래 질문으로 바꿔 답하며 전체 초안을 잡습니다.</p>
  <table>
    <thead>
      <tr>
        <th>평가항목</th>
        <th>공고 세부 내용</th>
        <th>답할 질문</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>문제인식</td>
        <td>개발 배경 및 필요성</td>
        <td>누가 언제 어떤 문제를 겪고 어떻게 확인했나</td>
      </tr>
      <tr>
        <td>실현가능성</td>
        <td>사업기간 내 개발·구체화 계획</td>
        <td>협약 기간에 무엇을 만들고 기존 방식과 무엇이 다른가</td>
      </tr>
      <tr>
        <td>성장전략</td>
        <td>차별성, 수익모델, 자금조달 방안</td>
        <td>첫 고객을 어디서 만나고 어떻게 매출·자금을 만드나</td>
      </tr>
      <tr>
        <td>팀(기업) 구성</td>
        <td>대표자·고용(예정) 인력의 역량·노하우</td>
        <td>누가 어떤 경험으로 맡고 부족한 역량은 어떻게 채우나</td>
      </tr>
    </tbody>
  </table>
  <p>'차별성'은 공고 평가지표에서는 성장전략이지만 2026년 양식에서는 '2. 실현 가능성'에 쓰게 되어 있었습니다.</p>
  <p>예를 들어 반찬가게 재고 기록 도구를 만든다면 네 질문에 이렇게 답할 수 있습니다.</p>
  <div class="dh-note">
    <p><strong>반찬가게 재고 기록 도구 예시</strong></p>
    <ul>
      <li><strong>문제 인식</strong> — 동네 반찬가게 사장 10명 중 7명이 남은 반찬을 매일 수기로 세어 다음 날 조리량을 정했고, 5명은 하루 30분 이상 썼습니다.</li>
      <li><strong>실현 가능성</strong> — 남은 수량을 휴대폰으로 기록해 전날 기록을 바로 보는 시제품을 만들고, 조리량 결정 시간을 수기 장부와 비교합니다.</li>
      <li><strong>성장 전략</strong> — 인터뷰한 반찬가게에 시제품을 먼저 써 보게 하고 매장별 월 구독료 지불 의향을 확인합니다.</li>
      <li><strong>팀 구성</strong> — 반찬가게 발주 경험이 있는 대표가 인터뷰와 테스트를 맡고 시제품은 외부 개발자와 만듭니다.</li>
    </ul>
  </div>
  <p>다른 업종 예문은 <a href="/sample">사업계획서 예시 모음</a>(한국어 4종·영문 PDF 2종)에서 볼 수 있습니다.</p>

  <h2>5단계: 숫자·일정·사업비 맞추기</h2>
  <p>3주차 초반에는 본문 숫자, 추진 일정표, 사업비 표를 나란히 대조합니다. "3개월차 MVP 제작"이라 쓰고 외주비가 비어 있으면 어긋납니다.</p>
  <ul>
    <li>협약기간은 10개월 이내('26.4월~'27.1월 예정), 정부지원금은 최대 1억·평균 5천만 원(신청 금액 한도)이었습니다.</li>
    <li>자부담은 지역별 총사업비의 10~30% 이상(서울 등 지방우대 비해당 지역 30% 이상·현금 10% 이상)이었습니다. 지역별 비율은 <a href="/guides/early-startup-package">초기창업패키지 안내</a>에 있습니다.</li>
    <li>사업계획서와 K-Startup 입력 사업비가 다르면 K-Startup 금액으로 평가했습니다.</li>
  </ul>
  <p>일정표 줄마다 재료비·외주용역비 같은 비목을 적어 대조하세요. 자세한 방법은 <a href="/blog_detail/business-plan-schedule-budget-alignment">일정표와 사업비 글</a>에 있습니다.</p>

  <h2>6단계: 서식 정리와 제출 확인</h2>
  <p>마감 2~3일 전에 서식을 정리하고 제출까지 마치는 편이 안전합니다. 공고가 정한 규칙은 이렇습니다.</p>
  <ul>
    <li>목차 1쪽 제외 15쪽 내외로 쓰고 이름·학교명·직장명 같은 개인정보는 지우거나 ○, *로 가립니다.</li>
    <li>첨부 용량은 30MB 제한이며, 본점 권역 주관기관 1곳을 골라 대표자 본인이 신청합니다(접수 후 변경 불가).</li>
    <li>'제출완료'를 눌러야 접수되며 마감 뒤 수정·삭제는 불가합니다. K-Startup 연락처도 최신으로 바꾸세요.</li>
  </ul>
  <p>파란 안내문 처리법은 <a href="/blog_detail/business-plan-template-instruction-text-checklist">사업계획서 양식 안내문 글</a>, 접수 확인은 <a href="/blog_detail/k-startup-business-plan-submission-complete">K-Startup 제출 완료 확인 글</a>을 보세요.</p>

  <h2>AI는 어디까지 써도 될까</h2>
  <p>초기창업패키지 공고는 대필 시 작성자와 신청자 모두 사기·업무방해죄로 처벌될 수 있다고 적었습니다.</p>
  <p>표절·도용은 창업사업화 지원사업 3년 참여제한과 지원금 전액 환수 대상이며, 창업진흥원의 모든 제출 계획서와 대조합니다. 2차 모두의 창업도 AI 생성률·표절률 검증을 도입했습니다(<a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 2026.8.19</a>).</p>
  <p>내 사업의 숫자와 고객 기록은 3단계 자료에서 직접 넣고, AI에는 순서와 문장 정리만 맡기세요.</p>

  <div class="dh-cta">
    <p>근거 자료를 모았다면 4단계 초안은 독스헌트에서 시작해 보세요. 2026년 초기창업패키지 양식으로 미리 써 볼 수 있습니다. 숫자와 고객 기록은 직접 채워 넣으세요. (전체 보기와 한글 파일은 유료)</p>
    <a class="dh-cta-button" href="${EARLY_STARTUP_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=1777343094612x229953857115337000&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">2026년 양식으로 사업계획서 쓰기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고 (2026.1.23, 2026.12.28 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
      <li><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 2차 모두의 창업 선발 규모 1만 명, 2배 확대 (2026.8.19, 2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
