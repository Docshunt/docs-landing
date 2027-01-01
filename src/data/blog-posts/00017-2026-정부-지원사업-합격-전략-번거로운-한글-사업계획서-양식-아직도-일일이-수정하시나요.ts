import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PRE_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const EARLY_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const K_STARTUP_URL = "https://www.k-startup.go.kr/";
const TEMPLATE_GUIDE_PATH = "/blog_detail/business-plan-template-instruction-text-checklist";

export const post17 = {
  page: 2,
  index: 7,
  slug: "2026",
  sourceUrl: "https://docshunt.ai/blog_detail/2026",
  title: "한글 사업계획서 양식, 표 칸에 맞추다 근거부터 지우고 있지 않나요?",
  description:
    "지원사업 한글 사업계획서 양식(HWP)은 표 칸이 좁아 분량을 줄이다 숫자의 출처와 기간부터 지우기 쉽습니다. 2026년 예비창업패키지 공고의 제출 방식을 기준으로 내용을 먼저 쓰고 양식에 옮기는 순서를 정리했습니다.",
  seo: {
    mainKeyword: "한글 사업계획서 양식",
    supportKeywords: ["HWP 사업계획서", "사업계획서 양식 수정", "예비창업패키지 사업계획서 양식"],
    searchIntent: "지원사업 공고에 첨부된 한글(HWP·HWPX) 사업계획서 양식을 깨지지 않게 채우고, 분량을 줄여도 근거가 빠지지 않게 하고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.01.22",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.20",
    note: "제출서류, 파일 용량, 접수 마감 후 수정 불가, 주관기관 표기 기준은 2026년 예비창업패키지 수정 공고(2차, 제2026-207호) 첨부 공고문에서, 초기창업패키지 평가항목 세부 내용은 2026년 초기창업패키지(일반형, 제2026-38호) 공고문에서 확인했습니다. 두 공고 모두 접수가 끝났습니다. 본문의 고치기 전·후 문장은 설명을 위한 가상 예시입니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_STARTUP_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
      { label: "K-Startup 창업지원포털", url: K_STARTUP_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00017-hwp-business-plan-template-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00017-hwp-business-plan-template-hero.jpg",
  paragraphs: [
    "한글 사업계획서 양식은 표 칸이 좁아 분량을 줄이다 보면 숫자 옆의 출처, 조사 기간, 대상 같은 근거부터 지워지기 쉽습니다.",
    "2026년 예비창업패키지는 사업신청서를 온라인으로 입력하고, 사업계획서는 공고 별첨 양식 파일(30MB 제한)로 첨부하게 했습니다. 마감 뒤에는 수정하거나 지울 수 없었습니다.",
    "양식을 먼저 열기보다 평가항목별 내용과 근거를 따로 쓴 뒤 양식에 옮기고, 마지막에 수식어부터 줄이는 순서가 안전합니다.",
    "같은 평가항목 이름이라도 사업마다 세부 질문이 다르므로, 다른 공고로 옮길 때는 세부 질문을 기준으로 내용을 다시 배치하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>한글 사업계획서 양식을 채우다 보면 표 칸에 맞추느라 문장을 줄이게 됩니다.</strong></p>
  <p>이때 형용사보다 먼저 사라지는 것이 "2025년 10월, 온라인 판매자 12명 인터뷰"처럼 숫자를 받치는 출처와 기간입니다.</p>
  <p>칸은 깔끔하게 맞췄는데, 정작 심사위원이 확인할 근거가 빠져 버립니다.</p>
  <p>제출 방식은 2026년 3월 26일에 접수가 끝난 <a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고</a>를 기준으로 봤습니다.</p>

  <h2>2026년 예비창업패키지의 제출 방식</h2>
  <p>공고문은 제출서류를 세 가지로 나누고, 사업계획서만 별도 양식 파일로 첨부하게 했습니다.</p>

  <h3>사업신청서</h3>
  <p>K-Startup 누리집에서 온라인으로 입력했습니다. 신청자 본인이 직접 내야 하며, 타인이 신청하면 탈락 처리됐습니다.</p>

  <h3>사업계획서</h3>
  <p>공고 별첨 1 양식으로 작성해 파일로 첨부했습니다. 용량 제한은 30MB였고, 접수 마감(3월 26일 18시) 뒤에는 수정하거나 지울 수 없었습니다.</p>

  <h3>증빙서류</h3>
  <p>파일 첨부나 공공마이데이터 동의로 냈습니다. 가점 증빙은 신청할 때 함께 제출해야 가점으로 인정됐습니다.</p>
  <p>공고문에는 사업계획서에 적은 주관기관과 K-Startup에서 고른 주관기관이 같은지 꼭 확인하라는 안내도 있었습니다.</p>
  <p>둘이 다르면 시스템 접수 기준으로 평가합니다. 지난 공고 양식을 복사해 쓰면 예전 주관기관명이 그대로 남기 쉽습니다.</p>
  <p>마감일에는 접속이 몰릴 수 있으니 2~3일 전에 신청하라는 권고도 함께 적혀 있었습니다.</p>

  <h2>양식부터 열면 왜 근거가 빠질까요</h2>
  <p>한글 양식의 표는 칸 높이와 쪽수가 정해져 있습니다. 내용을 붙여 넣는 순간부터 분량 싸움이 시작됩니다.</p>
  <p>사람은 문장을 줄일 때 보통 뒤쪽부터 자릅니다. 그런데 사업계획서 문장의 뒤쪽에는 대개 "~를 통해 확인했습니다" 같은 근거가 붙어 있습니다.</p>
  <p>예를 들어 이런 문장이 있다고 해 보겠습니다.</p>
  <div class="dh-note">
    <p><strong>칸에 맞추기 전</strong><br>온라인 판매자 12명을 2025년 10월에 인터뷰한 결과, 8명이 주문 내역을 엑셀로 손수 옮기고 있었고 그중 5명은 하루 1시간 이상 쓴다고 답했습니다.</p>
    <p><strong>뒤에서부터 자른 문장</strong><br>온라인 판매자 대부분이 주문 관리에 어려움을 겪고 있습니다.</p>
    <p><strong>근거를 남기고 줄인 문장</strong><br>판매자 12명 인터뷰(2025.10): 8명이 주문 내역을 엑셀로 수기 정리, 5명은 하루 1시간 이상 소요</p>
  </div>
  <p>세 번째 문장에는 누구에게, 언제, 무엇을 확인했는지가 그대로 살아 있습니다.</p>
  <p>칸이 모자라면 수식어와 배경 설명부터 덜어내고, 숫자·대상·기간은 끝까지 남기세요.</p>

  <h2>내용을 먼저 쓰고 양식에 옮기는 순서</h2>

  <h3>1. 평가항목별로 따로 쓰기</h3>
  <p>2026년 예비창업패키지는 문제인식, 실현가능성, 성장전략, 팀(기업) 구성 네 항목으로 평가했습니다.</p>
  <p>한글 양식을 열기 전에 항목마다 하고 싶은 말과 근거 자료를 빈 문서에 먼저 적어 두세요.</p>

  <h3>2. 양식의 세부 질문에 맞춰 옮기기</h3>
  <p>양식 칸 제목 아래에 적힌 세부 질문을 읽고, 미리 써 둔 내용 가운데 그 질문에 답하는 부분만 골라 옮깁니다.</p>

  <h3>3. 마지막에 분량 줄이기</h3>
  <p>표가 넘치면 수식어, 반복된 배경 설명, 같은 말을 다르게 적은 문장 순서로 지웁니다.</p>

  <h3>4. 안내 문구와 예전 값 정리하기</h3>
  <p>양식에 기본으로 들어 있는 작성 안내 문구, 지난 공고의 주관기관명과 날짜를 지웁니다.</p>
  <p>안내 문구 정리 기준은 <a href="${TEMPLATE_GUIDE_PATH}">사업계획서 양식 안내문 정리 글</a>에서 자세히 다뤘습니다.</p>

  <h3>5. 제출 직전 파일 다시 열어보기</h3>
  <p>저장한 파일을 다른 컴퓨터나 뷰어에서 열어 표가 밀리거나 그림이 빠지지 않았는지 확인합니다.</p>
  <p>파일 용량이 30MB 같은 제한에 걸리지 않는지도 이때 함께 점검하세요.</p>

  <h2>같은 평가항목 이름이라도 세부 질문은 다릅니다</h2>
  <p>2026년 예비창업패키지와 <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">초기창업패키지</a>는 평가항목 이름이 같았지만 세부 내용이 달랐습니다.</p>
  <table>
    <thead>
      <tr>
        <th>평가항목</th>
        <th>예비창업패키지(2026)</th>
        <th>초기창업패키지 일반형(2026)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>문제인식</strong></td>
        <td>개발 동기, 해결방안(필요성)</td>
        <td>개발 배경 및 필요성</td>
      </tr>
      <tr>
        <td><strong>실현가능성</strong></td>
        <td>개발(개선) 방법, 경쟁력 확보 방안</td>
        <td>사업기간 내 개발 또는 구체화 계획</td>
      </tr>
      <tr>
        <td><strong>성장전략</strong></td>
        <td>시장진입 전략, 자금조달 방안</td>
        <td>차별성, 수익모델, 자금조달 방안</td>
      </tr>
      <tr>
        <td><strong>팀(기업) 구성</strong></td>
        <td colspan="2">대표자와 고용(예정) 인력이 보유한 기술역량과 노하우</td>
      </tr>
    </tbody>
  </table>
  <p>예비창업패키지 양식의 "경쟁력 확보 방안"은 초기창업패키지에서는 성장전략의 "차별성"으로 옮겨야 자연스럽습니다.</p>
  <p>한 양식의 칸을 통째로 복사해 다른 양식의 같은 이름 칸에 붙이면 질문과 답이 어긋나기 쉽습니다.</p>

  <div class="dh-cta">
    <p>독스헌트에 공고문과 한글(HWP·HWPX) 양식을 올리면 문항 구조에 맞춘 초안을 만들고, 고친 문서를 한글 파일로 내보낼 수 있습니다. 근거가 남았는지는 제출 전에 직접 확인하세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=hwp-business-plan-template&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트로 한글 양식 채우기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)</a></li>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고</a></li>
      <li><a href="${K_STARTUP_URL}" target="_blank" rel="noopener noreferrer">K-Startup 창업지원포털</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
