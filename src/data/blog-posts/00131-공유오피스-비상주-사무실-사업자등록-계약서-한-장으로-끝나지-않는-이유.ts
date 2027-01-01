import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const VAT_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95";
const VAT_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const COMMERCIAL_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%83%81%EB%B2%95";
const LOCAL_TAX_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A7%80%EB%B0%A9%EC%84%B8%EB%B2%95";
const TAX_SPECIAL_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A1%B0%EC%84%B8%ED%8A%B9%EB%A1%80%EC%A0%9C%ED%95%9C%EB%B2%95";
const PRE_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const MODOO2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1070586";

export const post131 = {
  page: 1,
  index: 1,
  slug: "shared-office-business-registration",
  sourceUrl: "https://docshunt.ai/blog_detail/shared-office-business-registration",
  title: "공유오피스 사업자등록, 계약서 한 장으로 끝나지 않는 이유",
  titleLines: ["공유오피스 사업자등록", "계약서 한 장으로", "끝나지 않는 이유"],
  titleLineBreaks: "always",
  description:
    "공유오피스 사업자등록은 비상주 사무실 주소로도 신청할 수 있습니다. 다만 운영사가 건물을 다시 빌려주는 구조라면 전대차계약서와 건물주의 전차동의서를 함께 내야 합니다. 집 주소와 비교한 서류, 주소를 옮길 때 기한까지 정리했습니다.",
  seo: {
    mainKeyword: "공유오피스 사업자등록",
    supportKeywords: ["비상주 사무실", "비상주사무실 사업자등록", "사업자등록증 주소변경", "가상오피스"],
    searchIntent:
      "사무실 없이 시작하는 예비·초기 창업자가 공유오피스나 비상주 사무실, 집 주소로 사업자등록을 할 때 어떤 서류가 필요하고 나중에 무엇을 조심해야 하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.07",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "사업장의 정의와 주소를 사업장으로 보는 경우, 사업자등록 신청과 정정·말소(부가가치세법 제6·8조, 2026년 1월 2일 시행본), 사업자등록 신청서 첨부서류 표와 발급 기한·확인 연장·등록 거부·보정, 사업 개시 전 등록자의 폐업일 간주, 정정신고 사유와 재발급 기한, 직권 말소 사유(같은 법 시행령 제7·11·14·15조, 2026년 4월 1일 시행본), 회사 본점 이전 등기와 과태료(상법 제182·317·635조), 대도시 법인 설립·본점 전입 등기의 등록면허세 중과(지방세법 제13조 제2항·제28조 제2항, 2026년 7월 1일 시행본), 창업 지역별 창업중소기업 세액감면율(조세특례제한법 제6조 제1항, 2027년 1월 1일 시행본)을 국가법령정보센터에서 2026년 12월 29일 확인했습니다. 부가가치세법과 상법, 지방세법에서 위에 적은 내용은 2027년 1월 1일 시행본에서도 같습니다. 김 대표의 일정은 설명을 위한 가정입니다. 실제로 요구하는 서류와 현장 확인 여부는 관할 세무서에 확인하세요.",
    sources: [
      { label: "국가법령정보센터, 부가가치세법", url: VAT_ACT_URL },
      { label: "국가법령정보센터, 부가가치세법 시행령", url: VAT_DECREE_URL },
      { label: "국가법령정보센터, 상법", url: COMMERCIAL_ACT_URL },
      { label: "국가법령정보센터, 지방세법", url: LOCAL_TAX_ACT_URL },
      { label: "국가법령정보센터, 조세특례제한법", url: TAX_SPECIAL_ACT_URL },
      { label: "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고", url: MODOO2_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00131-shared-office-business-registration-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00131-shared-office-business-registration-hero.jpg",
  paragraphs: [
    "공유오피스나 비상주 사무실 주소로도 사업자등록을 신청할 수 있습니다. 다만 운영사가 건물주에게서 빌려 다시 빌려주는 구조라면 전대차계약서 사본과 건물주의 전차동의서를 함께 내야 합니다.",
    "직접 빌린 사무실은 임대차계약서 사본이 필요하고, 상가건물 일부분만 빌렸다면 도면, 허가·등록·신고 업종은 사업허가증·사업등록증 또는 신고확인증 사본이 더 붙습니다. 사업장을 따로 두지 않으면 대표의 주소나 거소가 사업장이 됩니다.",
    "사업자등록증은 원칙적으로 2일 안에 나오지만, 현장 확인이 필요하면 5일 안에서 연장됩니다. 개업 전 등록 뒤 6개월까지 공급 실적이 없으면 정당한 사유가 없는 한 그날을 폐업일로 봅니다.",
    "주소를 옮기면 지체 없이 정정신고를 해야 하고, 법인은 2주일 안에 본점 이전 등기를 마쳐야 합니다. 대도시 전입 법인은 등록면허세가 3배 중과되며, 창업중소기업 세액감면율도 주소지에 따라 달라집니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>공유오피스나 비상주 사무실 주소로도 사업자등록을 신청할 수 있습니다.</p>
  <p>다만 운영사가 건물주에게서 빌려 다시 빌려주는 구조라면 계약서 한 장으로 끝나지 않습니다.</p>
  <p>부가가치세법 시행령은 이런 <strong>전차</strong>의 경우 <strong>전대차계약서 사본과 건물주(임대인)의 전차동의서</strong>를 함께 붙이게 정했습니다.</p>
  <p>동의서는 건물주가 써 줘야 해 바로 못 받는 경우도 많습니다. 계약 전에 받을 수 있는지부터 확인하세요.</p>

  <h2>주소별로 세무서에 붙이는 서류</h2>
  <p>사업장은 거래를 하는 고정된 장소입니다. 따로 두지 않으면 대표의 주소나 거소가 사업장이 됩니다(<a href="${VAT_ACT_URL}" target="_blank" rel="noopener noreferrer">부가가치세법</a> 제6조 제2·3항).</p>
  <p>신청서 첨부 서류는 <a href="${VAT_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a> 제11조 제3항 표가 정합니다.</p>
  <table>
    <thead>
      <tr><th>사업장 주소</th><th>방식</th><th>신청서에 붙이는 서류</th></tr>
    </thead>
    <tbody>
      <tr><td>내 소유 집</td><td>소유</td><td>임차 관련 서류 없음</td></tr>
      <tr><td>전·월세 집, 직접 빌린 사무실</td><td>임차</td><td>임대차계약서 사본</td></tr>
      <tr><td>공유오피스·비상주(운영사 재임대)</td><td>전차</td><td>전대차계약서 사본 + 임대인 전차동의서(동의 불필요 특약 있으면 그 임대차계약서 사본)</td></tr>
      <tr><td>공유오피스(운영사 건물 소유)</td><td>임차</td><td>임대차계약서 사본</td></tr>
    </tbody>
  </table>
  <p>상가건물 임대차보호법 적용 건물의 <strong>일부분만</strong> 빌렸다면 해당 부분 도면(표 제3호)이, 허가·등록·신고 업종은 사업허가증·사업등록증 또는 신고확인증 사본(표 제1호)이 더 붙습니다(시행령 제11조 제3항).</p>
  <p>법인 설립등기 전이나 허가 전에 미리 신청하면 허가 신청서 사본이나 사업계획서로 허가증을 대신할 수 있습니다(같은 조 제4항).</p>
  <p>전·월세 집을 사업장으로 쓸 때 추가 서류는 관할 세무서에 확인하세요.</p>

  <h2>운영사와 계약하기 전에 받아 둘 답</h2>
  <h3>1. 전차동의서나 특약 계약서를 주는가</h3>
  <p>건물주의 전차동의서를 받을 수 있는지 묻습니다. 어렵다면 건물주와의 임대차계약서에 전차 동의 불필요 특약이 있고 그 사본을 줄 수 있는지 확인하세요.</p>

  <h3>2. 호실·면적 기재와 도면이 나오는가</h3>
  <p>상가건물 일부분을 빌리는 구조라면 도면이 필요할 수 있습니다. 계약서에 호실과 면적이 적히고 내 공간을 표시한 도면을 주는지 확인합니다.</p>

  <h3>3. 내 업종 등록과 우편 수령이 되는가</h3>
  <p>인허가 업종은 시설 기준 때문에 주소만 쓰는 상품으로는 막힐 수 있어 허가 기관에 먼저 묻습니다. 세무서 고지서나 보정 요구 우편을 받아 알려 주는 방식과 주기도 계약서에 남겨 두세요.</p>
  <p>지역 창업지원사업에 지원할 계획이라면 공고의 소재지 기준(본점·사업장, 기준일)부터 보고 주소를 고르세요. 입주 공간 지원은 <a href="/blog_detail/startup-incubator-move-in-cost-guide">창업보육센터 입주 글</a>에서 볼 수 있습니다.</p>

  <h2>세무서가 주소를 다시 들여다보는 경우</h2>
  <p>사업자등록증은 토·일·공휴일(국세기본법 제5조 제1항)을 빼고 신청일부터 2일 안에 나옵니다.</p>
  <p>다만 시설이나 사업 현황 확인이 필요하면 <strong>5일 안에서 기한을 늘리고 조사 사실에 따라</strong> 발급합니다(시행령 제11조 제5항).</p>
  <p>서류가 부족하면 세무서장이 10일 이내의 기간을 정해 보정을 요구할 수 있고, 보정 기간은 발급 기한에서 빠집니다(같은 조 제13항).</p>
  <p>예비창업자 지원사업을 노린다면 공고 자격을 볼 때까지 등록을 미루는 편이 안전합니다. 2026년 예비창업패키지와 모두의 창업 2차는 기준일에 사업자가 있으면 원칙적으로 예비창업자로 받지 않았습니다.</p>
  <p>사업자등록은 개시일부터 20일 이내 신청이 원칙이며 그 전에도 낼 수 있습니다(법 제8조 제1항 단서). 다만 사업을 시작하지 않을 것으로 보이면 등록이 거부될 수 있습니다(시행령 제11조 제7항).</p>
  <p>등록 뒤 정당한 사유 없이 6개월 이상 시작하지 않으면 직권 말소 사유가 됩니다(시행령 제15조 제2항 제1호).</p>
  <p>개업 전 등록자가 6개월까지 공급 실적이 없으면 설치 기간 지연 등 예외가 없는 한 그날을 폐업일로 봅니다(시행령 제7조 제3항).</p>
  <p>계약서, 운영사 이용 내역, 해당 주소로 받은 우편 기록은 버리지 말고 모아 두세요.</p>

  <h2>나중에 주소를 옮길 때 기한과 세금</h2>
  <h3>사업자등록 정정과 법인 본점 이전</h3>
  <p>사업장을 옮기면 새 공간의 임차·전차 여부에 따라 위 표의 서류를 붙여 지체 없이 정정신고를 해야 합니다. 세무서는 2일 안에 정정 등록증을 다시 내줍니다(시행령 제14조 제1~3항).</p>
  <p>집이 사업장이라면 신청·정정 때 주소 연동에 동의해 두세요. 이사 뒤 전입신고만으로 정정신고를 마친 것으로 봅니다(시행령 제14조 제5항).</p>
  <p>법인은 본점을 옮긴 날부터 2주일 안에 이전 등기를 해야 합니다(<a href="${COMMERCIAL_ACT_URL}" target="_blank" rel="noopener noreferrer">상법</a> 제182조·제317조). 늦으면 이사 등에게 500만 원 이하 과태료가 나올 수 있습니다(제635조 제1항 제1호).</p>

  <h3>대도시 중과세와 창업 세액감면</h3>
  <p>수도권 과밀억제권역(산업단지 제외)은 <a href="${LOCAL_TAX_ACT_URL}" target="_blank" rel="noopener noreferrer">지방세법</a>상 대도시입니다.</p>
  <p>대도시 밖 법인이 본점을 대도시로 옮기거나 서울 밖에서 서울로 옮기면 등록면허세가 3배 중과됩니다(제13조·제28조, 제외 업종 예외). 계산은 <a href="/blog_detail/corporation-setup-procedure-cost">법인설립 절차와 비용 글</a>에 있습니다.</p>
  <p>창업중소기업 세액감면도 주소에 따라 갈립니다. 2027년 1월 1일 이후 창업하면 과밀억제권역과 지방우대권역 1~4권역에 따라 25%~100%로 나뉩니다(<a href="${TAX_SPECIAL_ACT_URL}" target="_blank" rel="noopener noreferrer">조세특례제한법</a> 제6조 제1항 제2호).</p>
  <p>과밀억제권역은 비청년이면 감면이 막힐 수 있고, 2026년 창업분은 그해 기준을 따르되 2027년 이후 벤처 확인 시 새 감면율을 적용합니다. 세부 권역은 2027년 2월 시행령 개정 예정이며, 나이별 표는 <a href="/blog_detail/startup-sme-tax-reduction">창업중소기업 세액감면 글</a>에서 보세요.</p>

  <h2>비상주로 시작해 1인실로 옮기는 일정 예시</h2>
  <p>예를 들어 예비창업자 김 대표가 출시 전인 2027년 1월 11일(월) 비상주 주소로 개인사업자 등록을 신청하고, 6월 14일(월) 같은 건물 1인실로 옮긴다고 해 보겠습니다.</p>
  <p>1월 11일 전에는 운영사에서 전대차계약서와 건물주 전차동의서(또는 특약 계약서 사본)를 받아 둡니다(시행령 제11조 제3항 표 제2호).</p>
  <p>1월 11일 신청할 때는 개업 전 등록이므로 사업 준비 자료를 함께 챙깁니다(법 제8조 제1항 단서, 시행령 제11조 제7항).</p>
  <p>6월 14일 1인실로 옮기면 새 계약서와 동의서를 붙여 지체 없이 정정신고를 냅니다(시행령 제14조 제1항 제4호·제2항).</p>
  <p>등록일이 1월 11일이라면 7월 11일까지 첫 매출 등 공급 실적을 만들어야 폐업 간주를 피합니다(시행령 제7조 제3항).</p>
  <p>법인이었다면 6월 28일(월)까지 본점 이전 등기도 마쳐야 하며, 같은 건물 호실 변경도 등기소에 확인하세요.</p>

  <div class="dh-cta">
    <p>사업장 주소가 정해지면 지원사업 신청서의 기업 정보와 사업계획서의 사업장 항목도 그 주소로 맞춰야 합니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들고, 소재지 조건이 있는 공고인지도 함께 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=shared-office-business-registration&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${VAT_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 제6·8조 (2026.1.2 시행본, 2026.12.29 확인)</a></li>
      <li><a href="${VAT_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 시행령 제7·11·14·15조 (2026.4.1 시행본, 2026.12.29 확인)</a></li>
      <li><a href="${COMMERCIAL_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 상법 제182·317·635조 (2026.12.29 확인)</a></li>
      <li><a href="${LOCAL_TAX_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 지방세법 제13조 제2항·제28조 제2항 (2026.7.1 시행본, 2026.12.29 확인)</a></li>
      <li><a href="${TAX_SPECIAL_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 조세특례제한법 제6조 (2027.1.1 시행본, 2026.12.29 확인)</a></li>
      <li><a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) (2026.12.29 확인)</a></li>
      <li><a href="${MODOO2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
