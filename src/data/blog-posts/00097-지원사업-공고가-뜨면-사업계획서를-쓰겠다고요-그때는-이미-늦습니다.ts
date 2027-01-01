import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const YC_ESSENTIAL_ADVICE_URL = "https://www.ycombinator.com/blog/ycs-essential-startup-advice/";
const YC_STARTUP_SCHOOL_URL = "https://www.ycombinator.com/blog/startup-school-week-1-recap-kevin-hale-and-eric-migicovsky/";
const K_STARTUP_HOME_URL = "https://www.k-startup.go.kr/web/main/index.do";
const K_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const BIZINFO_URL = "https://www.bizinfo.go.kr/";
const IRIS_URL = "https://iris.go.kr/main.do";

export const post97 = {
  page: 1,
  index: 1,
  slug: "support-program-business-plan-before-notice",
  sourceUrl: "https://docshunt.ai/blog_detail/support-program-business-plan-before-notice",
  title: "지원사업 공고가 뜨면 사업계획서를 쓰겠다고요? 그때는 이미 늦습니다",
  titleLines: ["지원사업 공고가 뜨면", "사업계획서를 쓰겠다고요?", "그때는 이미 늦습니다"],
  titleLineBreaks: "always",
  description:
    "예비창업패키지와 창업지원사업 공고를 기다리며 작성을 미루고 있나요? 공고 전에 고객·시장·비용 근거를 남겨야 공고일에는 처음부터 다시 쓰지 않고 맞춰 고칠 수 있습니다.",
  seo: {
    mainKeyword: "지원사업",
    supportKeywords: ["사업계획서", "지원사업 공고", "예비창업패키지 사업계획서", "사업계획서 근거"],
    searchIntent: "지원사업 공고 전에 사업계획서와 고객 검증 근거를 준비하는 방법을 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.18",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.08.18",
    note: "Y Combinator의 초기 창업 조언과 Startup School 고객 검증 자료를 검색해 원문 사례와 주장 범위를 확인했습니다. YC 자료는 초기 스타트업의 고객 검증 원칙이지 한국 정부지원사업의 평가 기준이 아닙니다. 한국 지원사업 공고를 찾는 경로는 K-Startup, 기업마당, IRIS 공식 페이지를 기준으로 확인했으며, 특정 공고의 마감일·자격·지원금 액수는 이 글에서 단정하지 않습니다. 작업 예시의 고객 수와 전환 수치는 설명을 위한 가상 수치입니다.",
    sources: [
      { label: "Y Combinator, YC’s Essential Startup Advice", url: YC_ESSENTIAL_ADVICE_URL },
      { label: "Y Combinator, Startup School Week 1 Recap", url: YC_STARTUP_SCHOOL_URL },
      { label: "창업진흥원, K-Startup 창업지원포털", url: K_STARTUP_HOME_URL },
      { label: "K-Startup, 사업공고", url: K_STARTUP_NOTICE_URL },
      { label: "기업마당", url: BIZINFO_URL },
      { label: "범부처통합연구지원시스템(IRIS)", url: IRIS_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00097-support-program-business-plan-before-notice-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00097-support-program-business-plan-before-notice-hero.jpg",
  paragraphs: [
    "지원사업 사업계획서를 공고가 뜬 날 처음 쓰기 시작하면 문장보다 근거를 만들 시간이 부족해집니다. 공고 전에는 완성본이 아니라 고객 문제, 대체재, 검증 결과, 시장·비용 가정을 모은 근거 파일이 먼저 필요합니다.",
    "Y Combinator는 초기 창업자에게 제품을 빨리 내놓고 고객과 대화하며 수작업 검증도 감수하라고 조언합니다. 한국 지원사업의 평가표는 아니지만, 공고 전에 고객 기록을 남기는 순서로 옮겨 쓸 수 있습니다.",
    "K-Startup, 기업마당, IRIS에서 공고를 찾더라도 자격·제출서류·평가항목은 공고마다 다릅니다. 공고일에는 백지에서 쓰기보다 기존 근거를 질문에 맞게 배치하고 빈칸만 보완해야 합니다.",
    "실제 제출 문서에는 직접 확인한 고객 기록과 출처가 분명한 공식 자료만 넣어야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>지원사업 사업계획서를 공고가 뜬 날 처음 쓰기 시작하면 문장보다 근거를 만들 시간이 부족해집니다.</strong></p>
  <p>공고 전에 완성된 사업계획서를 미리 써두라는 뜻은 아닙니다. 고객 문제, 현재 대체재, 검증 결과, 시장·비용 가정을 한곳에 모아두어야 공고일에 양식에 맞춰 배치할 수 있습니다.</p>
  <p>공고가 나온 뒤 처음으로 고객과 대체재를 묻기 시작하면 며칠 안에 답을 만들어야 합니다. 그때 막히는 이유는 글솜씨가 아니라 기록이 없기 때문입니다.</p>

  <h2>공고가 뜬 날 가장 먼저 막히는 문장은 ‘시장 규모가 큽니다’입니다</h2>
  <p>예비창업패키지 사업계획서 양식을 열면 문제인식에 “시장 규모가 크고 수요가 높다”, 실현가능성에 “AI 기술로 빠르게 개발한다”고 적기 쉽습니다. 그런데 바로 다음 질문에서 손이 멈춥니다.</p>
  <ul>
    <li>그 고객은 정확히 누구인가요?</li>
    <li>지금은 어떤 방식과 비용으로 문제를 버티고 있나요?</li>
    <li>내 서비스에 관심을 보인 기록이 있나요?</li>
    <li>지원금을 받아 어떤 가설을 언제까지 확인하나요?</li>
  </ul>
  <p>시장 통계만으로는 내 고객과 실행계획이 이어지지 않습니다. 공고 전에 쌓아야 할 것은 매끈한 문장이 아니라 문장 옆에 붙일 원본 기록입니다.</p>

  <h2>해외 사례에서 가져올 것은 심사 기준이 아니라 검증 순서입니다</h2>
  <p><a href="${YC_ESSENTIAL_ADVICE_URL}" target="_blank" rel="noopener noreferrer">Y Combinator의 초기 창업 조언</a>은 제품을 빨리 내놓고 고객과 대화하라고 강조합니다. Airbnb 초기 창업자들이 숙소 사진을 직접 찍으며 고객 반응을 배운 사례도 같은 맥락입니다.</p>
  <p>한국 지원사업의 심사 기준은 아니지만, <strong>돈을 받기 전에 고객 문제와 반응을 확인해 기록하는 순서</strong>는 그대로 쓸 수 있습니다.</p>
  <p><a href="${YC_STARTUP_SCHOOL_URL}" target="_blank" rel="noopener noreferrer">YC Startup School 자료</a>처럼 문제 빈도와 현재 비용, 확인 기록이 있는지부터 답해 보세요.</p>

  <h2>공고 찾는 경로와 근거 폴더를 나눠 두세요</h2>
  <p>창업지원사업은 <a href="${K_STARTUP_HOME_URL}" target="_blank" rel="noopener noreferrer">K-Startup 창업지원포털</a>의 <a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">사업공고</a>에서 찾습니다. 중소기업·소상공인은 <a href="${BIZINFO_URL}" target="_blank" rel="noopener noreferrer">기업마당</a>, 연구개발은 <a href="${IRIS_URL}" target="_blank" rel="noopener noreferrer">IRIS</a>를 함께 봅니다.</p>
  <p>공고마다 자격, 제출서류, 평가항목이 다르므로 최종 기준은 해당 공고문과 첨부 양식입니다.</p>
  <div class="dh-note">
    <p><strong>검색 순서</strong><br>내 단계와 필요한 지원을 적은 뒤 <em>예비창업 + 사업화</em>, <em>초기창업 + 판로</em>, <em>기술개발 + R&amp;D</em>처럼 묶어 찾으세요.</p>
  </div>

  <h2>공고 전에 모아둘 근거 파일 다섯 가지</h2>
  <p>공식 양식은 아니지만, 이 다섯 장을 한 폴더에 두면 공고마다 처음부터 다시 조사하지 않아도 됩니다.</p>
  <table>
    <thead>
      <tr>
        <th>근거 파일</th>
        <th>남겨둘 원본</th>
        <th>나중에 바뀌는 문장</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>고객 문제</strong></td>
        <td>날짜, 고객군, 질문, 답변, 반복 표현</td>
        <td>누가 어떤 상황에서 문제를 겪는가</td>
      </tr>
      <tr>
        <td><strong>현재 대체재</strong></td>
        <td>사용 도구, 수작업, 시간·비용, 불편</td>
        <td>기존 방식이 왜 부족한가</td>
      </tr>
      <tr>
        <td><strong>해결책 검증</strong></td>
        <td>랜딩페이지, 문의, 사전예약, MVP 기록</td>
        <td>무엇을 만들었고 어떻게 반응했는가</td>
      </tr>
      <tr>
        <td><strong>시장·가격</strong></td>
        <td>고객 수, 가격 가정, 경쟁사, 채널, 확인일</td>
        <td>시장 규모와 매출 계획의 연결</td>
      </tr>
      <tr>
        <td><strong>실행·비용</strong></td>
        <td>견적서, 개발 범위, 일정, 검증 지표</td>
        <td>지원금으로 무엇을 확인하는가</td>
      </tr>
    </tbody>
  </table>
  <p>인터뷰 요약만 남기지 말고 날짜·대상·질문·답변 원본을 함께 보관하세요. 동의 없는 개인정보는 공개 문서에 옮기지 않습니다.</p>

  <h2>지원금 계획은 비용 목록이 아니라 검증 순서로 씁니다</h2>
  <p>“개발비 1,000만 원, 마케팅비 500만 원, 인건비 1,500만 원”만 적으면 무엇을 확인하려는 지출인지 드러나지 않습니다.</p>
  <p>목표 고객 10명 인터뷰로 반복 문제 3개를 추리고, 핵심 기능을 수작업으로 시험한 뒤, 문의나 사전예약·결제 의향 지표를 정해 수정 기준까지 한 줄로 이어 보세요.</p>

  <h2>‘수요가 높습니다’를 근거 문장으로 바꾸는 법</h2>
  <p>예를 들어 1인 온라인 판매자용 비용 정리 서비스를 준비한다고 해 보겠습니다.</p>
  <div class="dh-note">
    <p><strong>처음 문장</strong><br>“1인 온라인 판매자는 비용 정리에 어려움을 겪고 있어 자동 정리 서비스의 수요가 높습니다.”</p>
  </div>
  <p>고객이 겪는 순간도, 현재 대안도, 실제 반응도 빠져 있습니다. 판매자 12명 중 8명의 월말 영수증 정리 습관, 5명의 엑셀 재분류 과정, 유사 서비스 3개 비교, 사전 신청 23건·상담 요청 6건을 기록했다면 문장이 달라집니다.</p>
  <div class="dh-note">
    <p><strong>근거를 붙인 문장</strong><br>“1인 온라인 판매자 12명 중 8명은 매입 영수증을 월말에 정리했고, 5명은 세무사 전달 전 엑셀로 품목을 재분류했습니다.”</p>
    <p>“본 서비스는 영수증 업로드 뒤 채널과 품목을 자동 분류해 정리 시간을 줄입니다. 사전 신청 페이지에서 신청 23건과 상담 요청 6건을 확인했습니다.”</p>
  </div>
  <p>기록이 선정을 보장하지는 않지만, 막연한 주장을 확인 가능한 사실로 바꿉니다. 실제 제출에는 직접 확인한 기록과 출처 있는 자료만 쓰세요.</p>

  <h2>공고가 뜬 날에는 기존 문서를 네 갈래로 나누세요</h2>
  <p>공고문의 사업 목적과 평가항목, 제출서류를 확인한 뒤 기존 사업계획서를 네 갈래로 정리합니다.</p>
  <h3>유지할 내용</h3>
  <p>고객 문제, 핵심 해결 방식, 팀의 실제 역할처럼 사업의 본질에 해당하는 문장은 그대로 둡니다.</p>
  <h3>공고에 맞게 조정할 내용</h3>
  <p>지원금 사용, 일정, 목표 지표, 사업화 방식은 이번 공고의 기간과 목적에 맞춰 다시 잡습니다.</p>
  <h3>새로 확인할 내용</h3>
  <p>신청 자격, 가점, 증빙 서류, 추가 기술·시장 근거는 이번 공고문 기준으로 새로 챙깁니다.</p>
  <h3>삭제하거나 보류할 내용</h3>
  <p>출처 없는 시장 수치, 지난 공고의 일정, 현재 조건과 어긋나는 목표는 과감히 덜어냅니다.</p>

  <h2>이번 주에 만들 것은 완성본이 아니라 다섯 가지 기록입니다</h2>
  <ol>
    <li>고객 3명에게 같은 문제를 묻고 날짜와 답변을 남깁니다.</li>
    <li>기존 사업계획서에서 출처 없는 숫자에 표시합니다.</li>
    <li>경쟁사 3곳의 기능이 아니라 고객이 갈아탈 이유를 비교합니다.</li>
    <li>앞으로 3개월 안에 확인할 지표 하나를 정합니다.</li>
    <li>인터뷰, 견적, 화면, 공고, 계산 파일을 한 폴더에 모읍니다.</li>
  </ol>
  <p>이미 매출·계약·사용 로그가 정리돼 있다면 새 인터뷰보다 문서 정리가 먼저일 수 있습니다. 반대로 숫자를 검색 결과로만 채우고 있다면 작은 검증이 우선입니다.</p>
  <p>이 준비 방식은 선정 가능성을 보장하는 공식 기준이 아니며, 세부 조건은 반드시 각 공고문을 확인해야 합니다.</p>
  <p><strong class="dh-emphasis">공고를 빨리 발견하는 것보다 먼저 필요한 것은, 공고일에 내 문장 옆에 붙일 근거가 이미 쌓여 있는 상태입니다.</strong></p>

  <div class="dh-cta">
    <p>기존 사업계획서와 고객·시장·비용 자료가 흩어져 있다면 독스헌트에서 근거 파일을 정리하고, 다음 공고의 문항에 맞춰 어떤 내용을 유지·보완할지 점검해보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=support-program-business-plan-before-notice&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${YC_ESSENTIAL_ADVICE_URL}" target="_blank" rel="noopener noreferrer">Y Combinator, YC’s Essential Startup Advice</a></li>
      <li><a href="${YC_STARTUP_SCHOOL_URL}" target="_blank" rel="noopener noreferrer">Y Combinator, Startup School Week 1 Recap</a></li>
      <li><a href="${K_STARTUP_HOME_URL}" target="_blank" rel="noopener noreferrer">창업진흥원, K-Startup 창업지원포털</a></li>
      <li><a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 사업공고</a></li>
      <li><a href="${BIZINFO_URL}" target="_blank" rel="noopener noreferrer">기업마당</a></li>
      <li><a href="${IRIS_URL}" target="_blank" rel="noopener noreferrer">범부처통합연구지원시스템(IRIS)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
