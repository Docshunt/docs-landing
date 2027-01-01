import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const ACT_URL = "https://www.law.go.kr/법령/1인창조기업육성에관한법률";
const DECREE_URL = "https://www.law.go.kr/법령/1인창조기업육성에관한법률시행령";
const DAEGU_DONGSEONGNO_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do?schM=view&pbancSn=175849";
const MIRAE_SERVICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=178289";
const MUNGYEONG_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179927";
const GYEONGGI_JOB_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=178792";
const INCHEON_TP_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179748";

export const post140 = {
  page: 1,
  index: 1,
  slug: "one-person-creative-company-support-center",
  sourceUrl: "https://docshunt.ai/blog_detail/one-person-creative-company-support-center",
  title: "1인 창조기업, 혼자 창업하면 다 해당될까? 법 기준과 지원센터 입주 조건",
  titleLines: ["1인 창조기업,", "혼자 창업하면", "다 해당될까?", "법 기준과", "지원센터 입주 조건"],
  titleLineBreaks: "always",
  description:
    "1인 창조기업은 혼자 창업했다고 모두 해당하지 않습니다. 법이 정한 인원·직원·업종 기준과 직원을 뽑은 뒤의 3년 특례, 1인 창조기업 지원센터 공고 5곳의 비용·기간·서류·심사를 예비창업자 눈높이로 정리했습니다.",
  seo: {
    mainKeyword: "1인 창조기업",
    supportKeywords: ["1인 창조기업 지원센터", "1인 창업", "1인 기업"],
    searchIntent:
      "혼자 창업했거나 준비 중인데 1인 창조기업에 해당하는지, 해당하면 1인 창조기업 지원센터에서 무엇을 받고 어떤 조건과 서류로 신청하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.13",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.13",
    note: "1인 창조기업의 정의, 규모 확대 뒤 특례와 예외, 지원센터의 사업, 청년·인구감소지역 우대 조항은 2026년 12월 13일 국가법령정보센터의 「1인 창조기업 육성에 관한 법률」(법률 제21284호)과 같은 법 시행령 본문으로 확인했습니다. 시행령 별표 1(제외 업종) 표는 열어 보지 못해 업종 목록은 적지 않았습니다. 지원센터의 자격, 비용, 기간, 제출서류, 심사 방식은 같은 날 K-Startup에 게시된 다섯 곳의 모집 공고 본문으로 확인했고, 첨부 공고문은 열지 않았습니다. 상황별 표의 '지원센터 공고에서 걸리는 점'과 준비 순서는 독스헌트의 정리입니다.",
    sources: [
      { label: "국가법령정보센터, 1인 창조기업 육성에 관한 법률", url: ACT_URL },
      { label: "국가법령정보센터, 1인 창조기업 육성에 관한 법률 시행령", url: DECREE_URL },
      { label: "K-Startup, 대구 동성로 1인 창조기업 지원센터 입주기업 모집", url: DAEGU_DONGSEONGNO_URL },
      { label: "K-Startup, (주)미래서비스 1인 창조기업 지원센터 입주기업 모집공고", url: MIRAE_SERVICE_URL },
      { label: "K-Startup, 문경시 1인 창조기업 지원센터 입주기업 모집 공고", url: MUNGYEONG_URL },
      {
        label: "K-Startup, 2026년 경기도일자리재단 1인 창조기업 지원센터 하반기 신규 기업 모집",
        url: GYEONGGI_JOB_URL,
      },
      {
        label: "K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고(인천테크노파크)",
        url: INCHEON_TP_URL,
      },
    ],
  },
  image: "/docshunt-assets/blog-covers/00140-one-person-creative-company-support-center-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00140-one-person-creative-company-support-center-hero.jpg",
  paragraphs: [
    "혼자 창업했다고 모두 1인 창조기업은 아닙니다. 「1인 창조기업 육성에 관한 법률」은 1인 또는 5인 미만 공동사업자가 상시근로자 없이 일하는 경우를 대상으로 하며, 부동산업 등 시행령 별표 1 업종은 뺍니다.",
    "직원을 뽑아 기준을 벗어나도 사유가 생긴 다음 연도부터 3년간은 1인 창조기업으로 봅니다. 합병했거나 창업 12개월 말일 전에 중소기업 범위를 넘은 경우는 예외입니다.",
    "1인 창조기업 지원센터는 작업공간과 회의장, 경영·법률·세무 상담을 제공합니다. 2026년 12월 확인한 공고 다섯 곳의 월 이용료는 무료부터 1인실 45만 원(부가세 별도)까지였습니다.",
    "대부분 예비창업자도 받지만 입주·선정 후 3~6개월 내 사업자등록 조건과 직장 건강보험 가입자 제한이 자주 붙습니다. 2027년 3월 30일부터는 인구감소지역 1인 창조기업도 정부 우대 대상에 추가됩니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>혼자 창업했다고 모두 1인 창조기업은 아닙니다. 법은 <strong>인원(1인 또는 5인 미만 공동사업자)</strong>, <strong>직원(상시근로자 없음)</strong>, <strong>업종(부동산업 등 제외)</strong> 세 가지를 봅니다.</p>
  <p>세 기준을 통과하면 1인 창조기업 지원센터에 입주 신청을 할 수 있습니다. 사업자가 없는 예비창업자를 받는 센터도 많습니다.</p>
  <p>다만 직장 건강보험 가입자나 재직자를 제한하는 공고가 많으니, 법 기준과 센터 조건을 함께 맞춰 보세요.</p>

  <h2>법이 정한 1인 창조기업의 범위</h2>
  <p><a href="${ACT_URL}" target="_blank" rel="noopener noreferrer">「1인 창조기업 육성에 관한 법률」</a> 제2조는 창의성과 전문성을 갖춘 1인 또는 5인 미만 공동사업자가 상시근로자 없이 일하는 경우를 대상으로 합니다.</p>
  <p>부동산업 등 <a href="${DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a> 제2조 별표 1의 제외 업종이 주된 사업이면 빠집니다. 공고문 붙임에서 내 업종코드를 먼저 대조하세요.</p>
  <p>직원을 뽑아 기준을 벗어나도 법 제3조에 따라 <strong>사유 발생 다음 연도부터 3년간</strong> 1인 창조기업으로 인정됩니다.</p>
  <p>시행령 제3조 예외는 두 가지입니다. 특례 기간 중 중소기업과 합병하거나, 창업월 포함 12개월 말일 전에 중소기업 범위를 넘은 경우입니다.</p>

  <h2>내 상황에 대입해 보기</h2>
  <p>같은 법을 근거로 해도 센터마다 걸리는 조건이 다릅니다.</p>

  <h3>혼자 개인사업자 · 공동대표(3명)</h3>
  <p>직원 없는 개인사업자는 제외 업종만 아니면 해당하지만, 미래서비스·인천테크노파크는 창업 7년 이내만 받습니다.</p>
  <p>공동대표 3명은 5인 미만이라 업종·직원 요건을 충족하면 해당할 수 있습니다. 1인실·지정석 모집 센터가 많아 공간 구성을 먼저 확인하세요.</p>

  <h3>직원 1명 채용 · 재직 중 준비</h3>
  <p>직원을 뽑았다면 3년 특례 적용 여부를 운영기관에 먼저 물어보고, 4대 사회보험 사업장가입자명부 요구 여부도 확인하세요(문경, 경기, 인천TP).</p>
  <p>법 조문엔 재직 제한이 없지만 대구 동성로, 인천테크노파크, 경기도일자리재단, 문경은 직장 건강보험 가입자·재직자를 제한합니다(문경은 사전 승인 시 예외).</p>

  <h3>예비창업자 · 부동산 임대업</h3>
  <p>법 제8조가 '1인 창조기업을 하고자 하는 자'도 지원 대상으로 둬 다섯 곳 모두 예비창업자를 받았습니다.</p>
  <p>대신 미래서비스 입주 후 3개월, 문경 입주 후 6개월, 경기도일자리재단 최종 선정 후 최대 6개월 내 사업자등록이 필요합니다. 부동산 임대 등 제외 업종은 신청에서 빠집니다.</p>

  <h2>지원센터 다섯 곳, 비용과 기간</h2>
  <p>법 제8조 기본 사업은 작업공간·회의장 제공과 경영·법률·세무 상담입니다. 실제 공고는 교육, 멘토링, 마케팅, 지식재산권, 전시회 지원을 더해 운영합니다.</p>
  <table>
    <thead>
      <tr>
        <th>센터(운영기관)</th>
        <th>월 이용료</th>
        <th>입주 기간</th>
        <th>접수(12월 13일 기준)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="${DAEGU_DONGSEONGNO_URL}" target="_blank" rel="noopener noreferrer">대구 동성로</a>(디지스타트업인큐베이터)</td>
        <td>1인실 45만·2인실 65만 원(부가세 별도, 25% 지원)</td>
        <td>12개월(+1년)</td>
        <td>수시, 2026.12.31까지</td>
      </tr>
      <tr>
        <td><a href="${MIRAE_SERVICE_URL}" target="_blank" rel="noopener noreferrer">(주)미래서비스</a>(인천 남동구)</td>
        <td>15만 원(부가세 별도)</td>
        <td>1년(+1년)</td>
        <td>2026.12.31까지</td>
      </tr>
      <tr>
        <td><a href="${INCHEON_TP_URL}" target="_blank" rel="noopener noreferrer">인천 지원센터</a>(인천테크노파크)</td>
        <td>공동형 5만 5천 원</td>
        <td>2027년 1년(최대 36개월)</td>
        <td>2027 상반기 1차 마감(12.4)</td>
      </tr>
      <tr>
        <td><a href="${GYEONGGI_JOB_URL}" target="_blank" rel="noopener noreferrer">경기도일자리재단</a>(수원)</td>
        <td>무료</td>
        <td>1년(최대 3년)</td>
        <td>2026 하반기 마감(9.11), 1개사</td>
      </tr>
      <tr>
        <td><a href="${MUNGYEONG_URL}" target="_blank" rel="noopener noreferrer">문경시 지원센터</a>(문경대 산학협력단)</td>
        <td>무료</td>
        <td>2027년 1년(최대 3년)</td>
        <td>2026.12.14 23:59 마감</td>
      </tr>
    </tbody>
  </table>
  <p>대구 동성로는 주 2회 이상 출근을 지키지 않으면 퇴소하고, 문경은 주 사업장을 센터 주소로 등록·이전할 수 있어야 합니다.</p>
  <p>경기도일자리재단은 경기도 주소·주된 사무소가 필요했고, 모집 규모도 1개사(경기)부터 10개사 내외(인천TP)까지 달랐습니다.</p>
  <p>다른 입주 공간과 비교하려면 <a href="/blog_detail/startup-incubator-move-in-cost-guide">창업보육센터 입주 비용과 조건</a> 글도 함께 보세요.</p>

  <h2>신청서에 붙는 서류와 심사</h2>
  <h3>기본 서류와 추가 증빙</h3>
  <p>공통 서류는 입주신청서, 사업계획서, 대표자 이력서, 개인정보 동의서, 건강보험 자격득실확인서, 사업자등록증(예비창업자는 사업자등록사실여부 증명원)입니다.</p>
  <p>기창업자는 직전연도 부가가치세 과세표준증명원, 법인등기부등본, 4대 사회보험 사업장가입자명부를 냅니다. 명부는 경기(고용인력 기업만)·문경(가입 기업만)과 달리 인천TP는 일괄 요구했습니다.</p>
  <p>경기도일자리재단은 국세·지방세 납입 확인서와 '1인 창조기업 정회원 확인서', 대구 동성로는 K-Startup 정회원 승인, 인천TP는 기업 실적, 문경은 가점 증빙을 받았습니다.</p>

  <h3>대표자 발표 심사</h3>
  <p>서류로 자격을 확인한 뒤 대표자 발표로 뽑는 곳이 많습니다. 문경은 발표 5분·질의응답 10분 이내, 미래서비스는 60점 미만 미선정입니다.</p>
  <p>경기도일자리재단은 창업자 역량 30, 사업계획 적정성 20, 기술성 20, 시장성 20, 입주사유·계획 10, 가점 최대 3점으로 대표자 직접 발표만 인정했습니다.</p>
  <p>현재 작업 환경과 입주 기간 산출물, 공간 활용 계획을 한 단락으로 적고 <a href="/blog_detail/business-plan-ppt-presentation-evaluation">사업계획서 PPT</a> 글로 5분 발표 장표를 맞춰 보세요.</p>

  <h2>2027년 3월부터 달라지는 것</h2>
  <p>2026년 9월 29일 개정으로 2027년 3월 30일부터 '인구감소지역 1인 창조기업' 정의가 신설됩니다. 「지방자치분권 및 균형성장에 관한 특별법」상 인구감소지역에 주된 영업소를 둔 기업입니다.</p>
  <p>같은 날부터 제15조의2로 청년 1인 창조기업(39세 이하 대표, 대표가 2명 이상이면 청년 대표의 의결권 있는 주식 수가 청년이 아닌 대표보다 많은 경우·시행령 제2조 제3항)과 함께 정부 우대 가능 대상에 들어갑니다.</p>
  <p>'우대할 수 있다'는 규정이라 실제 가점은 각 공고에서 확인해야 하며, 확인 시점엔 적용 공고가 없었습니다.</p>

  <h2>자주 묻는 것</h2>
  <h3>1인 창조기업 확인서를 따로 받아야 하나요?</h3>
  <p>대부분 사업자등록증과 건강보험 자격득실확인서로 확인합니다. 별도 확인서를 요구한 곳은 경기도일자리재단('1인 창조기업 정회원 확인서')뿐이었으니 공고 서류 칸을 따르세요.</p>

  <h3>공고는 어디서 찾나요?</h3>
  <p>K-Startup에서 '1인 창조기업'으로 검색하면 지원분야 '시설·공간·보육' 공고가 나옵니다. 상시·반기 모집이 섞여 있으니 지난 공고 시기를 함께 보세요.</p>

  <h3>예비창업자도 바로 신청할 수 있나요?</h3>
  <p>확인한 다섯 곳 모두 예비창업자를 받았습니다. 센터마다 사업자등록 기한(3~6개월)이 다르니 업종코드와 사업장 주소를 미리 정해 두세요.</p>

  <div class="dh-cta">
    <p>입주 신청서에 붙일 사업계획서가 아직 없다면, 독스헌트에 아이템 정보와 지원할 공고를 넣어 초안을 먼저 받아 보세요. 초안에 '입주가 필요한 이유와 입주 기간의 계획' 단락을 더하면 센터 신청서로 쓸 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=one-person-creative-company-support-center&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 1인 창조기업 육성에 관한 법률(법률 제21284호) 제2조·제3조·제8조·제15조의2(2026.12.13 확인)</a></li>
      <li><a href="${DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 1인 창조기업 육성에 관한 법률 시행령 제2조·제3조(2026.12.13 확인)</a></li>
      <li><a href="${DAEGU_DONGSEONGNO_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 대구 동성로 1인 창조기업 지원센터 입주기업 모집(2026.12.13 확인)</a></li>
      <li><a href="${MIRAE_SERVICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, (주)미래서비스 1인 창조기업 지원센터 입주기업 모집공고(2026.12.13 확인)</a></li>
      <li><a href="${MUNGYEONG_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 문경시 1인 창조기업 지원센터 입주기업 모집 공고(2026.12.13 확인)</a></li>
      <li><a href="${GYEONGGI_JOB_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 경기도일자리재단 1인 창조기업 지원센터 하반기 신규 기업 모집(2026.12.13 확인)</a></li>
      <li><a href="${INCHEON_TP_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고(인천테크노파크, 2026.12.13 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
