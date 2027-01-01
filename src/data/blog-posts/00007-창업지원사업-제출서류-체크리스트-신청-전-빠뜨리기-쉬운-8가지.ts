import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const EARLY_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const PRE_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const HOMETAX_URL = "https://www.hometax.go.kr";
const IROS_URL = "https://www.iros.go.kr";

export const post07 = {
  page: 1,
  index: 7,
  slug: "startup-support-application-documents-checklist",
  sourceUrl: "https://docshunt.ai/blog_detail/startup-support-application-documents-checklist",
  title: "창업지원사업 제출서류, 신청 때 내는 것과 서류평가 뒤에 내는 것",
  titleLines: ["창업지원사업 제출서류,", "신청 때 내는 것과", "서류평가 뒤에 내는 것"],
  titleLineBreaks: "always",
  description:
    "창업지원사업 제출서류는 신청 때 내는 사업계획서·신분 확인 서류와 서류평가 통과 뒤 요구되는 창업기업확인서·총사업자등록내역·폐업사실증명으로 나뉩니다. 2026년 예비·초기창업패키지 공고 기준으로 준비 시기와 기준일을 정리했습니다.",
  seo: {
    mainKeyword: "창업지원사업 제출서류",
    supportKeywords: ["창업기업확인서 발급 기간", "총사업자등록내역", "예비창업패키지 증빙서류", "초기창업패키지 제출서류"],
    searchIntent:
      "예비창업패키지·초기창업패키지 같은 창업지원사업에 신청할 때 어떤 서류를 언제 내야 하는지, 서류평가 통과 뒤 추가로 요구되는 증빙과 발급에 걸리는 시간을 미리 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.05.07",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.23",
    note: "신청 시 제출서류, 공공마이데이터 자동 제출, 파일 용량 제한, 가점 증빙 제출 시점, 서류평가 통과자 대상 증빙서류(창업기업확인서, 사실증명(총사업자등록내역), 사업자등록증명, 폐업사실증명, 등기사항전부증명서), 창업기업확인서 발급 기간(약 3주), 기준일, 협약체결확약서 제출 기한은 2026년 초기창업패키지(일반형) 모집공고와 2026년 예비창업패키지 수정 공고(2차)의 첨부 공고문에서 2026년 11월 23일에 확인했습니다. 두 공고는 접수가 끝난 지난 공고이며, 다음 공고의 서류 목록은 해당 공고문과 [별첨] 증빙서류 제출 목록으로 다시 확인해야 합니다. 국세청 홈택스와 대법원 인터넷등기소는 발급 창구 안내용 링크입니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_NOTICE_URL },
      { label: "국세청 홈택스", url: HOMETAX_URL },
      { label: "대법원 인터넷등기소", url: IROS_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00007-startup-documents-two-stage-checklist-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00007-startup-documents-two-stage-checklist-hero.jpg",
  paragraphs: [
    "창업지원사업 제출서류는 두 번에 나눠 냅니다. 신청할 때는 사업신청서·사업계획서·신분 확인 서류를, 서류평가 통과 뒤에는 창업기업확인서·총사업자등록내역·폐업사실증명 같은 자격 증빙을 냅니다.",
    "2026년 예비·초기창업패키지는 공공마이데이터 동의 시 신분·사업자 서류가 자동 제출됐고, 공고 첨부 양식이 아닌 사업계획서는 평가에서 제외했습니다.",
    "가점 증빙은 예비창업패키지가 신청 시 제출이었던 반면 초기창업패키지는 별도 제출이 없었습니다. 창업기업확인서는 발급에 약 3주가 걸려 결과 발표 전 미리 신청해야 합니다.",
    "서류마다 보는 기준일이 다르고, 최종 선정 뒤에는 협약체결확약서를 요청일 다음 영업일부터 3일 안에 내야 했습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>창업지원사업 제출서류</strong>는 두 번에 나눠 냅니다.</p>
  <p>신청할 때는 사업신청서, 사업계획서, 신분 확인 서류 정도만 내고, 예비창업자·창업기업 자격을 증명하는 서류는 <strong>서류평가를 통과한 뒤</strong> 따로 요구받습니다.</p>
  <p>2026년 예비창업패키지와 초기창업패키지 공고가 모두 이 순서였습니다. 문제는 두 번째 묶음에 발급 기간이 약 3주 걸리는 창업기업확인서가 들어 있다는 점입니다.</p>
  <p>결과가 나온 뒤 움직이면 늦을 수 있으니 무엇을 언제 떼야 하는지 미리 나눠 두세요.</p>

  <h2>신청할 때 내는 서류</h2>
  <p><a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고(2차)</a>와 <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형) 공고</a> 기준으로 신청 시 제출 서류는 네 가지였습니다.</p>

  <h3>사업신청서와 사업계획서</h3>
  <p>사업신청서는 K-Startup에 온라인으로 입력하고, 사업계획서는 공고에 첨부된 양식으로 작성해 파일(30MB 이내)로 올립니다.</p>
  <p>두 공고 모두 <strong>공고 첨부 양식이 아니면 평가 대상에서 제외</strong>한다고 못 박았습니다. 작년 양식이나 다른 사업 양식을 고쳐 쓰지 말고 새 양식을 내려받아 시작하세요.</p>

  <h3>신분·사업자 확인과 공공마이데이터</h3>
  <p>초기창업패키지는 신분 확인 서류와 사업자등록증명을 받았고, 공동·각자대표에 해당하면 대표자 신분증과 동의서를 함께 냈습니다.</p>
  <p>예비창업패키지도 필수 증빙과 가점 증빙을 30MB 이내 파일로 올리거나 공공마이데이터 동의로 자동 제출할 수 있었습니다.</p>
  <p>개명인·외국인처럼 K-Startup 실명 확인이 바로 안 되는 경우에는 서울신용평가정보(SCI) 사전 실명등록이 필요하며, 초기창업패키지 공고 기준 <strong>최대 3일</strong>이 걸릴 수 있습니다.</p>

  <h2>가점 증빙은 사업마다 내는 시점이 다릅니다</h2>
  <p>2026년 예비창업패키지는 인공지능(융합혁신) 대학원 졸업, 최근 2년 이내 장관급 이상 창업경진대회 수상 같은 가점 증빙을 <strong>신청할 때 함께 내야</strong> 했습니다.</p>
  <p>내지 않으면 가점을 인정하지 않았고, 세부 서류는 공고 [별첨 2] 증빙서류 제출 목록에 따로 적혀 있었습니다.</p>
  <p>반면 초기창업패키지의 CES 혁신상·기후테크 분야 가점은 별도 제출 없이 창업진흥원이나 사업계획서 본문으로 확인했습니다.</p>
  <p>가점 표의 '비고(제출서류 등)' 칸을 먼저 읽고 증빙이 필요하면 신청 파일 폴더에 함께 모아 두세요.</p>

  <h2>서류평가를 통과하면 요구되는 서류</h2>
  <p>서류평가를 통과하면 자격을 증명하는 서류를 따로 내야 하며, 요건에 맞지 않으면 발표평가나 협약 대상에서 빠집니다.</p>
  <table>
    <thead>
      <tr>
        <th>서류</th>
        <th>무엇을 확인하나</th>
        <th>요구한 사업</th>
        <th>발급 창구</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>창업기업확인서</td>
        <td>창업기업 해당 여부와 창업 기준 충족일</td>
        <td>초기창업패키지</td>
        <td>중소벤처기업부 창업기업 확인 시스템(제출처 별도 안내)</td>
      </tr>
      <tr>
        <td>사실증명(총사업자등록내역)</td>
        <td>지금까지 본인 명의로 낸 사업자 전체 이력</td>
        <td>두 사업 모두</td>
        <td rowspan="3"><a href="${HOMETAX_URL}" target="_blank" rel="noopener noreferrer">국세청 홈택스</a> 또는 세무서</td>
      </tr>
      <tr>
        <td>사업자등록증명</td>
        <td>현재 사업자의 개업일과 업종</td>
        <td>두 사업 모두</td>
      </tr>
      <tr>
        <td>폐업사실증명</td>
        <td>예전 사업자의 폐업일</td>
        <td>두 사업 모두(해당할 때)</td>
      </tr>
      <tr>
        <td>등기사항전부증명서</td>
        <td>법인 설립등기일과 대표권 여부</td>
        <td>두 사업 모두(해당할 때)</td>
        <td><a href="${IROS_URL}" target="_blank" rel="noopener noreferrer">대법원 인터넷등기소</a></td>
      </tr>
    </tbody>
  </table>
  <p>공고 목록 끝에 '등'이 붙어 있어 통과 안내문에 추가 서류가 나올 수 있습니다.</p>
  <p>예비창업자라면 총사업자등록내역을 신청 전에 먼저 떼어 보세요. 예전에 냈다가 잊은 사업자가 남아 있으면 통과 뒤에 고칠 방법이 없습니다.</p>

  <h2>창업기업확인서는 약 3주, 결과 전에 신청하세요</h2>
  <p>2026년 초기창업패키지 공고는 창업기업확인서 <strong>발급 기간(약 3주)</strong>을 고려해 미리 준비하라고 안내했습니다.</p>
  <p>접수는 2월 13일 마감, 요건검토와 선정평가는 4월까지였으므로 신청서를 낼 때 확인서도 같이 신청해 두는 편이 안전합니다. 단계별 일정은 <a href="/guides/early-startup-package#schedule">초기창업패키지 안내</a>와 <a href="/guides/startup-leap-package#schedule">창업도약패키지 안내</a>에서 볼 수 있습니다.</p>
  <p>확인서 서식의 <strong>창업 기준 충족일이 모집공고일(1월 23일) 이전</strong>(당일 포함)이어야 하므로 발급받으면 날짜부터 확인하세요.</p>
  <p>법인 전환이나 복수 사업자처럼 업력이 애매하면 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>을 먼저 참고하세요.</p>

  <h2>서류마다 보는 기준일이 다릅니다</h2>
  <p>2026년 예비창업패키지는 본인 명의 사업자·법인 대표권 미보유를 <strong>2026년 1월 22일</strong>(23일 이후 등록은 신청 가능) 기준으로 봤고, 개인사업자 폐업·법인 해산 이력 없음은 공고일 기준 최근 1개월(2026년 1월 28일~2월 27일)로 잡았습니다.</p>
  <p>초기창업패키지는 창업 3년 이내 업력을 모집공고일(<strong>2026년 1월 23일</strong>, 개업일 2023.1.23~2026.1.22) 기준으로 봤고, 채무불이행 제외 예외(채무 변제 완료 등)는 <strong>접수 마감일</strong> 기준으로 인정했습니다.</p>
  <p>공고일에 맞춰 확인만 하면 되는 서류와, 마감일까지 상태를 바꿔야 하는 서류를 따로 표시해 두세요.</p>

  <h2>최종 선정 뒤 3일 안에 낼 확약서</h2>
  <p>두 사업 모두 최종(1단계) 선정 통보를 받으면 <strong>협약체결확약서를 요청일 다음 영업일부터 3일 이내(마지막 날 17시까지)</strong> 제출해야 했습니다.</p>
  <p>기한을 넘기면 선정이 취소되고 차순위자에게 넘어갑니다. 확약서를 내면 다른 창업진흥원 창업사업화 사업 선정 절차에서 빠지니 동시 지원 시 우선순위를 미리 정해 두세요.</p>

  <h2>공고가 나오면 챙길 순서</h2>
  <ol>
    <li>공고 당일 — 사업계획서 양식과 [별첨] 증빙서류 목록을 내려받고, 신청 때 낼 가점 증빙을 표시합니다.</li>
    <li>첫 주 — 총사업자등록내역으로 이력을 확인하고, 초기창업 사업이면 창업기업확인서 신청과 K-Startup 가입·실명인증을 끝냅니다.</li>
    <li>마감 2~3일 전 — 공공마이데이터 동의 여부를 정하고 미동의 서류 파일을 첨부해 미리 접수합니다.</li>
    <li>마감 전 — '제출완료' 버튼까지 눌렀는지 확인합니다. 확인 방법은 <a href="/blog_detail/k-startup-business-plan-submission-complete">K-Startup 제출 완료 확인 글</a>을 참고하세요.</li>
    <li>서류평가 통과 뒤 — 안내문 서류의 발급일 조건을 확인해 기한 안에 제출합니다.</li>
  </ol>
  <p>이 글의 일정과 서류 기준은 모두 접수가 끝난 2026년 공고 기준이므로, 다음 공고의 [별첨] 제출 목록을 반드시 다시 확인하세요.</p>

  <div class="dh-cta">
    <p>서류 목록을 정리했다면 남은 일은 사업계획서입니다. 독스헌트에 공고문과 기업 정보를 넣으면 공고 양식과 평가 항목에 맞춰 사업계획서 초안을 정리할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-support-application-documents-checklist&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고 (2026.1.23, 2026.11.23 확인)</a></li>
      <li><a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차) (2026.3.24, 2026.11.23 확인)</a></li>
      <li><a href="${HOMETAX_URL}" target="_blank" rel="noopener noreferrer">국세청 홈택스 (2026.11.23 확인)</a></li>
      <li><a href="${IROS_URL}" target="_blank" rel="noopener noreferrer">대법원 인터넷등기소 (2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
