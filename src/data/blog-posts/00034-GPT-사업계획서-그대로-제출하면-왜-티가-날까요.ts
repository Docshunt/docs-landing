import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

export const post34 = {
  page: 1,
  index: 1,
  slug: "gpt-business-plan-rejection",
  sourceUrl: "https://docshunt.ai/blog_detail/gpt-business-plan-rejection",
  title: "GPT 사업계획서, 그대로 제출하면 왜 티가 날까요?",
  description:
    "GPT 사업계획서 제출 전에 확인하세요. 그대로 내면 왜 비슷한 글처럼 보일까요? 반복되는 표현보다 더 큰 문제는 고객을 만난 흔적과 실제 실행 조건이 빠져 있다는 점입니다. AI 초안을 내 사업 이야기로 바꾸는 방법을 예시와 함께 살펴봅니다.",
  seo: {
    mainKeyword: "GPT 사업계획서",
    supportKeywords: ["AI 사업계획서 티", "GPT 초안 수정", "사업계획서 AI 활용"],
    searchIntent: "GPT로 쓴 사업계획서를 그대로 제출하면 왜 티가 나는지, AI 초안을 내 사업 이야기로 바꾸는 방법을 알고 싶다",
  },
  date: "2026.07.23",
  modifiedDate: "2026.07.26",
  verification: {
    date: "2026.07.26",
    note: "원문에 제시된 생성형 AI 활용·사실성·개인정보 참고자료를 기준으로 확인했습니다.",
    sources: [
      {
        label: "The National Lottery Community Fund, AI 활용 안내",
        url: "https://www.tnlcommunityfund.org.uk/funding/funding-support/getting-ready-to-apply/preparing-your-application/using-artificial-intelligence-tools-in-funding-applications",
      },
      {
        label: "OpenAI, Why language models hallucinate",
        url: "https://openai.com/index/why-language-models-hallucinate/",
      },
      {
        label: "개인정보보호위원회, 생성형 AI 이용 안내",
        url: "https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS212&mCode=C040030000&nttId=12257",
      },
    ],
  },
  image: "/docshunt-assets/blog-covers/00034-gpt-business-plan-rejection-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00034-gpt-business-plan-rejection-hero.jpg",
  paragraphs: [
    "GPT 사업계획서에서 AI로 쓴 티가 나는 이유는 문장이 어색해서가 아니라 읽는 사람이 확인할 수 있는 사실이 부족하기 때문입니다.",
    "고객을 만난 기록, 현재 인력, 이미 만든 기능, 지원 기간에 검증할 범위를 먼저 정리한 뒤 AI로 초안을 다듬어야 합니다.",
    "잘 쓴 문장보다 누구를 만나 어떤 행동을 확인했고 다음에 무엇을 검증할지 보여주는 한 줄이 더 설득력 있습니다.",
    "고객 이름과 계약서 원문 같은 개인정보·영업상 민감한 자료는 생성형 AI에 그대로 입력하지 않아야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post" style="font-size:18px; line-height:1.88; color:#25262C; word-break:keep-all; letter-spacing:0; font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Segoe UI',sans-serif;">
  <style>
    .dh-seo-post, .dh-seo-post * { box-sizing:border-box; }
    .dh-seo-post { --read:860px; --ink:#25262c; --muted:#697184; --line:#e2e6ed; --soft:#f6f8fb; --brand:#2c81fc; }
    .dh-seo-post strong { font-weight:850; }
    .dh-seo-post > p, .dh-seo-post > h2, .dh-seo-post > ul, .dh-seo-post > ol,
    .dh-seo-post > .before-after, .dh-seo-post > .data-table, .dh-seo-post > .formula-box,
    .dh-seo-post > .callout, .dh-seo-post > .note, .dh-seo-post > .dh-cta,
    .dh-seo-post > .dh-sources { max-width:var(--read); margin-left:auto !important; margin-right:auto !important; }
    .dh-seo-post p { margin-top:0; margin-bottom:20px; }
    .dh-seo-post h2 { margin:58px 0 18px; color:var(--ink); font-size:30px; line-height:1.38; font-weight:850; letter-spacing:0; }
    .dh-seo-post ul, .dh-seo-post ol { margin-top:18px; margin-bottom:30px; padding-left:24px; }
    .dh-seo-post li { margin:8px 0; }
    .dh-seo-post .before-after { margin-top:24px; margin-bottom:34px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
    .dh-seo-post .revision-row { display:grid; grid-template-columns:90px 1fr; gap:18px; padding:20px 2px; }
    .dh-seo-post .revision-row + .revision-row { border-top:1px solid var(--line); }
    .dh-seo-post .revision-label { color:var(--muted); font-size:14px; font-weight:850; }
    .dh-seo-post .revision-row.after .revision-label { color:var(--brand); }
    .dh-seo-post .revision-row p { margin:0; }
    .dh-seo-post .note { color:var(--muted); font-size:15px; line-height:1.7; }
    .dh-seo-post .callout { margin-top:28px; margin-bottom:34px; padding:20px 22px; border-left:4px solid var(--brand); background:#f4f8ff; line-height:1.75; }
    .dh-seo-post .formula-box { margin-top:26px; margin-bottom:34px; padding:22px; border:1px solid var(--line); border-radius:8px; background:var(--soft); text-align:center; font-size:20px; font-weight:850; }
    .dh-seo-post .data-table { width:100%; margin-top:24px; margin-bottom:34px; border-collapse:separate; border-spacing:0; border:1px solid var(--line); border-radius:8px; overflow:hidden; font-size:15px; line-height:1.65; }
    .dh-seo-post .data-table th, .dh-seo-post .data-table td { padding:15px 16px; text-align:left; vertical-align:top; border-bottom:1px solid var(--line); }
    .dh-seo-post .data-table th { background:#f3f5f8; font-weight:850; }
    .dh-seo-post .data-table tr:last-child td { border-bottom:0; }
    .dh-seo-post .data-table th + th, .dh-seo-post .data-table td + td { border-left:1px solid var(--line); }
    .dh-seo-post .dh-cta { margin-top:44px; margin-bottom:30px; padding:28px; border:1px solid var(--line); border-radius:8px; background:#eaf3ff; text-align:center; }
    .dh-seo-post .dh-cta p { margin-bottom:18px; }
    .dh-seo-post .dh-cta a { display:inline-flex; align-items:center; justify-content:center; min-height:50px; padding:0 22px; border-radius:7px; background:var(--brand); color:#fff; text-decoration:none; font-weight:850; }
    .dh-seo-post .dh-sources { margin-top:48px; padding-top:20px; border-top:1px solid var(--line); color:var(--muted); font-size:14px; }
    .dh-seo-post .dh-sources h2 { margin:0 0 10px; font-size:16px; }
    .dh-seo-post .dh-sources ul { margin:0; padding-left:20px; }
    .dh-seo-post .dh-sources a { color:inherit; text-decoration:underline; text-underline-offset:3px; }
    @media (max-width:720px) {
      .dh-seo-post { --read:100%; font-size:17px !important; line-height:1.82 !important; }
      .dh-seo-post h2 { margin-top:48px !important; font-size:26px !important; }
      .dh-seo-post .revision-row { grid-template-columns:1fr; gap:5px; }
      .dh-seo-post .data-table, .dh-seo-post .data-table tbody, .dh-seo-post .data-table tr, .dh-seo-post .data-table td { display:block; width:100%; }
      .dh-seo-post .data-table thead { display:none; }
      .dh-seo-post .data-table tr { padding:9px 0; border-bottom:1px solid var(--line); }
      .dh-seo-post .data-table td { display:grid; grid-template-columns:94px 1fr; gap:10px; padding:7px 13px; border:0; }
      .dh-seo-post .data-table td + td { border-left:0; }
      .dh-seo-post .data-table td::before { content:attr(data-label); color:var(--muted); font-weight:850; }
    }
  </style>

  <p><strong>GPT 사업계획서</strong>에서 자주 보이는 문장이 있습니다.</p>
  <div class="before-after">
    <div class="revision-row"><span class="revision-label">GPT 초안</span><p>당사는 혁신적인 AI 기술을 통해 업무 효율을 높이고 차별화된 고객 경험을 제공하겠습니다.</p></div>
  </div>
  <p>처음 보면 꽤 괜찮습니다. 문법도 맞고, 사업계획서에 어울릴 법한 단어도 들어 있습니다. 그런데 읽고 나서 기억나는 내용이 있나요?</p>
  <p>고객도, 지금 겪는 문제도, 대표자가 직접 확인한 사실도 보이지 않습니다. GPT를 썼다는 사실 자체가 문제는 아닙니다. 이런 문장이 계속 이어질 때 AI로 쓴 티가 납니다.</p>

  <h2>문장은 맞는데, 확인할 수 있는 내용이 없습니다</h2>
  <p>위 문장이 온라인 판매자용 서비스 소개라고 해보겠습니다. 바로 궁금해집니다. 여기서 말하는 온라인 판매자는 개인 판매자인가요, 직원이 있는 업체인가요? 가장 오래 걸리는 업무는 무엇이고 지금은 어떻게 처리하나요? 문장만으로는 알 수 없습니다.</p>
  <p>고객을 ‘소상공인’, ‘직장인’, ‘20~40대’처럼 넓게 잡았을 때도 비슷합니다. 대상은 많아 보이지만 정작 처음 돈을 내고 사용할 사람이 누구인지는 흐려집니다.</p>
  <p>GPT는 입력하지 않은 경험까지 알 수 없습니다. 고객을 만나보지 않았다면 만났다고 쓸 수 없고, 가격을 물어보지 않았다면 지불 의사를 대신 확인해줄 수도 없습니다. 결국 부족한 정보는 ‘혁신’, ‘편의성’, ‘성장 가능성’ 같은 무난한 말로 채워집니다.</p>
  <p>이런 대목에서 AI로 쓴 티가 납니다. 문장이 어색해서가 아닙니다. <strong>읽는 사람이 확인할 수 있는 사실이 없기 때문</strong>입니다.</p>

  <h2>사업이 계획표처럼 흘러갈 리는 없습니다</h2>
  <p>GPT가 만든 실행계획을 보면 일이 너무 잘 풀립니다. 1개월 차 시장조사, 2개월 차 MVP 개발, 3개월 차 베타테스트. 마지막 달에는 매출까지 잡힙니다.</p>
  <p>실제 창업팀은 이렇게 움직이기 어렵습니다. 한 사람이 개발과 고객 대응을 같이 맡기도 하고, 생각하지 못한 인증 때문에 일정이 밀리기도 합니다. 제품은 만들었는데 판매 채널을 못 구하는 경우도 있습니다.</p>
  <p>그래서 팀 사정을 먼저 넣어야 합니다. 개발 인력이 몇 명인지, 이미 만든 기능은 어디까지인지, 이번 사업 기간에 무엇을 검증할 수 있는지 적고 난 뒤 실행 일정을 짜세요.</p>
  <p>막힌 부분도 굳이 감출 필요는 없습니다. 지금 어디서 막혔고 지원금을 받으면 무엇부터 풀겠다고 써야 그 돈이 필요한 이유가 이어집니다.</p>

  <h2>잘 쓴 문장보다 직접 확인한 한 줄이 낫습니다</h2>
  <div class="before-after">
    <div class="revision-row"><span class="revision-label">GPT 초안</span><p>반품 관리의 비효율을 개선해 온라인 판매자의 업무 부담을 줄이겠습니다.</p></div>
    <div class="revision-row after"><span class="revision-label">자료 반영 후</span><p>온라인 판매자 12명을 인터뷰했더니 8명이 반품 사유를 관리자 화면에서 엑셀로 다시 옮겨 적고 있었습니다. 첫 시제품에서는 이 중복 입력 시간을 얼마나 줄일 수 있는지 확인하려고 합니다.</p></div>
  </div>
  <p class="note">※ 이해를 돕기 위한 가상 사례입니다. 숫자와 고객 행동은 직접 확인한 자료로 바꿔야 합니다.</p>
  <p>두 번째 문장도 정답은 아닙니다. 그래도 누구를 만났고 어떤 행동을 봤는지, 다음에 무엇을 검증하려는지는 드러납니다.</p>
  <p>표현부터 고치지 마세요. 인터뷰 메모, 문의 기록, 테스트 결과를 먼저 꺼내야 합니다. 이미 작동하는 기능과 아직 만들지 못한 기능도 나눠 적어보세요. 시장 규모는 조사 기관, 기준 연도, 시장 범위를 원문에서 확인해야 합니다. 생성형 AI가 실제처럼 보이는 수치나 출처를 만들 때가 있기 때문입니다.</p>
  <p>GPT로 처음부터 완성본을 만들기보다 공고문과 확인한 자료를 먼저 넣어보세요. 그다음 초안에서 빠진 내용을 질문하게 하면 됩니다.</p>
  <div class="before-after">
    <div class="revision-row"><span class="revision-label">GPT에 물어볼 내용</span><p>고객을 너무 넓게 잡은 부분이 있나요?<br>근거 없이 단정한 문장은 무엇인가요?<br>현재 인력으로 하기 어려운 계획이 있나요?<br>공고문에는 있지만 초안에서 빠진 내용이 있나요?</p></div>
  </div>
  <p>그 질문에 대한 답은 직접 채워야 합니다. 고객을 만난 경험이나 실패한 테스트는 GPT가 대신 만들어줄 수 없기 때문입니다.</p>
  <p>GPT 사업계획서에서 AI 느낌을 줄이는 방법은 말투를 사람처럼 꾸미는 것이 아닙니다. 내가 직접 본 것과 해본 일을 넣어야 합니다.</p>
  <p class="note">고객 이름, 연락처, 계약서 원문처럼 개인정보나 영업상 민감한 자료는 AI에 그대로 입력하지 마세요. 이용 중인 서비스가 입력 내용을 어떻게 보관하고 활용하는지도 먼저 확인해야 합니다.</p>
  <p>어떤 정보를 어떻게 가려야 하는지는 <a href="/blog_detail/business-plan-ai-file-privacy-checklist">사업계획서 AI 개인정보 정리법</a>에 예비창업패키지 양식 기준으로 정리했습니다.</p>

  <div class="dh-cta">
    <p>GPT로 만든 초안에 실제 공고와 회사 자료를 반영하고 싶다면, 독스헌트에서 빠진 근거를 확인하며 다시 작성해보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=gpt-business-plan-rejection&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 이어서 작성하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="https://brunch.co.kr/@baf3dc9ab38e4a8/9" target="_blank" rel="noopener noreferrer">브런치, AI로 쓴 사업계획서가 탈락하는 이유</a></li>
      <li><a href="https://www.tnlcommunityfund.org.uk/funding/funding-support/getting-ready-to-apply/preparing-your-application/using-artificial-intelligence-tools-in-funding-applications" target="_blank" rel="noopener noreferrer">The National Lottery Community Fund, AI를 활용한 지원서 작성 안내</a></li>
      <li><a href="https://openai.com/index/why-language-models-hallucinate/" target="_blank" rel="noopener noreferrer">OpenAI, 언어 모델이 사실과 다른 답을 만들 수 있는 이유</a></li>
      <li><a href="https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS212&amp;mCode=C040030000&amp;nttId=12257" target="_blank" rel="noopener noreferrer">개인정보보호위원회, 생성형 AI 이용 전 꼭 확인하세요</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
