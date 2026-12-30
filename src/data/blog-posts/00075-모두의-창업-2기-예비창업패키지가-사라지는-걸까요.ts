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
  modifiedDate: "2026.12.30",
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
    "정부는 2026년 8월 27일 브리핑에서 도전 K-스타트업, 예비창업패키지 등 여러 예비창업 사업을 모두의 창업으로 일원화할 계획을 밝혔습니다. 2027년 예산은 12월 2일 국회에서 의결됐고, 12월에 나온 2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다.",
    "브리핑 질의응답에서는 예산 과목은 통합하되, 업력별 지원 체계를 유지할지는 2027년 사업계획에서 정한다고 답했습니다.",
    "앞서 7월 28일 설명자료에서는 흡수와 일원화가 확정 사항이 아니라고 했지만, 8월 27일 브리핑에서 정부안으로 일원화 계획이 발표됐습니다.",
    "중소벤처기업부는 7월 31일 브리핑에서 8월 중순까지 추가 행정절차를 진행한 뒤 그 무렵 2기를 시작할 것으로 예상한다고 밝혔지만, 2차 모집은 8월 20일부터 9월 17일까지 진행됐습니다.",
    "지금은 특정 양식이나 일정에 맞춰 원고를 완성하기보다 고객 문제, 검증 기록, 실행 일정과 비용처럼 어느 사업에 지원하더라도 다시 활용할 수 있는 근거를 정리해두는 편이 낫습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>정부는 2027년 예산안에서 예비창업패키지를 포함한 예비창업 사업을 모두의 창업으로 일원화할 계획을 밝혔습니다.</strong> 12월에 나온 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 중소벤처기업부의 예비창업패키지는 없습니다. 예비창업자와 다른 업종으로 창업하려는(이종창업) 기창업자가 대상인 모두의 창업 프로젝트는 2027년 2월 또는 3월 공고 예정입니다.</p>
  <div class="dh-note"><p><strong>2026년 12월 30일 업데이트</strong><br>이 글은 2026년 8월 11일에 처음 썼고, 그 뒤 세 가지가 바뀌었습니다. 첫째, 8월 27일 <a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">재정운용전략협의회 안건 사전 브리핑</a>에서 일원화 계획이 발표됐습니다. 둘째, 2차 모두의 창업이 8월 20일부터 9월 17일까지 <a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">모집</a>을 마쳤습니다. 10월 15일에는 <a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">1라운드 진출자 1만 명</a>, 12월 17일에는 <a href="${MODOO2_ROUND2_URL}" target="_blank" rel="noopener noreferrer">2라운드 진출자 2,200명</a>이 발표됐습니다. 셋째, 12월 23일 중소벤처기업부 누리집에 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>가 올라왔고, 중소벤처기업부의 예비창업패키지는 그 공고에 없습니다. 아래 8월 기준 내용은 당시 상황으로 읽어 주세요.</p></div>

  <h2>8월 27일 브리핑: 예비창업 사업을 모두의 창업으로 일원화할 계획</h2>
  <p><a href="${BUDGET_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">브리핑</a>에서 정부는 지원 목적과 대상이 같은 사업을 일원화하겠다며, 그 예로 중기부가 도전 K-스타트업, 예비창업패키지 등 여러 예비창업 사업을 모두의 창업 지원사업으로 일원화해 운영비 등 764억 원을 절감할 계획이라고 밝혔습니다.</p>
  <p>질의응답에서 초기창업패키지·창업도약패키지까지 합쳐지는지 묻자, 예산 과목 기준으로는 통합하되 업력별로 나눠 지원하는 체계는 유지되는 것으로 안다고 답하면서도, 이는 확정적으로 말하기 어렵고 2027년 사업계획에서 반영할 부분이라고 덧붙였습니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>지금 확인된 것</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>예비창업패키지</td>
        <td>2027년 정부 예산안에서 모두의 창업으로 일원화 계획. 12월에 나온 2027년 통합공고에는 중소벤처기업부의 예비창업패키지가 없음</td>
      </tr>
      <tr>
        <td>초기·도약 패키지</td>
        <td>예산 과목 통합 언급. 10월 30일 <a href="${PACKAGE_2027_HOST_URL}" target="_blank" rel="noopener noreferrer">2027년도 초기창업·창업도약 패키지 신규 주관기관 모집 공고</a>(제2026-621호)가 나왔습니다</td>
      </tr>
      <tr>
        <td>모두의 창업 2차</td>
        <td>8.20~9.17 모집, 10월 1라운드 1만 명 선발, 12월 <a href="${MODOO2_ROUND2_URL}" target="_blank" rel="noopener noreferrer">2라운드 2,200명 선발</a>(일반·기술 1,000명, 로컬 1,200명). 1라운드 미선정자 재도전 멘토링은 12.14에 끝남</td>
      </tr>
    </tbody>
  </table>
  <p>예비창업자라면 2027년에 "예창패 한글 양식 사업계획서"만 준비해 두기보다, 모두의 창업 도전신청서처럼 짧은 문항에도 옮길 수 있는 고객 문제, 검증 기록, 실행 일정과 비용을 정리해 두는 편이 안전합니다.</p>

  <h2>8월 11일 당시 확인한 내용</h2>

  <h3>7월 28일 설명자료: 당시에는 확정되지 않았다고 설명</h3>
  <p><a href="${POLICY_STATUS_URL}" target="_blank" rel="noopener noreferrer">2026년 7월 28일 대한민국 정책브리핑의 보도설명자료</a>는 중소벤처기업부가 예비창업자 지원체계 개편 방향을 검토 중이라고 밝혔습니다. 다만 예비창업패키지와 모두의 창업의 운영 방식, 초기창업패키지의 모집 규모와 운영 방식은 예산 심의 단계로 확정되지 않았다고 설명했습니다.</p>
  <p>예비창업패키지의 모두의 창업 흡수와 예비창업자 지원사업 일원화도 확정 사항이 아니며, 예산안 확정 과정에서 바뀔 수 있다고 명시했습니다. 따라서 당시에는 “2027년부터 예창패 폐지”나 “모두의 창업으로 완전 통합”으로 단정하기 일렀습니다.</p>

  <h3>7월 31일 브리핑: 2기 일정은 당시 미정</h3>
  <p>중소벤처기업부는 <a href="${SECOND_COHORT_BRIEFING_URL}" target="_blank" rel="noopener noreferrer">2026년 7월 31일 브리핑</a>에서 7월 중 보안 취약점과 개인정보 관리 개선 조치를 마쳤고, 8월 중순까지 추가 행정절차를 진행할 계획이라고 설명했습니다. 2기는 그 절차가 끝나는 무렵 시작할 것으로 예상한다고 답했지만, 접수일을 확정한 모집공고는 아니었습니다.</p>
  <p>8월 11일에는 2기 모집공고가 아직 없었고, 이후 2차 모집은 8월 20일에 시작했습니다.</p>

  <div class="dh-note">
    <p><strong>12월 30일 현재 확인된 것</strong><br>8월에 발표된 예비창업 사업 일원화 계획, 2차 모두의 창업 모집과 1·2라운드 선발 결과입니다. 2027년 통합공고에 중소벤처기업부의 예비창업패키지가 없다는 것과 모두의 창업 모집공고가 2027년 2월 또는 3월 예정이라는 것도 확인됐습니다.</p>
    <p><strong>아직 확정되지 않은 것</strong><br>2027년 모두의 창업 모집공고의 접수일, 세부 자격, 양식입니다.</p>
  </div>

  <h2>2026년 1·2차 공고와 2027년 새 모집공고 조건을 섞지 마세요</h2>
  <p><a href="${FIRST_COHORT_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업 1기 통합 모집공고</a>는 2026년 5월에, <a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 통합 모집공고</a>는 9월에 접수가 끝난 자료입니다. 두 공고의 트랙, 신청 방식, 지원 규모는 그 회차를 설명할 때는 근거가 되지만 다음 모집의 조건은 아닙니다.</p>
  <p>예비창업패키지의 2026년 모집공고도 이미 진행된 연도의 기준입니다. 2027년에 지원할 사업의 자격 기준일, 제출 양식, 지원 기간과 사업비는 그 사업의 모집공고에서 확인해야 합니다.</p>
  <table>
    <thead>
      <tr>
        <th>자료</th>
        <th>지금 확인할 수 있는 범위</th>
        <th>단정하면 안 되는 것</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>2026년 1·2차 모집공고</strong></td>
        <td>접수가 끝난 1·2차의 실제 절차와 조건</td>
        <td>다음 모집도 같은 방식이라는 판단</td>
      </tr>
      <tr>
        <td><strong>추진계획·설명자료</strong></td>
        <td>정책 방향과 현재 검토 상태</td>
        <td>최종 일정·자격·예산</td>
      </tr>
      <tr>
        <td><strong>새 모집공고</strong></td>
        <td>새 공고의 실제 신청 기준</td>
        <td>공고 전에 예상한 조건</td>
      </tr>
    </tbody>
  </table>

  <h2>지금은 양식보다 다시 쓸 수 있는 근거를 준비하세요</h2>
  <p>공고가 확정되지 않았다고 손을 놓을 필요는 없습니다. 어느 사업에 지원하더라도 다시 활용할 수 있는 사실을 먼저 정리할 수 있습니다.</p>
  <ul>
    <li><strong>고객 문제:</strong> 누구에게 어떤 상황이 반복되는지 기록합니다.</li>
    <li><strong>검증 근거:</strong> 인터뷰, 예약, 주문, 테스트 결과를 날짜와 함께 남깁니다.</li>
    <li><strong>실행 계획:</strong> 만들 산출물과 검증 순서를 월 단위로 정리합니다.</li>
    <li><strong>비용 근거:</strong> 과업별 견적과 필요한 자원을 구분합니다.</li>
    <li><strong>팀 역할:</strong> 이름과 경력보다 누가 어떤 과업을 맡을지 정합니다.</li>
  </ul>
  <p>이 자료를 한 프로그램의 문항 순서에 바로 끼워 넣지 말고, 출처와 확인 날짜가 있는 근거 묶음으로 보관하세요. 새 공고가 나오면 그때 질문과 분량에 맞춰 다시 배치할 수 있습니다.</p>

  <h2>새 공고가 나오면 네 항목부터 확인하세요</h2>
  <ol>
    <li>공고의 정확한 이름과 공고번호가 무엇인가?</li>
    <li>신청 자격의 기준일과 업력 계산 방식은 무엇인가?</li>
    <li>도전신청서 직접 입력인지 첨부 양식 제출인지?</li>
    <li>접수 플랫폼, 마감 시각, 수정·재제출 규칙은 무엇인가?</li>
  </ol>
  <p><strong class="dh-emphasis">정책 방향은 준비의 힌트이고, 모집공고는 신청의 기준입니다.</strong> 두 문서를 같은 효력으로 읽지 않아야 불필요한 재작업을 줄일 수 있습니다.</p>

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
