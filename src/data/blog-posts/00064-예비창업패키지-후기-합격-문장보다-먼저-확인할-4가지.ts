import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const MSS_PRE_STARTUP_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const BUDGET_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156775671";
const BUDGET_FINAL_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148977261";
const K_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post64 = {
  page: 1,
  index: 1,
  slug: "pre-startup-package-review-reading-checklist",
  sourceUrl: "https://docshunt.ai/blog_detail/pre-startup-package-review-reading-checklist",
  title: "예비창업패키지 후기·경쟁률, 2027년 준비에 그대로 써도 될까",
  titleLines: ["예비창업패키지 후기·경쟁률,", "2027년 준비에 그대로 써도 될까"],
  description:
    "[지난 공고] 예비창업패키지 후기와 경쟁률 글을 2026년 공고 원문과 대조했습니다. 선정 300명·서류 2배수·70점처럼 공고로 확인되는 숫자, 남의 계획서를 베꼈을 때의 제재, 모두의 창업 확대로 2027년에 달라질 점을 정리했습니다.",
  seo: {
    mainKeyword: "예비창업패키지 후기",
    supportKeywords: ["예비창업패키지 경쟁률", "예창패 후기", "예비창업패키지 2027"],
    searchIntent: "예비창업패키지 후기와 경쟁률을 찾아보며 어떤 내용을 믿어도 되는지, 2027년 준비에 그대로 써도 되는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.08",
  modifiedDate: "2026.12.23",
  verification: {
    date: "2026.12.23",
    note: "Search Console에서 이 글로 들어온 검색어(예비창업패키지 후기, 예비창업패키지 경쟁률 등)를 확인했습니다. 선정 규모, 서류평가 2배수, 70점 기준, 사업화 자금, 신청 제외 대상, 표절·대필 제재, 이의신청 기한은 중소벤처기업부 공고 제2026-207호 첨부 공고문 원문에서 2026년 12월 8일 다시 확인했습니다. 예비창업 사업 일원화 계획은 2026년 8월 27일 정책브리핑, 2027년 모두의 창업 예산과 규모는 12월 4일 정책브리핑 기사(12월 2일 국회 본회의 확정)에서 확인했습니다. 신청자 수와 경쟁률은 공고에 없어 쓰지 않았고, 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차) 제2026-207호", url: MSS_PRE_STARTUP_URL },
      { label: "정책브리핑, 2027년 예산안 재정운용전략협의회 안건 사전 브리핑(2026.8.27)", url: BUDGET_BRIEFING_URL },
      { label: "정책브리핑, 내년 중기부 예산 18조 2869억 원 확정(2026.12.4)", url: BUDGET_FINAL_URL },
      { label: "K-Startup 사업공고", url: K_STARTUP_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00064-pre-startup-package-review-competition-2027-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00064-pre-startup-package-review-competition-2027-hero.jpg",
  paragraphs: [
    "예비창업패키지 후기는 준비 순서와 발표 분위기를 엿보는 데는 쓸 만하지만, 금액·일정·경쟁률은 그대로 옮기면 안 됩니다. 2026년 공고에는 선정 300명 내외, 서류평가 통과 2배수 내외, 단계별 70점 미만 제외가 적혀 있을 뿐 신청자 수와 경쟁률은 없습니다.",
    "후기 속 사업계획서를 가져다 쓰는 일은 더 위험합니다. 공고는 고의든 과실이든 남의 사업계획서를 모방·표절·도용하면 창업사업화 지원사업 3년 참여제한과 정부지원사업비 전액 환수를 적었고, 유사성 검토는 창업진흥원이 수행하는 모든 창업지원사업 제출 계획서를 대상으로 합니다.",
    "2027년에는 판이 바뀔 수 있습니다. 정부는 2026년 8월 예비창업패키지 등 예비창업 사업을 모두의 창업으로 일원화할 계획을 밝혔고, 12월 2일 확정된 예산에서 모두의 창업은 연 2회, 총 2만 명 규모로 늘었습니다. 2026년 이전 후기의 양식·절차 팁은 새 공고와 다시 대조해야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>예비창업패키지 후기</strong>는 준비 순서와 발표장 분위기를 엿보는 데는 쓸 만합니다. 하지만 후기에 나온 금액, 일정, “몇 대 1” 같은 경쟁률은 2027년 준비에 그대로 옮기면 안 됩니다. 2026년 공고에는 선정 규모와 평가 단계별 기준만 있고 신청자 수는 없으며, 2027년에는 예비창업자 지원이 모두의 창업 쪽으로 크게 옮겨 갈 가능성이 큽니다.</p>
  <p>아래는 2026년 공고 원문과 12월 초 확정된 2027년 예산을 기준으로, 후기에서 믿어도 되는 것과 다시 확인해야 하는 것을 가른 내용입니다.</p>

  <div class="dh-note">
    <p><strong>지난 공고 안내</strong><br>이 글이 기준으로 삼은 2026년 예비창업패키지 모집(접수 3월 6일~26일)은 끝났습니다(2026년 12월 8일 확인). 중소벤처기업부의 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없고, 모두의 창업 프로젝트는 2027년 2월 또는 3월 공고 예정입니다. 새 모집공고는 <a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a>에서 확인하세요.</p>
  </div>

  <h2>경쟁률 대신 공고에 적힌 숫자</h2>
  <p>후기나 커뮤니티에 도는 경쟁률은 대부분 출처가 없습니다. <a href="${MSS_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고(제2026-207호)</a>에서 확인되는 숫자는 아래가 전부입니다.</p>
  <table>
    <thead>
      <tr>
        <th>항목</th>
        <th>2026년 공고 내용</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>선정 규모</td>
        <td>총 300명 내외. 일반분야 110명, 특화분야 190명(여성 70명, 소셜벤처 70명, 사내벤처 50팀은 별도 공고)</td>
      </tr>
      <tr>
        <td>서류평가 통과</td>
        <td>최종 선정 규모의 2배수 내외가 발표평가로 올라감</td>
      </tr>
      <tr>
        <td>점수 기준</td>
        <td>서류평가·발표평가 각각 70점 미만이면 선정 대상에서 제외</td>
      </tr>
      <tr>
        <td>주관기관별 규모</td>
        <td>신청·접수 결과에 따라 바뀔 수 있음</td>
      </tr>
    </tbody>
  </table>
  <p>그러니 공고로 말할 수 있는 건 “서류를 통과한 사람 가운데 대략 절반이 최종 선정된다” 정도입니다. 서류 단계에서 몇 명이 지원했는지는 공고에 없습니다. 어떤 후기가 정확한 경쟁률을 적었다면, 그 숫자가 어느 연도·분야·주관기관 기준인지와 출처가 있는지부터 보세요. 주관기관마다 선정 인원이 달라 같은 해에도 체감 경쟁은 다를 수 있습니다.</p>

  <h2>후기에 나온 돈과 절차, 연도부터 맞추세요</h2>
  <p>2024년이나 2025년 후기의 “1억 받았다”, “자부담 냈다” 같은 이야기는 그해 공고 기준입니다. 2026년 공고만 봐도 구조가 이렇게 정리돼 있습니다.</p>
  <ul>
    <li><strong>사업화 자금:</strong> 평균 0.4억 원. 1단계는 MVP 제작 등 준비 자금 2천만 원, 협약 중간 평가에서 50% 내외를 골라 2단계 추가 지원</li>
    <li><strong>자기부담:</strong> 없음. 총사업비가 정부지원사업비 100%</li>
    <li><strong>신청 자격 기준일:</strong> 원칙은 2026년 1월 22일 기준 본인 명의 사업자등록이 없고 법인 대표권도 없어야 함. 예외로, 직원 없이 부동산임대업만 하는 개인사업자는 협약 종료 2개월 전까지 다른 업종의 법인으로 창업할 수 있으면 신청 가능(자세한 조건은 <a href="/blog_detail/business-registration-industry-code">사업자등록 업종코드 글</a>)</li>
    <li><strong>절차:</strong> 요건검토 → 서류평가 → 인큐베이팅(서류 통과자, 현장 참석 원칙) → 발표평가 → 1단계 선정</li>
    <li><strong>주관기관:</strong> 신청할 때 1곳만 고르고, 접수 마감 뒤에는 바꿀 수 없음</li>
  </ul>
  <p>후기에 나온 준비 기간이나 단계별 일정은 이 절차가 같은 해의 것인지 확인한 뒤에만 참고하세요. 후기를 열면 맨 먼저 작성 연도와 공고번호를 메모해 두면 됩니다.</p>

  <h2>후기 속 사업계획서를 가져다 쓰면 생기는 일</h2>
  <p>“합격 사업계획서 공유” 글에서 문장을 옮겨 오고 싶은 마음이 들 수 있습니다. 공고는 이 부분을 꽤 구체적으로 막아 두었습니다.</p>
  <ul>
    <li>고의 또는 <strong>과실</strong>로 남의 사업계획서를 모방·표절·도용하면 중소벤처기업부(창업진흥원 등) 창업사업화 지원사업 <strong>3년 참여제한</strong>과 정부지원사업비 <strong>전액 환수</strong></li>
    <li>서로 합의해 함께 쓴 비슷한 계획서도 작성자 모두 같은 제재 대상</li>
    <li>비슷한지는 이번 신청서끼리만이 아니라 창업진흥원이 수행하는 모든 창업지원사업에 제출된 사업계획서와 비교</li>
    <li>사업계획서를 남이 대신 써서 내면 대신 쓴 사람과 신청자 모두 사기·업무방해죄 등으로 처벌될 수 있음</li>
  </ul>
  <p>이번 해 신청서뿐 아니라 예전에 제출된 계획서와도 비교된다는 뜻이니, 문장을 조금씩 바꿔 섞는 방식도 안전하다고 보기 어렵습니다. AI로 쓴 문장이 다른 사람 것과 비슷해지는 문제는 <a href="/blog_detail/business-plan-ai-plagiarism-similarity-check">사업계획서 표절 글</a>에서 따로 다뤘습니다.</p>
  <p>후기는 문장 대신 <strong>질문</strong>을 가져오는 용도로 쓰세요. 예를 들어 후기에 “고객 30명을 인터뷰해 결제 의사를 확인했다”는 대목이 있다면(설명을 위한 가정입니다), 가져올 것은 30이라는 숫자가 아니라 “누구를 만났고, 무엇을 물었고, 어떤 답이 나왔는지 기록했다”는 순서입니다. 내 인터뷰가 8명이어도 대상·질문·결과가 남아 있으면 그게 내 근거입니다.</p>

  <h2>커뮤니티 후기에서 건질 것과 버릴 것</h2>
  <p>카페나 커뮤니티 후기는 공고문에 없는 장면을 보여 줍니다. 대신 한 사람의 경험이라는 점을 잊지 않으면 됩니다.</p>
  <table>
    <thead>
      <tr>
        <th>건질 것</th>
        <th>버릴 것</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>발표평가에서 실제로 받은 질문의 종류</td>
        <td>“이 문장 넣으면 붙는다” 같은 단정</td>
      </tr>
      <tr>
        <td>준비에 걸린 기간과 막혔던 서류</td>
        <td>지난해 금액, 마감일, 경쟁률</td>
      </tr>
      <tr>
        <td>인큐베이팅·멘토링에서 고친 부분</td>
        <td>특정 주관기관 경험을 전국 공통처럼 쓴 설명</td>
      </tr>
      <tr>
        <td>이의신청 같은 절차를 밟아 본 경험</td>
        <td>“선정을 도와주겠다”며 대가를 요구하는 연락</td>
      </tr>
    </tbody>
  </table>
  <p>마지막 줄은 공고에도 따로 경고가 붙어 있습니다. 선정을 담보로 대가를 요구하는 제3자는 창업진흥원 누리집의 제3자 부당개입 신고로 알릴 수 있습니다. 평가 결과에 이의가 있을 때는 결과통보일 다음 날부터 6일 안에 한 번, 평가를 운영한 주관기관에 신청할 수 있었고, 날짜 세는 법은 <a href="/blog_detail/pre-startup-package-review-objection-six-days">예비창업패키지 이의신청 글</a>에 정리해 두었습니다.</p>

  <h2>2027년에는 무엇이 달라질 수 있나</h2>
  <p>2026년 8월 27일 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">2027년 예산안 사전 브리핑</a>에서 정부는 도전 K-스타트업, 예비창업패키지 등 여러 예비창업 사업을 모두의 창업 지원사업으로 일원화해 운영비 등 764억 원을 절감할 계획이라고 밝혔습니다. 그리고 12월 2일 국회 본회의에서 확정된 <a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">2027년 중소벤처기업부 예산</a>에서 모두의 창업은 연 2회, 총 2만 명 규모로 늘고 4411억 원이 배정됐습니다.</p>
  <p>12월에 나온 2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다. 다만 준비 방향은 분명해졌습니다. 예창패 한글 양식을 기준으로 짠 후기보다, 짧은 문항에 옮겨 담을 수 있는 고객 문제·검증 기록·실행 일정이 더 쓸모 있을 가능성이 큽니다. 두 사업의 관계는 <a href="/blog_detail/modoo-startup-2-pre-startup-package-status">모두의 창업 2기와 예비창업패키지 글</a>, 양식 차이는 <a href="/blog_detail/modoo-startup-business-plan-form-difference">모두의 창업 사업계획서 양식 글</a>에서 이어서 볼 수 있습니다.</p>

  <h2>자주 묻는 것</h2>
  <p><strong>예전에 예비창업패키지에 선정됐는데 다시 신청할 수 있나요?</strong><br>2026년 공고 기준으로는 어렵습니다. 예비창업패키지·초기창업패키지·창업중심대학 등 붙임 2의 사업에 선정돼 협약한 이력이 있으면(중단·중도포기 포함) 연도와 관계없이 신청 제외였습니다. 2019년 이후 예비창업패키지 수혜자 가운데 ‘최우수’ 성과평가를 받았고 공고일 기준 만 39세 이하인 경우만 예외였습니다.</p>
  <p><strong>서류평가를 면제받으면 인큐베이팅은 빠져도 되나요?</strong><br>2026년 공고는 서류평가 면제자도 인큐베이팅에 본인이 참여해야 한다고 적었습니다. 전 평가 과정에 신청자 본인이 직접 참여해야 하고, 불참하면 선정 대상에서 빠집니다.</p>
  <p><strong>새 공고는 어디서 먼저 보나요?</strong><br><a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a>에서 공고문과 첨부 사업계획서 양식을 함께 받으세요. 후기는 그 공고의 연도·분야와 맞는 것만 골라 읽는 편이 시간을 덜 씁니다.</p>

  <div class="dh-cta">
    <p>흩어진 고객 인터뷰와 실행 기록을 새 공고의 사업계획서 항목별 초안으로 옮겨 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=pre-startup-package-review-reading-checklist&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${MSS_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차) 제2026-207호 (2026.12.8 확인)</a></li>
      <li><a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 2027년 예산안 재정운용전략협의회 안건 사전 브리핑(2026.8.27)</a></li>
      <li><a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 내년 중기부 예산 18조 2869억 원 확정(2026.12.4)</a></li>
      <li><a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
