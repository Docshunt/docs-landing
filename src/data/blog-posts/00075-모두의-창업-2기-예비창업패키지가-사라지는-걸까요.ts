import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const POLICY_STATUS_URL = "https://www.korea.kr/briefing/actuallyView.do?newsId=148968906";
const SECOND_COHORT_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156772942";
const BUDGET_BRIEFING_URL = "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156775671";
const BUDGET_PASSED_URL = "https://eiec.kdi.re.kr/policy/materialView.do?num=290745";
const MODOO2_RECRUIT_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148970279";
const MODOO2_ROUND1_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156785521";
const MODOO2_ROUND2_URL = "https://eiec.kdi.re.kr/policy/materialView.do?num=291605";
const MODOO2_ROUND2_NOTICE_URL = "https://www.modoo.or.kr/notice/gQ2lOv8xXJZE";
const ROUND2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";
const PACKAGE_2027_HOST_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1072172&cbIdx=310";
const FIRST_COHORT_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066642&cbIdx=310&parentSeq=1066642";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post75 = {
  page: 1,
  index: 1,
  slug: "modoo-startup-2-pre-startup-package-status",
  sourceUrl: "https://docshunt.ai/blog_detail/modoo-startup-2-pre-startup-package-status",
  title: "모두의 창업 2기, 예비창업패키지가 사라지는 걸까요?",
  titleLines: ["모두의 창업 2기,", "예창패가 사라질까요?"],
  description:
    "모두의 창업 2기 이후 예비창업패키지는 어떻게 될까요? 2027년 통합공고에는 중소벤처기업부의 예비창업패키지가 없습니다. 8월 정부 계획부터 통합공고까지 달라진 점과 2차 진행 상황을 정리했습니다.",
  seo: {
    mainKeyword: "모두의 창업 2기",
    supportKeywords: ["예비창업패키지", "모두의 창업 모집공고", "예비창업자 지원사업"],
    searchIntent: "모두의 창업 2기와 예비창업패키지의 관계, 두 사업의 통합 여부가 공식적으로 확정됐는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.11",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.30",
    note: "2026년 12월 30일 업데이트: 2차 미선정자를 위한 재도전 멘토링이 12월 14일에 끝난 것과 2라운드 진출자 2,200명(일반·기술 1,000명, 로컬 1,200명)이 선정된 것을 확인했습니다. 2라운드 결과는 모두의 창업 플랫폼 공지(2026.12.17)와 중소벤처기업부 보도자료(2026.12.18 조간) 1쪽으로, 2차 접수 기간은 2차 통합 모집공고(제2026-511호) 9쪽으로 확인했습니다. 2026년 12월 23일 업데이트: 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없고 모두의 창업 프로젝트가 2027년 2월 또는 3월 공고 예정으로 실린 것을 확인했습니다. 2026년 11월 23일 업데이트: 2026년 8월 27일 재정운용전략협의회 안건 사전 브리핑에서 도전 K-스타트업, 예비창업패키지 등 예비창업 사업을 모두의 창업 지원사업으로 일원화할 계획(2027년 정부 예산안 기준)을 확인했고, 2차 모집(2026.8.20~9.17)과 1라운드 진출자 발표(2026.10.15) 자료를 추가했습니다. 아래는 최초 작성 당시 확인 내용입니다. 대한민국 정책브리핑의 2026년 7월 28일 보도설명자료에서 예비창업패키지의 모두의 창업 흡수와 지원사업 일원화가 확정되지 않았음을 확인했습니다. 7월 31일 중소벤처기업부 브리핑은 7월 중 보안·개인정보 조치를 마쳤고 8월 중순까지 추가 행정절차를 진행한 뒤 그 무렵 2기를 시작할 것으로 예상한다고 밝혔습니다. 2026년 8월 11일 공식 사업공고를 재확인했으나 최종 일정과 조건을 담은 2기 모집공고는 확인되지 않았습니다.",
    sources: [
      { label: "대한민국 정책브리핑, 예비창업패키지 흡수 보도 관련 설명", url: POLICY_STATUS_URL },
      { label: "중소벤처기업부, 모두의 창업 프로젝트 관련 브리핑", url: SECOND_COHORT_BRIEFING_URL },
      { label: "중소벤처기업부, 모두의 창업 프로젝트 1기 통합 모집공고", url: FIRST_COHORT_NOTICE_URL },
      { label: "대한민국 정책브리핑, 재정운용전략협의회 안건 사전 브리핑", url: BUDGET_BRIEFING_URL },
      { label: "중소벤처기업부, 2027년 중기부 예산 국회 통과 보도자료(KDI 경제교육·정보센터)", url: BUDGET_PASSED_URL },
      { label: "중소벤처기업부, 2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 공고", url: PACKAGE_2027_HOST_URL },
      { label: "대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집", url: MODOO2_RECRUIT_URL },
      { label: "대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발", url: MODOO2_ROUND1_URL },
      { label: "모두의 창업 플랫폼, [2차] 모두의 창업 2라운드 진출자 선정 결과 안내", url: MODOO2_ROUND2_NOTICE_URL },
      { label: "중소벤처기업부, 2차 모두의 창업 프로젝트 2라운드 진출자 선정 보도자료(KDI 경제교육·정보센터)", url: MODOO2_ROUND2_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: ROUND2_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00075-modoo-startup-2-pre-startup-package-status-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00075-modoo-startup-2-pre-startup-package-status-hero.jpg",
  paragraphs: [
    "정부는 2026년 8월 27일 브리핑에서 도전 K-스타트업, 예비창업패키지 등 예비창업 사업을 모두의 창업으로 일원화할 계획을 밝혔습니다. 2027년 예산은 12월 2일 국회에서 의결됐고, 12월 23일 공개된 2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다.",
    "초기창업·창업도약 패키지는 예산 과목은 통합하되 업력별 지원 체계 유지 여부는 2027년 사업계획에서 정한다고 밝혔고, 10월 30일 2027년도 신규 주관기관 모집 공고가 나왔습니다.",
    "2차 모두의 창업은 8월 20일부터 9월 17일까지 모집을 마쳤고, 10월 15일 1라운드 1만 명, 12월 17일 2라운드 2,200명(일반·기술 1,000명, 로컬 1,200명)이 선발됐습니다.",
    "2027년 모두의 창업은 2월 또는 3월 공고 예정입니다. 새 모집공고가 나오기 전에는 특정 양식보다 고객 문제, 검증 기록, 실행 일정과 비용처럼 어디에나 옮길 수 있는 근거를 모아 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다.</strong></p>
  <p>정부는 2027년 예산안에서 예비창업패키지를 포함한 예비창업 사업을 모두의 창업으로 일원화할 계획을 밝혔고, 12월 2일 예산이 국회에서 의결됐습니다.</p>
  <p>12월 23일 올라온 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에서 예비창업자와 이종창업(다른 업종 창업) 기창업자 대상 모두의 창업 프로젝트는 2027년 2월 또는 3월 공고 예정으로 안내됐습니다.</p>

  <div class="dh-note">
    <p><strong>2026년 12월 30일 업데이트</strong></p>
    <p>8월 11일 최초 작성 뒤 세 가지가 바뀌었습니다. 8월 27일 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">사전 브리핑</a>에서 일원화 계획이 발표됐고, 12월 23일 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에는 중기부 예비창업패키지가 빠졌습니다.</p>
    <p>2차 모두의 창업은 8월 20일~9월 17일 <a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">모집</a>을 마쳤고, 10월 15일 <a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">1라운드 1만 명</a>, 12월 17일 <a href="${MODOO2_ROUND2_URL}" target="_blank" rel="noopener noreferrer">2라운드 2,200명</a>이 발표됐습니다.</p>
  </div>

  <h2>8월 27일 브리핑부터 12월 통합공고까지 확인된 것</h2>
  <p>8월 27일 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">재정운용전략협의회 안건 사전 브리핑</a>에서 정부는 도전 K-스타트업, 예비창업패키지 등 예비창업 사업을 모두의 창업으로 일원화해 운영비 등 764억 원을 절감할 계획이라고 밝혔습니다.</p>
  <p>초기창업패키지·창업도약패키지에 대해서는 예산 과목은 통합하되 업력별 지원 체계 유지 여부는 2027년 사업계획에서 반영할 부분이라고 답했습니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>12월 30일 기준 확인된 내용</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>예비창업패키지</td>
        <td>2027년 예산안에서 모두의 창업으로 일원화 계획. 2027년 통합공고에 중기부 예비창업패키지 없음</td>
      </tr>
      <tr>
        <td>초기·도약 패키지</td>
        <td>예산 과목 통합 언급. 10월 30일 <a href="${PACKAGE_2027_HOST_URL}" target="_blank" rel="noopener noreferrer">2027년도 신규 주관기관 모집 공고</a>(제2026-621호) 게시</td>
      </tr>
      <tr>
        <td>모두의 창업 2차</td>
        <td>8.20~9.17 모집, 10월 1라운드 1만 명, 12월 <a href="${MODOO2_ROUND2_URL}" target="_blank" rel="noopener noreferrer">2라운드 2,200명 선발</a>(일반·기술 1,000명, 로컬 1,200명). 미선정자 재도전 멘토링 12.14 종료</td>
      </tr>
    </tbody>
  </table>
  <p>예비창업자라면 2027년에 예창패 한글 양식만 붙잡기보다, 모두의 창업 도전신청서 같은 짧은 문항에도 바로 옮길 수 있는 근거부터 모아 두는 편이 안전합니다.</p>

  <h2>8월 초 당시 정부 설명은 어땠나</h2>
  <p><a href="${POLICY_STATUS_URL}" target="_blank" rel="noopener noreferrer">2026년 7월 28일 정책브리핑 보도설명자료</a>에서는 예비창업자 지원체계 개편을 검토 중이지만 예산 심의 단계라 흡수·일원화가 확정되지 않았다고 밝혔습니다.</p>
  <p>이어 <a href="${SECOND_COHORT_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">7월 31일 중기부 브리핑</a>에서는 7월 중 보안 취약점과 개인정보 관리 개선을 마쳤고, 8월 중순까지 행정절차를 끝낸 뒤 2기를 시작할 것으로 예상한다고 설명했습니다. 실제 2차 모집은 8월 20일에 열렸습니다.</p>
  <p>이후 8월 27일 정부안 발표와 12월 통합공고 공개를 거치며 방향이 구체화됐습니다. 다만 2027년 모두의 창업 모집공고의 접수일, 세부 자격, 양식은 아직 나오지 않았습니다.</p>

  <h2>지난 공고 조건을 2027년에 그대로 대입하지 마세요</h2>
  <p><a href="${FIRST_COHORT_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업 1기 통합 모집공고</a>는 2026년 5월에, <a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 통합 모집공고</a>는 9월에 접수가 끝났습니다. 2026년 예비창업패키지 공고도 이미 지나간 연도 기준입니다.</p>
  <p>지난 공고는 당시 절차와 흐름을 참고하는 용도로만 보세요. 2027년 신청 자격 기준일, 제출 양식, 지원 기간과 사업비는 새 모집공고가 나온 뒤 그 원문으로 확정해야 합니다.</p>

  <h2>공고 전에는 어디에나 쓸 수 있는 근거부터 모으세요</h2>
  <p>공고가 나오기 전이라도 어느 지원사업에나 다시 쓰는 다섯 가지는 미리 정리할 수 있습니다.</p>

  <h3>고객 문제와 검증 근거</h3>
  <p>누구에게 어떤 불편이 반복되는지 적고, 인터뷰·예약·주문·테스트 결과를 날짜와 함께 남깁니다.</p>

  <h3>실행 계획과 비용 근거</h3>
  <p>만들 산출물과 검증 순서를 월 단위로 나누고, 과업별 견적과 필요한 자원을 구분해 둡니다.</p>

  <h3>팀 역할</h3>
  <p>이름과 경력 나열보다 누가 어떤 과업을 맡아 끝낼지 역할 중심으로 정리합니다.</p>
  <p>이 자료를 출처와 확인 날짜가 붙은 근거 묶음으로 보관해 두면, 새 공고 문항과 분량에 맞춰 바로 배치할 수 있습니다.</p>

  <h2>새 공고가 나오면 네 항목부터 확인하세요</h2>
  <ol>
    <li>공고의 정확한 이름과 공고번호</li>
    <li>신청 자격의 기준일과 업력 계산 방식</li>
    <li>도전신청서 직접 입력인지 첨부 양식 제출인지</li>
    <li>접수 플랫폼, 마감 시각, 수정·재제출 규칙</li>
  </ol>
  <p><strong class="dh-emphasis">정책 방향은 준비의 힌트이고, 모집공고는 신청의 기준입니다.</strong> 두 문서를 구분해 읽어야 공고가 나온 뒤 불필요한 재작업을 줄입니다.</p>

  <div class="dh-cta">
    <p class="dh-cta-lead">다음 모집이 열리기 전에, 신청서 초안부터 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-2-pre-startup-package-status&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${POLICY_STATUS_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 예비창업패키지 흡수 보도 관련 설명</a></li>
      <li><a href="${SECOND_COHORT_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 모두의 창업 프로젝트 관련 브리핑</a></li>
      <li><a href="${FIRST_COHORT_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 모두의 창업 프로젝트 1기 통합 모집공고</a></li>
      <li><a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 재정운용전략협의회 안건 사전 브리핑 (2026.12.30 확인)</a></li>
      <li><a href="${BUDGET_PASSED_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중기부 예산 국회 통과 보도자료(KDI 경제교육·정보센터) 1쪽 (2026.12.3, 2026.12.30 확인)</a></li>
      <li><a href="${PACKAGE_2027_HOST_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 공고 (2026.11.23 확인)</a></li>
      <li><a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집 (2026.12.30 확인)</a></li>
      <li><a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발 (2026.12.30 확인)</a></li>
      <li><a href="${MODOO2_ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업 플랫폼, [2차] 모두의 창업 2라운드 진출자 선정 결과 안내 (2026.12.17, 2026.12.30 확인)</a></li>
      <li><a href="${MODOO2_ROUND2_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2차 모두의 창업 프로젝트 2라운드 진출자 선정 보도자료(KDI 경제교육·정보센터) 1쪽 (2026.12.18, 2026.12.30 확인)</a></li>
      <li><a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호) 9쪽 (2026.12.30 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) 5쪽 (2026.12.24, 2026.12.30 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
