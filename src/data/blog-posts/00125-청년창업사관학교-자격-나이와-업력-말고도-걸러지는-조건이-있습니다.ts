import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const ACADEMY_2026_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176107";
const STARTUP_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const KSTARTUP_ONGOING_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const STARTUP_CERT_URL = "https://cert.k-startup.go.kr";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post125 = {
  page: 1,
  index: 1,
  slug: "youth-startup-academy-eligibility",
  sourceUrl: "https://docshunt.ai/blog_detail/youth-startup-academy-eligibility",
  title: "청년창업사관학교 자격, 나이와 업력 말고도 걸러지는 조건이 있습니다",
  titleLines: ["청년창업사관학교 자격,", "나이와 업력 말고도", "걸러지는 조건이 있습니다"],
  titleLineBreaks: "always",
  description:
    "청년창업사관학교는 39세 이하·창업 3년 이내 대표가 신청하지만, 기준일 계산, 주소지 권역, 다른 사업 수행 여부, 현금 자부담에서도 걸러집니다. 2026년 공고문으로 자격과 지원금 구조, 다음 공고 전 준비할 것을 정리했습니다.",
  seo: {
    mainKeyword: "청년창업사관학교",
    supportKeywords: ["청창사", "청년창업사관학교 신청", "청년창업사관학교 자격", "청년창업사관학교 자부담"],
    searchIntent:
      "청년창업사관학교에 지원하려는 39세 이하 예비창업자·초기 창업자가 나이·업력 말고 어떤 조건에서 걸러지는지, 지원금과 내 돈은 얼마인지, 다음 공고 전에 무엇을 준비할지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.02",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.23",
    note: "신청 자격과 기준일, 업력 판단 서류, 공동대표·법인 대표·예비창업자 조건, 경험창업자 구분, 권역별 모집 인원과 신청 가능 소재지, 신청제외 대상과 신용정보 등록자 예외, 신청이 불가한 중기부 기 참여사업 목록(참고 6)과 정책경험에서 제외되는 사업(참고 5·6), 중복 신청과 1천만 원 초과 지원금 차감, 협약체결확약서, 제출 서류, 서류·발표 심사 방법과 60점 기준, 사업화 자금과 총사업비 구성, 현물 인건비 계산식, 협약 체결 기한과 2026년 일정은 2026년 1월 30일 중소벤처기업부 공고 제2026-60호(2026년도 창업성공패키지 청년창업사관학교 기본과정 입교생 모집공고) 본문과 첨부 공고문을 K-Startup에서 2026년 12월 2일 확인했습니다. 2027년 입교생 모집 공고는 같은 날 K-Startup 모집중 공고 목록에서 찾지 못했습니다. 2027년 입교생 모집공고가 3월 예정인 것은 2027년 창업지원사업 통합공고(제2026-693호)에서 2026년 12월 23일 확인했습니다. 자부담 계산 예시는 설명을 위한 가정이며, 다음 공고의 조건과 일정은 그 공고문으로 다시 확인해야 합니다.",
    sources: [
      {
        label: "K-Startup, 2026년 창업성공패키지 청년창업사관학교 기본과정 입교생 모집 공고(공고 제2026-60호)",
        url: ACADEMY_2026_NOTICE_URL,
      },
      { label: "국가법령정보센터, 중소기업창업 지원법 시행령 제2조", url: STARTUP_DECREE_URL },
      { label: "K-Startup, 사업공고 모집중", url: KSTARTUP_ONGOING_URL },
      { label: "창업기업확인시스템", url: STARTUP_CERT_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00125-youth-startup-academy-eligibility-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00125-youth-startup-academy-eligibility-hero.jpg",
  paragraphs: [
    "청년창업사관학교는 만 39세 이하·창업 3년 이내 대표가 신청하는 중기부 사업입니다. 2026년 공고 기준 평균 7천만 원, 최대 1억 원을 지원하며 총사업비의 30% 이상은 자부담입니다.",
    "나이와 업력은 공고일 하루로 계산합니다. 재창업 등 경험창업자는 업력 7년까지, 예비창업자는 협약일 전 사업자등록 조건으로 신청할 수 있습니다.",
    "법인 최대주주 요건, 주소지·사업장 권역 선택, 같은 해 중앙부처 사업 수행 여부, 초기창업패키지 등 중기부 기참여 이력, 체납·신용정보에서 탈락하는 경우도 많습니다. 협약이 끝난 예비창업패키지 수혜자는 신청 가능합니다.",
    "총사업비는 정부지원금 70% 이하, 현금 10% 이상, 현물 20% 이하입니다. 현물이 모자라면 현금이 늘어나며, 선정 통보 후 10일 안에 현금 부담금을 내고 협약해야 합니다.",
    "2027년 모집공고는 3월 예정입니다. 공고 전 K-Startup 실명인증, 창업기업확인서 발급, 사업계획서 초안을 미리 준비해 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>청년창업사관학교는 <strong>만 39세 이하·창업 3년 이내 대표</strong>가 신청하는 중기부 사업입니다.</p>
  <p>2026년 공고 기준 <strong>평균 7천만 원, 최대 1억 원</strong>을 지원했고 총사업비의 30% 이상은 자부담이었습니다(<a href="${ACADEMY_2026_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 입교생 모집 공고</a>).</p>
  <p>나이와 업력만 맞아도 기준일, 신청 권역, 기참여 사업, 현금 자부담에서 걸러지는 경우가 많습니다.</p>
  <p>아래 기준은 2026년 공고문(제2026-60호) 기준입니다. 2027년 공고는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 3월 예정으로 실렸으니 새 공고에서 변동 사항을 확인하세요.</p>

  <h2>나이와 업력은 공고일 하루로 따집니다</h2>
  <p>2026년 공고는 공고일인 <strong>2026년 1월 30일</strong>을 기준으로 1986년 1월 31일 이후 출생, 2023년 1월 30일 이후 창업을 대상으로 했습니다.</p>
  <p>신규 창업자는 39세 이하·3년 이내, 예비창업자는 공고일 기준 사업자등록이 없는 사람(합격 시 협약일 전 등록)입니다.</p>
  <p>재창업·엑시트·사업전환·정부/지자체 창업사업 수행 경험이 있는 경험창업자는 업력 7년까지 됩니다(신청 불가 중기부 사업 제외).</p>
  <p>업력은 개인은 사업자등록증명원 개업연월일, 법인은 등기사항전부증명서 회사성립연월일로 봅니다. 포괄양수도 법인전환은 개인 개업일부터 셉니다(<a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>).</p>
  <p>신규 창업자라면 다음 공고일 전에 마흔 살이 되거나 업력 3년을 넘기면 지원할 수 없으니(경험창업자는 업력 7년 이내) 공고 시기를 계산해 두세요.</p>

  <h2>나이와 업력 외에 걸러지는 다섯 가지</h2>

  <h3>법인 대표 지분과 신청 권역</h3>
  <p>법인 대표는 실제 경영하는 최대주주여야 하며, 공동·각자대표는 신청자 본인 나이만 맞으면 됩니다.</p>
  <p>예비창업자는 주민등록 주소지, 창업기업은 본점·지점 소재지 권역 사관학교 한 곳만 고릅니다.</p>
  <p>2026년 충북·대전·전북·제주·부산 투자형만 소재지 무관하게 받았으나 권역 내 기업을 50% 이상 우선 선발했습니다. 접수 후 변경은 불가합니다.</p>

  <h3>다른 지원사업 참여 이력</h3>
  <p>같은 해 중기부·중앙부처 창업사업화 사업을 수행 중(중도 포기 포함)이면 불가합니다. 협약이 끝난 예비창업패키지 수혜자는 신청할 수 있습니다.</p>
  <p>기참여 시 불가한 사업은 창업성공패키지(청년·글로벌창업사관학교), 초기창업패키지, 창업도약패키지, TIPS 창업사업화(Pre-TIPS 제외), 창업맞춤형사업, 민관오픈이노베이션, 혁신분야 창업패키지, 창업중심대학(예비창업자 제외), 지역특화창업패키지, 재도전성공패키지, 초격차 스타트업 1000+ 프로젝트입니다.</p>

  <h3>체납·신용정보와 제외 업종</h3>
  <p>국세·지방세 체납(징수유예 포함)이나 한국신용정보원 연체·대위변제·부도 등록은 제외됩니다. 법인은 법인과 대표 모두 봅니다.</p>
  <p>개인워크아웃 채무조정합의, 개인회생 변제계획 인가, 파산 면책 확정자는 신청 가능합니다.</p>
  <p>중소기업창업 지원법 시행령 제4조 제외 업종과 휴·폐업 기업도 불가합니다. 중진공과 운영사가 상시 검토해 협약 뒤에도 탈락시킬 수 있습니다.</p>

  <h2>다른 지원사업과 같이 내도 될까</h2>
  <p>중기부·중앙부처 창업사업화 사업에 <strong>중복 신청은 가능하지만 최종 선정·협약은 한 곳만</strong> 됩니다.</p>
  <p>선정 후 요청 다음 영업일부터 5일 안에 협약체결확약서를 내면 다른 사업 선정 절차에서 빠집니다(<a href="/blog_detail/pre-startup-package-agreement-commitment-other-programs">예비창업패키지 협약체결확약서 글</a>).</p>
  <p>타 중앙부처 사업의 협약 종료일이 접수 마감일부터 3개월 이내(2026년 5월 13일까지)면 신청 가능했습니다. 기존 창업사업화 지원금 1천만 원 초과 수혜 시 초과분은 차감합니다.</p>

  <h2>1억 원을 받으려면 내 돈은 얼마가 드나</h2>
  <p>총사업비는 <strong>정부지원금 70% 이하 + 현금 10% 이상 + 현물 20% 이하</strong>로 짭니다.</p>
  <p>현물은 대표·참여직원 인건비로 채웁니다. 대표 인건비는 &lsquo;경력 인건비 × 9개월 × 2 × 참여율(30% 이상)&rsquo;으로 계산합니다.</p>
  <p>최근 3년 근로소득 원천징수 확인서가 기준이고, 소득이 없으면 최저임금과 임금직업포털 평균 연봉을 씁니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>정부지원금</th>
        <th>총사업비</th>
        <th>현금 최소</th>
        <th>현물 최대</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>평균 수준</td>
        <td>7,000만 원</td>
        <td>1억 원</td>
        <td>1,000만 원</td>
        <td>2,000만 원</td>
      </tr>
      <tr>
        <td>최대 금액</td>
        <td>1억 원</td>
        <td>약 1억 4,286만 원</td>
        <td>약 1,429만 원</td>
        <td>약 2,857만 원</td>
      </tr>
    </tbody>
  </table>
  <p>현물이 20%에 못 미치면 모자란 만큼 현금이 늘어납니다. 예를 들어 7,000만 원 지원에 현물이 1,200만 원이면 현금은 1,800만 원이 됩니다.</p>
  <p>현금은 <strong>선정 통보일부터 10일 안에</strong> 내야 협약할 수 있고, 지원금은 중간평가로 차등 지급됩니다(<a href="/blog_detail/government-grant-self-funding">정부지원사업 자부담 글</a>).</p>

  <h2>심사 기준과 2026년 일정</h2>
  <p>서류심사는 60점 이상 중 상위 1.5~2배를 뽑고 가점은 최대 3점입니다. 발표는 대표 본인이 직접 25분 안팎(발표 15분+질의응답)으로 진행하며 경력 사실 질문이 나올 수 있습니다.</p>
  <p>단계별 60점 미만은 정원이 남아도 탈락합니다. 공고 양식만 인정되며 표절률이 높으면 합격 후 취소됩니다.</p>
  <p>VC·AC 5천만 원 이상 투자, 기보 청년창업보증 우수등급 등 13가지 유형은 서류가 면제되지만 접수는 해야 합니다.</p>

  <div class="dh-note">
    <strong>2026년 일정(지난 공고)</strong>
    <p>공고 1월 30일 → 접수 2월 13일 16시까지 → 서류 3월 초 → 발표 3월 중 → 협약 3월 말 → 9개월 수행(12월까지). 모집 규모는 650명(지역특화형 435명, 투자형 215명 안팎)이었습니다.</p>
    <p>2027년 공고는 3월 예정이니 <a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup 모집중 공고</a>에서 접수일을 확인하세요.</p>
  </div>

  <h2>공고 전에 미리 해 둘 다섯 가지</h2>
  <ol>
    <li>K-Startup 가입과 실명인증을 미리 끝내세요(사전 등록 최대 3일, 대표 본인 신청).</li>
    <li>창업기업은 <a href="${STARTUP_CERT_URL}" target="_blank" rel="noopener noreferrer">창업기업확인시스템</a>에서 확인서를 받아 두세요(2026년 발표 전날까지 발급, <a href="/blog_detail/startup-company-confirmation-certificate">발급 글</a>).</li>
    <li>국세·지방세 완납과 신용정보를 확인하세요(법인은 대표 개인 포함).</li>
    <li>희망 지원금 기준으로 현금 부담금을 마련해 두세요(선정 통보 후 10일 기한).</li>
    <li>문제 정의·시장·사업화 계획 초안을 써 두고 마감 2~3일 전 제출하세요.</li>
  </ol>

  <h2>자주 묻는 질문</h2>

  <h3>폐업한 적이 있으면 불리한가요?</h3>
  <p>폐업 이력이 있으면 경험창업자(업력 7년 이내)로 신청할 수 있습니다. 과거 사업자등록 이력이 있다면 공고문 기준표를 함께 보세요.</p>
  <p>개인사업자 폐업 후 동종 업종 재창업은 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">현행 시행령</a>(2026년 9월 1일 시행)상 1년 이상 경과 기준입니다. 2026년 공고는 3년(부도·파산 2년)이었으니 새 공고 기준표를 확인하세요.</p>

  <h3>직장과 병행해도 되나요?</h3>
  <p>전업 운영 과정을 충실히 이행해야 하며 진도·교육·코칭이 부실하면 중도퇴교될 수 있습니다. 병행 계획이라면 지원 전 해당 사관학교에 확인하세요.</p>

  <div class="dh-cta">
    <p>청년창업사관학교 서류심사는 공고 양식에 맞춘 사업계획서로만 평가합니다. 독스헌트에 공고와 회사 정보를 넣으면 양식 목차에 맞춘 사업계획서 초안을 먼저 만들어 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=youth-startup-academy-eligibility&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${ACADEMY_2026_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 창업성공패키지 청년창업사관학교 기본과정 입교생 모집 공고(중소벤처기업부 공고 제2026-60호, 2026.1.30 공고, 첨부 공고문 포함, 2026.12.2 확인)</a></li>
      <li><a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 시행령 제2조 (2026.9.1 시행, 2026.12.23 확인)</a></li>
      <li><a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 사업공고 모집중 (2027년 입교생 공고 미게시 확인, 2026.12.2)</a></li>
      <li><a href="${STARTUP_CERT_URL}" target="_blank" rel="noopener noreferrer">창업기업확인시스템 (2026.12.2 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)(2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
