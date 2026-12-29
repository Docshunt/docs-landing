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
  modifiedDate: "2026.12.13",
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
    "혼자 창업했다고 모두 1인 창조기업은 아닙니다. 「1인 창조기업 육성에 관한 법률」은 1인 또는 5인 미만의 공동사업자가 상시근로자 없이 사업을 하는 경우를 1인 창조기업으로 보고, 부동산업 등 시행령 별표 1의 업종은 뺍니다.",
    "직원을 뽑아 규모가 커져 기준을 벗어나면, 그 사유가 생긴 다음 연도부터 3년 동안은 1인 창조기업으로 봅니다. 다른 기업과 합병했거나, 창업한 지 12개월이 되는 달 말일 전에 중소기업 범위를 넘은 경우는 예외입니다.",
    "1인 창조기업 지원센터는 법 제8조에 따라 정부가 지정하는 곳으로, 작업공간과 회의장, 경영·법률·세무 상담을 제공합니다. 2026년 12월 K-Startup에 올라온 공고 다섯 곳의 월 이용료는 무료부터 1인실 45만 원(부가세 별도)까지였습니다.",
    "법은 1인 창조기업을 하려는 사람도 지원센터의 지원 대상으로 적고 있고, 실제 공고도 대부분 예비창업자를 받았습니다. 대신 입주 뒤 3개월이나 6개월, 또는 최종 선정 뒤 6개월 안에 사업자등록을 하라는 조건과, 직장 건강보험 가입자나 다른 회사 재직자를 받지 않는다는 조건이 자주 붙습니다.",
    "신청 서류는 입주신청서와 사업계획서, 대표자 이력서, 건강보험 자격득실확인서, 사업자등록증 또는 사업자등록사실여부 증명원이 기본이고, 서류심사로 자격을 본 뒤 대표자 발표로 고르는 곳이 많았습니다.",
    "2026년 9월 29일 법 개정으로 2027년 3월 30일부터 인구감소지역에 주된 영업소를 둔 1인 창조기업도 청년 1인 창조기업과 함께 우대할 수 있는 대상에 들어갑니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>혼자 창업했다고 모두 1인 창조기업은 아닙니다. 법은 <strong>인원(1인 또는 5인 미만 공동사업자)</strong>, <strong>직원(상시근로자 없음)</strong>, <strong>업종(부동산업 등 제외)</strong> 세 가지를 봅니다. 셋을 통과하면 전국의 1인 창조기업 지원센터에 입주를 신청할 수 있고, 아직 사업자가 없는 예비창업자를 받는 센터도 많습니다.</p>
  <p>다만 센터 공고에는 법에 없는 조건이 하나 더 붙곤 합니다. 회사에 다니면서 준비하는 사람, 즉 직장 건강보험 가입자를 받지 않는 곳이 많습니다. 아래에서 법 기준을 먼저 보고, 내 상황에 대입한 뒤, 실제 공고 다섯 곳의 비용과 서류를 정리했습니다.</p>

  <h2>법이 정한 1인 창조기업의 범위</h2>
  <p><a href="${ACT_URL}" target="_blank" rel="noopener noreferrer">「1인 창조기업 육성에 관한 법률」</a> 제2조는 1인 창조기업을 "창의성과 전문성을 갖춘 1인 또는 5인 미만의 공동사업자로서 상시근로자 없이 사업을 영위하는 자"로 정합니다. 괄호 안에 부동산업 등 대통령령으로 정하는 업종을 하는 사람은 뺀다고 적혀 있습니다.</p>
  <ul>
    <li><strong>인원:</strong> 대표 혼자이거나, 대표를 포함한 공동사업자가 5명 미만이어야 합니다.</li>
    <li><strong>직원:</strong> 상시근로자가 없어야 합니다.</li>
    <li><strong>업종:</strong> <a href="${DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a> 제2조는 주된 사업이 별표 1에 해당하면 제외한다고 정합니다. 별표의 업종 목록은 센터 공고문 붙임에도 실려 있으니, 신청 전에 내 업종코드와 맞춰 보세요.</li>
  </ul>
  <p>직원을 뽑았다고 바로 자격을 잃지는 않습니다. 법 제3조는 규모 확대 때문에 1인 창조기업에 해당하지 않게 되면, <strong>그 사유가 생긴 연도의 다음 연도부터 3년간</strong>은 1인 창조기업으로 본다고 정합니다. 시행령 제3조는 이 특례가 적용되지 않는 경우를 두 가지 둡니다. 특례 기간에 중소기업과 합병한 경우, 그리고 창업한 달부터 12개월이 되는 달 말일 전에 규모가 커져 중소기업에 해당하지 않게 된 경우입니다.</p>

  <h2>내 상황에 대입해 보기</h2>
  <p>왼쪽 열은 법 조문으로 판단한 것이고, 오른쪽 열은 이번에 확인한 지원센터 공고에서 실제로 걸리는 조건입니다. 같은 법을 근거로 해도 센터마다 조건이 달라서, 오른쪽 열은 신청할 센터 공고로 다시 확인해야 합니다.</p>
  <table>
    <thead>
      <tr>
        <th>상황</th>
        <th>법 기준</th>
        <th>지원센터 공고에서 걸리는 점</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>혼자 개인사업자, 직원 없음</td>
        <td>업종이 제외 업종만 아니면 해당</td>
        <td>창업 7년 이내만 받는 곳이 있습니다(미래서비스, 인천테크노파크).</td>
      </tr>
      <tr>
        <td>친구 두 명과 공동대표(3명)</td>
        <td>5인 미만 공동사업자라 해당할 수 있음</td>
        <td>1인실·지정석 단위로 모집하는 곳이 많아 공간 구성을 먼저 확인합니다.</td>
      </tr>
      <tr>
        <td>창업 2년 차에 직원 1명 채용</td>
        <td>'상시근로자 없이'에서 벗어나지만 규모 확대에 따른 3년 특례 대상이 될 수 있음</td>
        <td>4대 사회보험 사업장가입자명부를 내라는 곳이 있습니다(문경, 경기도일자리재단, 인천테크노파크).</td>
      </tr>
      <tr>
        <td>회사에 다니며 퇴사 전 준비</td>
        <td>법 조문에는 재직 여부 기준이 없음</td>
        <td>직장 건강보험 가입자나 재직자를 받지 않는 곳이 많습니다(대구 동성로, 인천테크노파크, 경기도일자리재단, 문경). 문경은 센터가 미리 승인하면 입주할 수 있다고 적었습니다.</td>
      </tr>
      <tr>
        <td>아직 사업자등록 전</td>
        <td>법 제8조는 지원센터가 '1인 창조기업을 하고자 하는 자'도 지원한다고 정함</td>
        <td>입주 뒤 3개월(미래서비스), 입주 뒤 6개월(문경), 최종 선정 뒤 최대 6개월(경기도일자리재단) 안에 사업자등록을 해야 합니다.</td>
      </tr>
      <tr>
        <td>주된 사업이 부동산 임대</td>
        <td>제외 업종이라 해당하지 않음</td>
        <td>제외 업종 운영 기업은 신청 대상에서 빠집니다(미래서비스 공고).</td>
      </tr>
    </tbody>
  </table>
  <p>공동대표 3명이 해당'할 수 있다'고 적은 이유는 업종과 직원 조건을 함께 통과해야 하기 때문입니다. 직원 채용이 법 제3조의 '규모 확대'에 해당하는지도 조문이 따로 풀어 두지 않았으니, 특례를 근거로 신청할 때는 운영기관에 먼저 물어보세요.</p>

  <h2>지원센터 다섯 곳, 비용과 기간</h2>
  <p>법 제8조가 정한 지원센터의 사업은 작업공간과 회의장 제공, 경영·법률·세무 같은 상담입니다. 실제 공고들은 여기에 교육, 전문가 멘토링, 홍보·마케팅, 지식재산권, 전시회 참가 같은 사업화 지원을 더해 내걸었습니다. 무엇을 얼마나 주는지는 센터마다 다릅니다.</p>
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
        <td>1인실 45만 원, 2인실 65만 원(부가세 별도), 입주비용의 25% 지원</td>
        <td>12개월, 연장심사로 1년 연장</td>
        <td>수시 접수, 2026.12.31까지</td>
      </tr>
      <tr>
        <td><a href="${MIRAE_SERVICE_URL}" target="_blank" rel="noopener noreferrer">(주)미래서비스</a>(인천 남동구)</td>
        <td>15만 원(부가세 별도)</td>
        <td>1년, 평가 뒤 1년 연장</td>
        <td>2026.12.31까지</td>
      </tr>
      <tr>
        <td><a href="${INCHEON_TP_URL}" target="_blank" rel="noopener noreferrer">인천 1인 창조기업 지원센터</a>(인천테크노파크)</td>
        <td>공동형 5만 5천 원</td>
        <td>2027년 1년, 매년 연장평가로 최대 36개월</td>
        <td>2027년 상반기 1차 마감(12.4)</td>
      </tr>
      <tr>
        <td><a href="${GYEONGGI_JOB_URL}" target="_blank" rel="noopener noreferrer">경기도일자리재단</a>(수원)</td>
        <td>비용 부담 없음</td>
        <td>1년, 연장평가로 최대 3년</td>
        <td>2026년 하반기 마감(9.11), 1개사 모집</td>
      </tr>
      <tr>
        <td><a href="${MUNGYEONG_URL}" target="_blank" rel="noopener noreferrer">문경시 1인 창조기업 지원센터</a>(문경대학교산학협력단)</td>
        <td>무료</td>
        <td>2027년 1년, 연장심사로 최대 3년</td>
        <td>2026.12.14 23:59 마감</td>
      </tr>
    </tbody>
  </table>
  <p>이용료만 보고 고르면 놓치는 조건이 있습니다. 대구 동성로는 주 2회 이상 출근을 원칙으로 하고 지키지 않으면 퇴소한다고 적었습니다. 문경은 입주 뒤 주 사업장을 센터 주소로 등록하거나 옮길 수 있어야 하고, 경기도일자리재단은 경기도에 주소나 주된 사무소가 있어야 했습니다. 모집 규모도 1개사(경기)부터 10개사 내외(인천테크노파크)까지 차이가 컸습니다.</p>
  <p>창업보육센터나 청년창업지원센터와 이용료·조건을 함께 비교하고 싶다면 <a href="/blog_detail/startup-incubator-move-in-cost-guide">창업보육센터 입주 비용과 조건</a> 글에 정리한 공고 네 곳을 같이 보세요.</p>

  <h2>신청서에 붙는 서류와 심사</h2>
  <p>다섯 곳의 제출서류를 겹쳐 보면 공통으로 요구한 것과 상황에 따라 붙는 것이 나뉩니다.</p>
  <ul>
    <li><strong>대부분 요구:</strong> 입주신청서와 사업계획서, 대표자 이력서, 개인정보 수집·이용 동의서</li>
    <li><strong>자격 확인용:</strong> 건강보험 자격득실확인서(직장가입자인지 보는 서류), 사업자등록증 또는 예비창업자의 사업자등록사실여부 증명원</li>
    <li><strong>창업한 기업만:</strong> 직전연도 부가가치세 과세표준증명원, 법인이면 법인등기부등본, 4대 사회보험 사업장가입자명부(경기도일자리재단은 상시 고용인력이 있는 기업만, 문경은 사업장 보험에 가입한 기업만 내라고 적었지만 인천테크노파크는 조건 없이 건강보험 자격득실확인서와 함께 요구)</li>
    <li><strong>센터에 따라:</strong> 국세·지방세 납입 확인서(경기도일자리재단), 매출·지식재산권·수출 같은 기업 실적(인천테크노파크), 여성기업확인서 같은 가점 증빙(문경)</li>
  </ul>
  <p>대구 동성로 공고는 K-Startup 회원가입 뒤 정회원 승인을 받은 사람만, 경기도일자리재단 공고는 '1인 창조기업 정회원 확인서'를 제출 서류로 적었습니다. 이런 조건은 접수 직전에 준비하기 어려우니 공고를 열자마자 확인하는 편이 좋습니다.</p>
  <p>심사는 서류로 자격을 걸러 낸 뒤 대표자 발표로 고르는 방식이 많았습니다.</p>
  <ul>
    <li><strong>경기도일자리재단:</strong> 창업자 역량 30점, 사업계획의 적정성 20점, 기술성 20점, 시장성 20점, 기타 입주사유 및 계획 10점, 가점 최대 3점. 대표자가 직접 발표하고 대리 참석은 안 됩니다.</li>
    <li><strong>문경:</strong> 발표 5분, 질의응답 10분 이내</li>
    <li><strong>미래서비스:</strong> 최소 기준 점수 60점에 못 미치면 선정하지 않음</li>
  </ul>
  <p>경기도일자리재단 배점에서 보듯 '왜 이 공간이 필요한지'도 점수가 됩니다. 사업계획서에 지금 어디서 일하고 있는지, 입주하면 무엇을 언제까지 만들지, 회의실이나 장비를 어떻게 쓸지를 한 단락으로 적어 두세요. 5분 발표 장표를 짜는 순서는 <a href="/blog_detail/business-plan-ppt-presentation-evaluation">사업계획서 PPT</a> 글에 정리했습니다.</p>

  <h2>2027년 3월부터 달라지는 것</h2>
  <p>2026년 9월 29일 개정된 법은 2027년 3월 30일부터 '인구감소지역 1인 창조기업'이라는 정의를 새로 둡니다. 「지방자치분권 및 균형성장에 관한 특별법」에 따른 인구감소지역에 주된 영업소를 둔 1인 창조기업입니다. 같은 날부터 제15조의2는 이 기업을 청년 1인 창조기업과 함께 정부가 우대할 수 있는 대상으로 적습니다.</p>
  <p>청년 1인 창조기업은 지금도 있는 개념으로, 39세 이하 청년이 대표로 등기된 회사(대표가 2명 이상이면 청년 대표가 가진 의결권 있는 주식이 청년이 아닌 대표의 주식보다 많은 회사로 한정)나 청년이 사업자등록을 한 개인사업자를 말합니다(시행령 제2조). 다만 두 조항 모두 '우대할 수 있다'는 문장이라, 가점을 얼마나 주는지는 각 사업 공고에서 확인해야 합니다. 이 글을 확인한 날에는 인구감소지역 우대를 적용한 공고를 찾지 못했습니다.</p>

  <h2>자주 묻는 것</h2>
  <p><strong>1인 창조기업이라는 확인서를 따로 받아야 하나요?</strong><br />이번에 본 공고들은 사업자등록증, 건강보험 자격득실확인서, 4대 사회보험 사업장가입자명부 같은 서류로 자격을 확인했습니다. 별도 확인서를 요구한 곳은 경기도일자리재단('1인 창조기업 정회원 확인서')이었으니, 신청할 센터의 제출서류 칸을 기준으로 준비하세요.</p>
  <p><strong>공고는 어디서 찾나요?</strong><br />K-Startup 사업공고에서 '1인 창조기업'으로 검색하면 지원분야 '시설·공간·보육'으로 분류된 센터별 공고가 나옵니다. 상시 접수하는 곳과 반기마다 모집하는 곳이 섞여 있어, 원하는 지역 센터의 지난 공고 시기를 함께 보면 다음 모집을 짐작하기 쉽습니다.</p>
  <p><strong>예비창업자인데 바로 신청해도 되나요?</strong><br />이번 다섯 곳 중 예비창업자를 받지 않는다고 적은 곳은 없었습니다. 다만 사업자등록 기한이 센터마다 다르고 기준 날짜도 다릅니다. 미래서비스는 입주 뒤 3개월, 문경은 입주 뒤 6개월, 경기도일자리재단은 최종 선정 뒤 최대 6개월이었습니다. 신청할 센터의 기한을 확인하고, 업종코드와 사업장 주소를 센터 주소로 할지 미리 정해 두세요.</p>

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
