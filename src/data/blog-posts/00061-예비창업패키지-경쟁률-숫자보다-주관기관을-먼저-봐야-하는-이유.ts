import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const MSS_PRE_STARTUP_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const KISED_INSTITUTIONS_URL = "https://www.kised.or.kr/prePubDetail/index.es?mid=a10103020000&prePubId=26";
const K_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/user/board/webNOTICE_MATR_list_notice_matr.do";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post61 = {
  page: 1,
  index: 1,
  slug: "pre-startup-package-competition-managing-institution",
  sourceUrl: "https://docshunt.ai/blog_detail/pre-startup-package-competition-managing-institution",
  title: "예비창업패키지 경쟁률, 공식 숫자 대신 확인할 세 번의 관문",
  titleLines: ["예비창업패키지 경쟁률,", "공식 숫자 대신", "확인할 세 번의 관문"],
  titleLineBreaks: "always",
  description:
    "[지난 공고] 예비창업패키지 경쟁률은 확인한 공식 자료에서 찾지 못했습니다. 2026년 2차 수정 공고로 분야별 정원, 서류평가 2배수, 단계별 70점 기준, 협약 중간 50% 내외 추가 지원까지 실제로 걸러지는 관문을 정리했습니다.",
  seo: {
    mainKeyword: "예비창업패키지 경쟁률",
    supportKeywords: ["예창패 경쟁률", "예비창업패키지 주관기관", "예비창업패키지 선정 규모"],
    searchIntent: "예비창업패키지에 몇 명이 지원해 몇 명이 붙는지, 공식 경쟁률이 없다면 무엇으로 합격 가능성을 가늠해야 하는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.07",
  modifiedDate: "2026.12.23",
  verification: {
    date: "2026.12.23",
    note: "Search Console에서 '예비창업패키지 경쟁률', '예창패 경쟁률' 검색 노출을 확인했습니다. 중소벤처기업부 2026년 예비창업패키지 수정 모집공고(2차)(제2026-207호) 첨부 공고문에서 접수 기간(3.6.~3.26. 18시), 분야별 선정 규모, 서류평가 2배수 내외, 단계별 70점 미만 제외, 1단계 2천만 원과 2단계 50% 내외 추가 지원, 주관기관 26곳과 1곳 선택 규칙을 다시 확인했습니다. 2026년 전국 경쟁률은 공식 자료에서 찾지 못해 싣지 않았고, 이전 글의 접수 마감 시각(3월 24일 16시)은 2차 수정 공고 기준으로 고쳤습니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 수정 모집공고(2차)(제2026-207호)", url: MSS_PRE_STARTUP_URL },
      { label: "창업진흥원, 예비창업패키지 주관기관 현황(사전정보공표)", url: KISED_INSTITUTIONS_URL },
      { label: "K-Startup 사업공고", url: K_STARTUP_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00061-pre-startup-package-competition-three-gates-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00061-pre-startup-package-competition-three-gates-hero.jpg",
  paragraphs: [
    "2026년 예비창업패키지 경쟁률은 확인한 공식 자료에서 찾지 못했습니다. 공고문에 적힌 것은 선정 규모 300명 내외와, 신청자가 거치는 세 번의 관문입니다.",
    "서류평가에서 최종 선정 규모의 2배수 내외가 남고, 서류와 발표 단계마다 70점 미만이면 정원과 관계없이 제외됩니다. 선정된 뒤에도 협약 중간 평가에서 50% 내외만 추가 사업비를 받습니다.",
    "분야별 정원은 일반 110명, 여성 70명, 소셜벤처 70명, 사내벤처 50팀이고, 신청자는 주관기관 26곳 중 한 곳만 고를 수 있습니다. 출처가 없는 경쟁률 숫자보다 내 분야의 정원과 주관기관 프로그램을 먼저 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>예비창업패키지 경쟁률</strong>은 2026년 공고와 중소벤처기업부·창업진흥원 자료에서 공식 숫자를 찾지 못했습니다. 공고문에 적힌 것은 <strong>선정 규모 300명 내외</strong>와, 신청자가 지나야 하는 <strong>세 번의 관문</strong>입니다. 서류평가에서 최종 선정 규모의 2배수 내외가 남고, 서류와 발표 단계마다 70점 미만이면 정원과 관계없이 떨어지며, 선정 뒤 협약 중간에는 50% 내외만 추가 사업비를 받습니다.</p>
  <p>그래서 "몇 대 몇이냐"보다 <strong class="dh-emphasis">내 분야의 정원이 몇 명이고, 어느 관문에서 몇 명이 남는가</strong>를 보는 편이 준비에 쓸모가 있습니다.</p>
  <div class="dh-note">
    <p><strong>지난 공고 안내</strong></p>
    <p>이 글은 중소벤처기업부 <a href="${MSS_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 모집공고(2차)(제2026-207호)</a>를 기준으로 합니다. 접수는 2026년 3월 6일부터 3월 26일 18시까지였고 이미 끝났습니다. 중소벤처기업부의 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없으니, 2027년에 지원할 사업의 모집공고는 <a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a>에서 확인하세요.</p>
  </div>

  <h2>정원은 300명 하나가 아니라 분야별로 나뉩니다</h2>
  <p>2차 수정 공고의 선정 규모는 총 300명 내외지만, 신청자는 처음부터 분야를 골라 그 분야의 정원 안에서 경쟁합니다. 같은 공고 안에서도 줄이 따로 서는 셈입니다.</p>
  <table>
    <thead>
      <tr>
        <th>신청 분야</th>
        <th>누가 신청하나</th>
        <th>선정 규모</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>일반분야</td>
        <td>정보·통신, 기계·소재, 바이오·의료 등 전 기술 분야</td>
        <td>110명</td>
      </tr>
      <tr>
        <td>특화분야 · 여성</td>
        <td>기술창업 아이디어를 가진 여성 예비창업자</td>
        <td>70명</td>
      </tr>
      <tr>
        <td>특화분야 · 소셜벤처</td>
        <td>사회문제 해결과 수익을 함께 추구하는 소셜벤처 창업 예정자</td>
        <td>70명</td>
      </tr>
      <tr>
        <td>특화분야 · 사내벤처</td>
        <td>대기업 등에서 발굴된 분사 창업기업(별도 공고)</td>
        <td>50팀</td>
      </tr>
    </tbody>
  </table>
  <p>공고는 주관기관별 선정 규모가 신청·접수 결과에 따라 달라질 수 있다고 적었습니다. 기관별 정원이 미리 고정돼 있지 않으니, 특정 기관의 지원자가 적다는 소문만으로 유불리를 따지기는 어렵습니다.</p>

  <h2>관문 1·2: 서류에서 2배수, 단계마다 70점</h2>
  <p>평가는 요건검토, 서류평가, 인큐베이팅, 발표평가 순서로 진행됐습니다. 이 가운데 실제로 사람이 줄어드는 지점은 두 곳입니다.</p>
  <ol>
    <li><strong>서류평가:</strong> 사업계획서를 세부 항목별로 평가해 최종 선정 규모의 <strong>2배수 내외</strong>를 발표평가 대상으로 정합니다. 서류 통과자는 사업모델 구체화 교육과 멘토링(인큐베이팅)에 본인이 참석해야 하고, 그 결과는 발표평가 참고자료로 쓰입니다.</li>
    <li><strong>발표평가:</strong> 제품·서비스 개발 동기, 시장진입 전략, 성과 창출 계획, 대표자와 팀원 역량을 발표와 질의응답으로 봅니다. 고득점자 순으로 분야별 정원 안에서 선정합니다.</li>
  </ol>
  <p>여기에 정원과 상관없는 기준이 하나 더 붙습니다. 공고는 <strong>주관기관별 선정 규모와 관계없이 서류평가와 발표평가에서 각각 70점 미만이면 선정 대상에서 제외</strong>한다고 적었습니다. 지원자가 정원보다 적은 기관에 넣어도 점수가 모자라면 자리가 비는 구조입니다.</p>

  <h2>관문 3: 선정 뒤에도 절반 내외만 추가 지원</h2>
  <p>2026년 공고는 사업화 자금을 두 단계로 나눴습니다. 1단계에서는 시장조사와 최소기능제품(MVP) 제작 같은 사업화 준비 자금으로 2천만 원을 지원하고, 협약 중간에 1단계 진척도와 향후 계획을 다시 평가해 <strong>50% 내외</strong>를 골라 추가 정부지원사업비를 줍니다. 사업화 자금은 평균 4천만 원이고 자기부담은 없습니다.</p>
  <p>즉 선정 발표가 끝이 아닙니다. 사업계획서에 적은 개발 일정과 검증 계획이 중간 평가의 비교 기준이 되니, 처음부터 협약 기간 8개월 안에 실제로 해낼 수 있는 일정으로 쓰는 편이 안전합니다.</p>

  <h2>주관기관 26곳, 한 곳만 고를 수 있습니다</h2>
  <p>2차 공고의 문의처 표에는 대학과 창조경제혁신센터, 협회 등 주관기관 26곳이 실려 있습니다. 신청자는 이 중 한 곳만 고르고, 접수 마감 뒤에는 바꿀 수 없습니다. 평가 일정과 결과 안내, 선정 뒤 사업비 관리와 창업프로그램도 그 기관이 맡습니다. 사업계획서에 적은 주관기관과 K-Startup 시스템에서 고른 기관이 다르면 시스템 기준으로 평가합니다.</p>
  <p>창업진흥원은 해마다 <a href="${KISED_INSTITUTIONS_URL}" target="_blank" rel="noopener noreferrer">예비창업패키지 주관기관 현황</a>을 공개합니다. 기관을 고를 때는 경쟁률 소문보다 아래 세 가지를 먼저 비교하세요.</p>
  <ul>
    <li><strong>분야 맞춤:</strong> 내 아이템의 산업과 고객을 이해할 멘토와 프로그램이 있는가.</li>
    <li><strong>실행 지원:</strong> 협약 기간 안에 필요한 MVP 제작, 시장검증, 투자 준비를 돕는 프로그램이 있는가.</li>
    <li><strong>참여 가능성:</strong> 인큐베이팅과 발표평가는 본인 참석이 원칙입니다. 기관 위치와 대면 일정에 실제로 갈 수 있는가.</li>
  </ul>

  <h2>떠도는 경쟁률 숫자를 걸러 보는 법</h2>
  <p>커뮤니티나 후기에서 경쟁률 숫자를 봤다면, 분자와 분모가 같은 범위인지부터 확인하세요. 전국 신청자 수를 한 기관의 선정 인원으로 나눴거나, 접수자와 요건검토 통과자를 섞었거나, 다른 창업지원사업의 신청자 수를 가져온 숫자는 판단에 쓰기 어렵습니다.</p>
  <div class="dh-note">
    <p><strong>가상 예시로 계산해 보기</strong></p>
    <p>어느 주관기관 일반분야에 40명이 신청했고 그 기관에서 최종 5명을 뽑는다고 가정해 보겠습니다. 단순 경쟁률은 8대 1이지만, 서류평가에서 2배수 내외인 약 10명이 남고, 발표평가에서 5명이 남습니다. 서류에서 4명 중 1명, 발표에서 2명 중 1명이 통과하는 셈입니다. 숫자는 설명을 위해 지어낸 것이고, 실제 기관별 신청자와 선정 인원은 확인한 공식 자료에서 찾지 못했습니다.</p>
  </div>
  <p>이렇게 나눠 보면 준비 방향이 보입니다. 서류 단계에서는 사업계획서의 문제 인식과 실현 가능성 근거가, 발표 단계에서는 시장진입 전략과 팀 역량을 말로 설명하는 힘이 갈림길이 됩니다.</p>

  <h2>2027년 공고 전에 해 둘 것</h2>
  <p>예비창업자가 지원 대상에 들어 있는 모두의 창업 프로젝트는 2027년 2월 또는 3월 공고 예정입니다. 지금까지 알려진 내용은 <a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업 3기 글</a>에 정리했습니다. 공고 형식이 바뀌어도 아래 준비는 그대로 쓸 수 있습니다.</p>
  <ul>
    <li>내 아이템이 일반분야인지 특화분야 조건에 맞는지 미리 판단해 두기</li>
    <li>후보 주관기관 두세 곳의 프로그램과 위치를 비교해 두기</li>
    <li>8개월 안에 끝낼 수 있는 MVP와 검증 일정을 월 단위로 적어 두기</li>
  </ul>
  <p>지난 합격 후기를 읽는 법은 <a href="/blog_detail/pre-startup-package-review-reading-checklist">예비창업패키지 후기 글</a>에서 따로 다뤘습니다.</p>

  <div class="dh-cta">
    <p>새 공고가 나오면 분야와 주관기관, 평가 항목을 정리하고 내 사업계획서의 근거를 항목별로 연결해 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=pre-startup-package-competition-managing-institution&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 지원사업 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${MSS_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 수정 모집공고(2차)(제2026-207호)</a></li>
      <li><a href="${KISED_INSTITUTIONS_URL}" target="_blank" rel="noopener noreferrer">창업진흥원, 예비창업패키지 주관기관 현황(사전정보공표)</a></li>
      <li><a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
