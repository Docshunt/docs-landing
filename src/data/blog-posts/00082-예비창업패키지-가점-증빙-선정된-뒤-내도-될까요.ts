import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PRE_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const PRE_STARTUP_PDF_URL =
  "https://www.mss.go.kr/common/board/Download.do?bcIdx=1066579&cbIdx=310&streFileNm=236d517e-fc4d-4607-8ba0-6b2557afeb62.pdf";
const K_STARTUP_PRE_STARTUP_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const K_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const BUDGET_FINAL_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148977261";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post82 = {
  page: 1,
  index: 1,
  slug: "pre-startup-package-bonus-evidence-submission",
  sourceUrl: "https://docshunt.ai/blog_detail/pre-startup-package-bonus-evidence-submission",
  title: "예비창업패키지 가점 최대 3점, 대학원·수상·기후테크 중 무엇이 인정될까",
  titleLines: ["예비창업패키지 가점", "최대 3점,", "대학원·수상·기후테크 중", "무엇이 인정될까"],
  titleLineBreaks: "always",
  description:
    "[지난 공고] 예비창업패키지 가점은 최대 3점이었습니다. 2026년 공고 원문과 증빙서류 목록으로 AI 대학원 2점, 장관급 수상 1점, 기후테크 1점의 인정 조건과 증빙, 마감 뒤에는 보완이 안 되는 이유를 정리했습니다.",
  seo: {
    mainKeyword: "예비창업패키지 가점",
    supportKeywords: ["예창패 가점", "예비창업패키지 가점 증빙", "예비창업패키지 서류평가 면제", "예비창업패키지 우선선정"],
    searchIntent: "예비창업패키지 가점 항목이 무엇이고 몇 점인지, 내가 해당하는지, 어떤 증빙을 언제 내야 인정되는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.13",
  modifiedDate: "2026.12.23",
  verification: {
    date: "2026.12.23",
    note: "가점 항목·점수·상한, 서류평가 면제와 우선선정 대상, 가점 증빙 미제출 시 불인정 규정, 접수 기간은 중소벤처기업부 공고 제2026-207호(2026 예비창업패키지 예비창업자 수정 모집공고(2차)) 첨부 공고문 원문에서 2026년 12월 10일 다시 확인했습니다. 항목별 제출서류와 수상 인정 기간 표기는 K-Startup 같은 공고의 [별첨 2] 증빙서류 제출목록 안내, 마감일까지 내지 않으면 가점이 인정되지 않는다는 답변은 [별첨 4] 주요 질의응답(수정)에서 확인했습니다. 2027년 모두의 창업 규모는 2026년 12월 4일 정책브리핑 기사(12월 2일 국회 본회의 확정)에서 확인했습니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다. 2027년 다른 모집의 가점 항목과 점수는 모집공고가 나와야 확정됩니다.",
    sources: [
      {
        label: "중소벤처기업부, 2026 예비창업패키지 예비창업자 수정 모집공고(2차)(제2026-207호)",
        url: PRE_STARTUP_NOTICE_URL,
      },
      { label: "중소벤처기업부, 같은 공고 첨부 공고문 PDF", url: PRE_STARTUP_PDF_URL },
      {
        label: "K-Startup, 같은 공고의 [별첨 2] 증빙서류 제출목록 안내·[별첨 4] 주요 질의응답(수정)",
        url: K_STARTUP_PRE_STARTUP_URL,
      },
      { label: "정책브리핑, 2027년 중소벤처기업부 예산 확정 기사(2026.12.4)", url: BUDGET_FINAL_URL },
      { label: "K-Startup 사업공고(모집중)", url: K_STARTUP_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00082-pre-startup-package-bonus-points-max-3-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00082-pre-startup-package-bonus-points-max-3-hero.jpg",
  paragraphs: [
    "2026년 예비창업패키지 가점은 서류평가에만 붙고, 합계는 최대 3점이었습니다. 항목은 인공지능(융합혁신) 대학원 졸업 2점, 최근 2년 안의 중앙정부 주관 전국 규모 창업경진대회 장관급 이상 수상 1점, 기후테크 분야 창업 예정 1점 세 가지입니다.",
    "대학원과 수상은 졸업증명서나 상장 사본을 신청할 때 파일로 붙이고, 기후테크는 따로 낼 서류 없이 사업계획서 내용으로 확인합니다. 공고와 질의응답은 마감일까지 가점 증빙을 내지 않으면 가점을 인정하지 않는다고 적었습니다.",
    "세 항목에 모두 해당해도 4점이 아니라 3점이고, 수상을 여러 건 내도 수상 가점은 1점입니다. 도전! K-스타트업 왕중왕전 진출, 성실경영 심층평가 통과 같은 항목은 가점이 아니라 서류평가 면제나 우선선정이라 따로 봐야 합니다.",
    "2027년에는 모두의 창업이 연 2회, 총 2만 명 규모로 늘어나는 예산이 확정됐습니다. 중소벤처기업부의 예비창업패키지는 2027년 통합공고에 없고 다른 모집의 가점 항목은 모집공고가 나와야 알 수 있으니, 졸업증명서와 상장 사본은 지금 PDF로 만들어 두고 새 공고의 가점 표와 다시 대조하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>2026년 예비창업패키지 가점은 최대 3점이었습니다.</strong> 인공지능(융합혁신) 대학원 졸업 2점, 장관급 이상 창업경진대회 수상 1점, 기후테크 분야 창업 예정 1점, 이렇게 세 항목뿐입니다. 대학원과 수상은 신청할 때 증빙 파일을 함께 올려야 하고, 마감일까지 올리지 않으면 가점이 인정되지 않습니다.</p>
  <p>가점은 서류평가 점수에만 더해집니다. 서류평가 면제, 우선선정처럼 비슷해 보이는 혜택은 점수가 아니라 평가 단계를 건너뛰는 제도라 대상과 서류가 다릅니다. 아래는 공고문, 증빙서류 목록, 질의응답 세 문서를 맞춰 본 내용입니다.</p>

  <div class="dh-note">
    <p><strong>지난 공고 안내</strong><br>이 글이 기준으로 삼은 2026년 예비창업패키지 모집(접수 3월 6일~26일 18시)은 끝났습니다(2026년 12월 10일 확인). 중소벤처기업부의 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없습니다. 2027년에 지원할 다른 사업의 가점 항목과 점수는 모집공고가 나와야 확정되니 <a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a>에서 확인하세요.</p>
  </div>

  <h2>가점 세 항목과 내야 할 증빙</h2>
  <p><a href="${PRE_STARTUP_PDF_URL}" target="_blank" rel="noopener noreferrer">2026년 수정 공고(제2026-207호)</a>의 ‘서류평가 가점 및 면제 항목’ 표와 <a href="${K_STARTUP_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">K-Startup 공고</a>에 붙은 [별첨 2] 증빙서류 제출목록을 합치면 이렇습니다.</p>
  <table>
    <thead>
      <tr>
        <th>항목</th>
        <th>점수</th>
        <th>인정 조건</th>
        <th>증빙</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>인공지능(융합혁신) 대학원 졸업</strong></td>
        <td>2점</td>
        <td>공고일 기준 졸업해 졸업증명서를 가진 사람. 인공지능대학원 10곳, 인공지능융합혁신대학원 9곳만 해당</td>
        <td>졸업증명서 1부 스캔본</td>
      </tr>
      <tr>
        <td><strong>창업경진대회 수상</strong></td>
        <td>1점</td>
        <td>최근 2년 안에 중앙정부가 주관한 전국 규모 창업경진대회에서 장관급 이상 훈격으로 수상</td>
        <td>입상실적 증명원 또는 상장 사본 1부</td>
      </tr>
      <tr>
        <td><strong>기후테크 분야 창업 예정</strong></td>
        <td>1점</td>
        <td>클린테크, 카본테크, 에코테크, 푸드테크, 지오테크 세부유형에 해당하는 창업</td>
        <td>따로 내지 않음. 사업계획서 내용으로 확인</td>
      </tr>
    </tbody>
  </table>
  <p>대학원 항목은 학교 이름만 맞으면 되는 것이 아닙니다. 증빙서류 목록은 학과를 옮긴 경우 최종 학위가 인공지능(융합혁신) 분야일 때만 인정한다고 적었습니다. 수상 항목도 장관상보다 낮은 훈격이거나 중앙정부가 주관하지 않은 대회라면 조건에 맞지 않습니다.</p>
  <p>파일은 사업계획서 양식 안에 스캔본을 붙여도 되고, 따로 낼 때는 PDF 한 파일로 합쳐야 합니다. ZIP 파일은 받지 않는다고 적혀 있습니다.</p>

  <h2>세 항목에 다 해당해도 3점에서 멈춥니다</h2>
  <p>세 점수를 더하면 4점이지만 공고는 가점을 ‘최대 3점’으로 묶었습니다. 수상 실적이 여러 건이어도 수상 가점은 1점이 최대입니다.</p>
  <div class="dh-note">
    <p><strong>가정한 예시</strong><br>카이스트 인공지능대학원을 졸업했고, 2025년에 장관상을 두 번 받았고, 폐배터리 재활용 사업을 준비하는 예비창업자라면 계산은 2점 + 1점(수상 두 건이어도 1점) + 1점 = 4점입니다. 실제 반영은 상한인 3점입니다. 이 사람이 상장 사본을 빠뜨렸다면 대학원 2점과 기후테크 1점으로도 3점을 채울 수 있습니다.</p>
  </div>
  <p>거꾸로 대학원 졸업증명서를 빠뜨리면 2점이 한꺼번에 빠집니다. 여러 항목에 해당한다면 점수가 큰 항목의 증빙부터 챙기는 편이 안전합니다.</p>

  <h2>서류평가 면제·우선선정은 가점과 다른 칸입니다</h2>
  <p>같은 표 아래쪽에 있는 항목은 점수를 더해 주지 않고 평가 단계를 건너뛰게 합니다. 증빙 방식도 항목마다 다릅니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>대상(2026년 공고)</th>
        <th>증빙</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>서류평가 면제</strong></td>
        <td>2025년 도전! K-스타트업 왕중왕전 진출자, 2025년 중기부 OpenData X AI 챌린지 본선 진출자</td>
        <td>제출 불필요(창업진흥원 확인)</td>
      </tr>
      <tr>
        <td><strong>서류평가 면제</strong></td>
        <td>성실경영 심층평가를 통과한 만 39세 이하 청년</td>
        <td>성실경영 심층평가 통과 확인증 스캔본</td>
      </tr>
      <tr>
        <td><strong>우선선정</strong></td>
        <td>2025년 왕중왕전 대상·최우수상 수상자(수상 아이템과 핵심 요소가 같은 경우만), 2025년 사전 인큐베이팅 우수 수료자(주관기관별 상위 3인)</td>
        <td>제출 불필요(창업진흥원 확인)</td>
      </tr>
    </tbody>
  </table>
  <p>면제나 우선선정 대상이어도 사업 신청과 사업계획서 제출은 해야 하고, 신청자격도 갖춰야 합니다. 왕중왕전 면제는 진출한 아이템과 핵심 요소가 같아야 하고 팀당 1회, 팀원 중 1명만 쓸 수 있습니다.</p>

  <h2>마감 뒤에 내는 서류는 따로 있습니다</h2>
  <p>“증빙은 서류평가 통과하고 내면 된다”는 말이 도는 이유는 다른 서류 때문입니다. [별첨 2]는 신분증 같은 공통서류, 가점 증빙, 부동산 임대업 보유자 증빙은 신청할 때 내고, 사실증명(총사업자등록내역)이나 폐업사실증명 같은 창업 여부 확인 서류는 서류평가 통과자만 주관기관 안내에 따라 낸다고 나눠 적었습니다.</p>
  <p>가점 증빙은 앞쪽 묶음입니다. [별첨 4] 질의응답도 모집 마감일까지 가점 증빙을 내지 않으면 가점이 인정되지 않는다고 답했습니다. 선정 뒤나 서류평가 뒤에 보완할 기회는 공고에 없습니다.</p>

  <h2>수상 인정 기간은 문서마다 열흘 차이가 났습니다</h2>
  <p>공고문 표와 [별첨 2]의 목록 표는 수상 인정 기간을 2024년 2월 27일~2026년 2월 26일로 적었습니다. 그런데 같은 [별첨 2] 안의 수상 증빙 안내(붙임 3)에는 2024년 2월 17일~2026년 2월 16일로 적혀 있었습니다.</p>
  <p>수상일이 2024년 2월 17~26일이나 2026년 2월 17~26일에 걸리면 어느 표기를 따르느냐에 따라 결과가 달라질 수 있습니다. 이런 경계에 걸린다면 추측으로 붙이지 말고 접수 전에 창업진흥원이나 주관기관에 기준을 물어 기록해 두세요. 새 공고에서도 본문과 별첨의 날짜를 한 번씩 맞춰 보는 습관이 필요합니다.</p>

  <h2>기후테크 1점은 사업계획서 문장으로 받습니다</h2>
  <p>기후테크는 증빙 파일이 없습니다. 공고는 이 항목을 ‘사업계획서 내용으로 확인’한다고만 적었으니, 평가위원이 계획서를 읽고 세부유형에 해당한다고 판단할 수 있어야 합니다. 공고에 나온 세부유형은 탄소중립녹색성장위원회의 2023년 분류를 따릅니다.</p>
  <ul>
    <li>클린테크: 재생에너지, 에너지신산업, 탈탄소에너지</li>
    <li>카본테크: 탄소포집, 공정혁신, 모빌리티</li>
    <li>에코테크: 자원순환, 폐기물절감, 업사이클링</li>
    <li>푸드테크: 대체식품, 스마트식품, 애그테크</li>
    <li>지오테크: 우주기상, 기후적응, AI·데이터금융</li>
  </ul>
  <p>공고에 작성 방법이 따로 있지는 않습니다. 다만 아이템 소개 첫 문단에 어느 세부유형인지와 줄이는 탄소·폐기물이 무엇인지를 한 문장으로 적어 두면, 평가위원이 계획서 전체를 뒤져 판단할 필요가 줄어듭니다. 예를 들어 “커피 찌꺼기를 수거해 화분으로 만드는 업사이클링(에코테크) 사업”처럼 쓰는 식입니다.</p>

  <h2>2027년을 준비한다면 지금 할 일</h2>
  <p>2026년 12월 2일 국회에서 확정된 <a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">2027년 중소벤처기업부 예산</a>에서 모두의 창업은 연 2회, 총 2만 명 규모로 늘었습니다. 모집공고는 2027년 2월 또는 3월에 나올 예정이고, 가점 항목과 점수는 그 공고에서 확인해야 합니다. 두 사업의 관계는 <a href="/blog_detail/pre-startup-package-review-reading-checklist">예비창업패키지 후기·경쟁률 글</a>에서 따로 정리했습니다.</p>
  <ol>
    <li>대학원 졸업증명서, 상장 사본이나 입상실적 증명원을 지금 발급받아 PDF 한 파일로 만들어 둡니다.</li>
    <li>상장마다 주최 기관, 훈격, 수상일을 적은 표를 만들어 둡니다. 새 공고의 인정 기간이 나오면 바로 대조할 수 있습니다.</li>
    <li>기후테크에 해당할 수 있다면 아이템 소개 문장에 세부유형을 넣어 둡니다.</li>
    <li>새 공고가 나오면 본문 가점 표와 별첨 증빙 목록의 날짜·제출 방식을 맞춰 보고, 최종 제출 화면에서 첨부가 올라갔는지 확인합니다.</li>
  </ol>

  <div class="dh-cta">
    <p>가점 증빙을 정리했다면 남은 것은 사업계획서 본문입니다. 독스헌트에서 공고 양식에 맞춘 사업계획서 초안을 만들고 빠진 항목을 점검해 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=pre-startup-package-bonus-evidence-submission&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026 예비창업패키지 예비창업자 수정 모집공고(2차)(제2026-207호)</a></li>
      <li><a href="${PRE_STARTUP_PDF_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 같은 공고 첨부 공고문 PDF</a></li>
      <li><a href="${K_STARTUP_PRE_STARTUP_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 같은 공고의 [별첨 2] 증빙서류 제출목록 안내·[별첨 4] 주요 질의응답(수정)</a></li>
      <li><a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 2027년 중소벤처기업부 예산 확정 기사(2026.12.4)</a></li>
      <li><a href="${K_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고(모집중)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
