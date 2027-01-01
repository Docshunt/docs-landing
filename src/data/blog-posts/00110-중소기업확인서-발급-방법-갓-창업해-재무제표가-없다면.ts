import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const SMINFO_HOME_URL = "https://sminfo.mss.go.kr/";
const SOLE_GUIDE_URL = "https://sminfo.mss.go.kr/er/er/EER009R0.do";
const CORP_GUIDE_URL = "https://sminfo.mss.go.kr/er/er/EER009R2.do";
const SUBMIT_GUIDE_URL = "https://sminfo.mss.go.kr/er/er/EER003R2.do";
const NOTICE_URL = "https://sminfo.mss.go.kr/cm/cs/CCS001R0.do";
const FAQ_URL = "https://sminfo.mss.go.kr/cm/cs/CCS002R0.do";
const SCOPE_URL = "https://sminfo.mss.go.kr/sc/si/SSI015R0.do";
const RULE_URL =
  "https://www.law.go.kr/%ED%96%89%EC%A0%95%EA%B7%9C%EC%B9%99/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EB%B2%94%EC%9C%84%EB%B0%8F%ED%99%95%EC%9D%B8%EC%97%90%EA%B4%80%ED%95%9C%EA%B7%9C%EC%A0%95";

export const post110 = {
  page: 1,
  index: 1,
  slug: "sme-confirmation-certificate",
  sourceUrl: "https://docshunt.ai/blog_detail/sme-confirmation-certificate",
  title: "중소기업확인서 발급 방법, 갓 창업해 재무제표가 없다면",
  titleLines: ["중소기업확인서 발급 방법,", "갓 창업해", "재무제표가 없다면"],
  titleLineBreaks: "always",
  description:
    "중소기업확인서 발급 방법을 창업 초기 기업 기준으로 정리했습니다. 올해나 작년에 창업했다면 재무제표 없이 신청서만으로 발급받을 수 있습니다. 개인·법인별 제출서류, 유효기간, 막히는 화면과 해결 순서를 담았습니다.",
  seo: {
    mainKeyword: "중소기업확인서 발급",
    supportKeywords: ["소상공인확인서", "중소기업확인서 유효기간", "개인사업자 중소기업확인서"],
    searchIntent:
      "창업 초기 개인사업자나 신규 법인 대표가 지원사업에 낼 중소기업확인서를 어디서 어떤 서류로 발급받고 언제까지 쓸 수 있는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.25",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.25",
    note: "기업 유형별 제출서류와 발급 절차, 신청 시기, 진행 상태 안내는 2026년 11월 25일 중소기업현황정보시스템의 첫 화면 유형 안내, 발급절차 안내(개인·법인), 온라인 자료제출, 공지사항(239번, 240번), 자주하는질문(111·112·113·115·116번)에서 확인했습니다. 제출서류 생략 근거, 확인서 구분, 유효기간, 수정 발급 사유는 같은 날 국가법령정보센터의 「중소기업 범위 및 확인에 관한 규정」(중소벤처기업부고시 제2026-43호, 2026.6.16 시행) 제3조부터 제6조까지로 확인했습니다. 제출 대상 연도는 해마다 바뀌므로 신청하는 날 시스템의 유형 안내를 다시 확인해야 합니다.",
    sources: [
      { label: "중소기업현황정보시스템, 유형별 제출서류 안내", url: SMINFO_HOME_URL },
      { label: "중소기업현황정보시스템, 발급절차 안내(개인사업자)", url: SOLE_GUIDE_URL },
      { label: "중소기업현황정보시스템, 발급절차 안내(법인사업자)", url: CORP_GUIDE_URL },
      { label: "중소기업현황정보시스템, 온라인 자료제출", url: SUBMIT_GUIDE_URL },
      { label: "중소기업현황정보시스템, 공지사항", url: NOTICE_URL },
      { label: "중소기업현황정보시스템, 자주하는질문", url: FAQ_URL },
      { label: "중소기업현황정보시스템, 중소기업기준", url: SCOPE_URL },
      { label: "국가법령정보센터, 중소기업 범위 및 확인에 관한 규정", url: RULE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00110-sme-confirmation-certificate-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00110-sme-confirmation-certificate-hero.jpg",
  paragraphs: [
    "중소기업확인서는 중소기업현황정보시스템(SMINFO)에서 발급받습니다. 올해나 작년에 창업한 기업은 관계기업이나 합병·분할이 없다면 재무제표 없이 회원가입과 신청서만으로 신청할 수 있습니다.",
    "창업한 지 더 지났다면 장부 종류와 직원 원천세 신고 여부에 따라 제출 서류가 달라집니다. 온라인 제출 기업은 자료제출 완료를 확인한 뒤 신청서를 내야 오류를 피할 수 있습니다.",
    "유효기간은 발급일 기준 1년이 아니라 사업연도 기준입니다. 12월 결산이면 올해 창업한 기업도 다음 해 3월 31일까지 유효합니다.",
    "수정 신고, 관계기업 보유, 소상공인 유예검토에 해당하면 오프라인 제출이나 추가 확인이 필요해 시간이 더 걸리므로 공고를 고른 날 바로 신청하는 편이 안전합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>중소기업확인서는 <a href="${SMINFO_HOME_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템(SMINFO)</a>에서 발급받습니다.</p>
  <p><strong>올해나 작년에 창업했다면 재무제표를 내지 않아도 됩니다.</strong> 회원가입 뒤 신청서만 쓰면 끝납니다(관계기업 보유, 합병·분할 기업 등은 예외).</p>
  <p>마감 전날 꼬이는 이유는 대개 세 가지입니다. 필요 없는 세무 자료를 찾거나, 자료가 도착하기 전에 신청서를 먼저 내 오류가 나거나, 예전 확인서의 유효기간이 끝나 있는 경우입니다.</p>

  <h2>창업 연도와 장부로 고르는 제출서류</h2>
  <p>2026년 신청 기준(관계기업·합병·분할 없음 전제)으로 <a href="${SMINFO_HOME_URL}" target="_blank" rel="noopener noreferrer">시스템 유형 안내</a>를 창업 연도와 장부에 맞춰 묶었습니다.</p>
  <table>
    <thead>
      <tr>
        <th>우리 회사</th>
        <th>낼 자료</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2025년·2026년에 창업한 개인사업자 또는 설립한 법인</td>
        <td>없음(신청서만 작성)</td>
      </tr>
      <tr>
        <td>최근 3년 내내 간편장부 대상, 원천세 신고 없음</td>
        <td>없음(신청서만 작성)</td>
      </tr>
      <tr>
        <td>최근 3년 내내 간편장부 대상, 직원 원천세 신고 있음</td>
        <td>최근 1년 원천세 신고자료</td>
      </tr>
      <tr>
        <td>재무제표가 있는 개인사업자·법인, 원천세 신고 없음</td>
        <td>재무제표 등 재무자료</td>
      </tr>
      <tr>
        <td>재무제표도 있고 직원 원천세 신고도 있음</td>
        <td>재무자료와 최근 1년 원천세 신고자료</td>
      </tr>
    </tbody>
  </table>
  <p>창업일은 개인은 사업자등록증명의 <strong>사업자등록일</strong>, 법인은 등기부등본의 <strong>회사성립연월일</strong>입니다.</p>
  <p>대표자 1인이거나 일용직·프리랜서만 쓰면 '원천세 신고 없음'을 고릅니다.</p>
  <p>최근 3개년 중 복식부기 대상이 된 적이 있으면 간편장부 유형에서 빠집니다(<a href="${FAQ_URL}" target="_blank" rel="noopener noreferrer">자주하는질문 111·113번</a>).</p>
  <p>재무자료는 개인은 종합소득세 신고자료(재무제표 포함)와 부가가치세 자료, 법인은 법인세 신고자료입니다(공지 240번).</p>
  <p>창업 3년 미만 개인은 설립 연도를 뺀 자료 유무로 판단합니다(예: 2024년 창업은 2025년 재무제표). 서류 생략 근거는 <a href="${RULE_URL}" target="_blank" rel="noopener noreferrer">「중소기업 범위 및 확인에 관한 규정」</a> 제5조 제4항입니다.</p>

  <h2>온라인 제출이라면 순서를 지켜야 오류가 안 납니다</h2>
  <p>온라인으로 서류를 내는 기업은 아래 순서를 따릅니다. 반대로 오프라인 제출 대상은 <strong>신청서를 먼저 낸 뒤</strong> 자료를 보냅니다.</p>
  <ol>
    <li>국세청에 등록된 인증서로 로그인해 온라인 자료제출을 진행합니다. PDF·엑셀·이미지는 올릴 수 없고 세무대리인 전송도 가능합니다.</li>
    <li>회원가입을 마치고 기업정보를 입력합니다.</li>
    <li>자료를 보내고 최소 1시간 뒤 '제출자료 조회'에서 <strong>자료제출 완료</strong>를 확인합니다.</li>
    <li>완료를 확인한 다음 신청서를 작성해 제출합니다.</li>
    <li>진행상황을 확인한 뒤 '확인서 출력/수정'에서 출력합니다.</li>
  </ol>
  <p>3단계를 건너뛰면 <strong>'자료제출 확인요청'</strong> 오류가 뜹니다(<a href="${NOTICE_URL}" target="_blank" rel="noopener noreferrer">공지 239·240번</a>). 자료제출이 필요 없는 창업기업은 회원가입 → 신청서 작성 → 진행상황 확인 → 발급 순으로 끝납니다.</p>

  <h2>마감 전날 막히기 쉬운 네 가지</h2>
  <h3>맥이나 윈도우 7을 쓰고 있을 때</h3>
  <p><a href="${SUBMIT_GUIDE_URL}" target="_blank" rel="noopener noreferrer">온라인 자료제출 안내</a>는 맥과 윈도우 7 등을 이용제한 운영체제로 적었습니다. PC에서 막히면 모바일로 접속해 제출할 수 있습니다.</p>

  <h3>수정 신고나 기한 후 신고를 했을 때</h3>
  <p>이 자료는 온라인 제출이 안 됩니다. 신청서를 먼저 온라인으로 낸 뒤 관할 지방중소벤처기업청에 우편으로 보내야 하며, <a href="${SOLE_GUIDE_URL}" target="_blank" rel="noopener noreferrer">오프라인 발급은 수일이 걸립니다</a>.</p>

  <h3>관계기업 지분이 얽혀 있을 때</h3>
  <p>지분으로 지배·종속 관계에 있는 관계기업이 있다면 역시 신청서를 먼저 낸 뒤 자료를 오프라인으로 냅니다.</p>

  <h3>'소상공인 유예검토' 상태가 떴을 때</h3>
  <p>과거자료 제출, 필수사항 입력, 자료 반영 클릭 세 단계를 더 거쳐야 합니다. 마쳐도 발급되지 않으면 관할 지방중소벤처기업청에 문의하세요.</p>
  <p>온라인 발급 소요 시간은 공식 약속이 없으므로, 공고를 고른 날 바로 신청해 두는 편이 안전합니다.</p>

  <h2>유효기간은 발급일 1년이 아닙니다</h2>
  <p>유효기간은 <a href="${RULE_URL}" target="_blank" rel="noopener noreferrer">규정 제3조와 제6조</a>에 따라 사업연도 기준으로 정해집니다.</p>
  <p>12월 결산 기업이 2026년에 발급받는다면, 2026년 9월 1일 창업 기업은 <strong>2026년 9월 1일~2027년 3월 31일</strong>까지 유효합니다. 11월에 창업해 받아도 2027년 3월 31일에 끝납니다.</p>
  <p>2025년이나 2024년 이전 창업 기업은 <strong>2026년 4월 1일~2027년 3월 31일</strong>이 유효기간입니다. 봄 지원사업 마감일이 4월 이후라면 새로 받아야 합니다.</p>
  <p>갱신은 직전 사업연도 종료 3개월 후부터가 원칙입니다. 다만 종합소득세 미신고 <a href="${SOLE_GUIDE_URL}" target="_blank" rel="noopener noreferrer">개인기업은 대체자료로 3월 1일부터</a>, <a href="${CORP_GUIDE_URL}" target="_blank" rel="noopener noreferrer">법인은 직전 사업연도 법인세 전자신고 직후부터</a> 발급받을 수 있습니다.</p>
  <p>발급 뒤 기업명·대표자·주소·용도가 바뀌면 새로 신청하지 않고 '확인서 출력/수정'에서 고칩니다. 바뀐 사업자등록증을 팩스나 안내 이메일로 보내야 하며, 용도만 바꿀 때는 보내지 않아도 됩니다(자주하는질문 116번).</p>

  <h2>자주 묻는 질문</h2>
  <h3>소상공인확인서는 따로 신청하나요?</h3>
  <p>같은 시스템에서 같은 절차로 받습니다. 규정 제4조에 따라 중기업·소기업·소상공인을 구분해 발급하므로 확인서의 기업 구분만 확인하세요. 업종별 직원 수 기준은 <a href="/blog_detail/startup-loan-conditions">창업자금 대출 조건 글</a>에 있습니다.</p>

  <h3>예비창업자나 복수 사업자는 어떻게 하나요?</h3>
  <p>사업자등록증명이 필요해 예비창업자는 사업자등록 뒤에 신청합니다. <a href="${SCOPE_URL}" target="_blank" rel="noopener noreferrer">중소기업 기준</a>은 개인은 사업자등록 단위, 법인은 법인 전체로 판단하므로 개인사업자는 신청할 사업자번호로 발급받으세요.</p>

  <h3>창업기업확인서와 같은 서류인가요?</h3>
  <p>다릅니다. 중소기업확인서는 기업 규모를, 창업기업확인서는 창업기업 여부를 확인합니다. 창업기업확인서는 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>에서 다뤘습니다.</p>

  <div class="dh-cta">
    <p>확인서를 신청해 두었다면 남은 시간은 사업계획서에 쓰면 됩니다. 독스헌트에 공고와 기업 정보를 넣으면 양식에 맞춘 사업계획서 초안을 만들 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=sme-confirmation-certificate&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${SMINFO_HOME_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 유형별 제출서류 안내 (2026.11.25 확인)</a></li>
      <li><a href="${SOLE_GUIDE_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 발급절차 안내(개인사업자) (2026.11.25 확인)</a></li>
      <li><a href="${CORP_GUIDE_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 발급절차 안내(법인사업자) (2026.11.25 확인)</a></li>
      <li><a href="${SUBMIT_GUIDE_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 온라인 자료제출 (2026.11.25 확인)</a></li>
      <li><a href="${NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 공지사항 239번·240번 (2026.11.25 확인)</a></li>
      <li><a href="${FAQ_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 자주하는질문 111·112·113·115·116번 (2026.11.25 확인)</a></li>
      <li><a href="${SCOPE_URL}" target="_blank" rel="noopener noreferrer">중소기업현황정보시스템, 중소기업기준 (2026.11.25 확인)</a></li>
      <li><a href="${RULE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업 범위 및 확인에 관한 규정 (2026.11.25 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
