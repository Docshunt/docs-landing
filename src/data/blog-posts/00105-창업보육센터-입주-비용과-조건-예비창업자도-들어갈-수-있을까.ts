import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const STARTUP_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95";
const KSTARTUP_ONGOING_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do";
const SEOUL_HUB_CHANGDONG_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179813";
const INCHEON_ONE_PERSON_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179748";
const GYEONGGI_WOMEN_BI_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179839";
const SONGPA_ICT_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=179824";

export const post105 = {
  page: 1,
  index: 1,
  slug: "startup-incubator-move-in-cost-guide",
  sourceUrl: "https://docshunt.ai/blog_detail/startup-incubator-move-in-cost-guide",
  title: "창업보육센터 입주 비용과 조건, 예비창업자도 들어갈 수 있을까",
  titleLines: ["창업보육센터 입주", "비용과 조건,", "예비창업자도", "들어갈 수 있을까"],
  titleLineBreaks: "always",
  description:
    "창업보육센터 입주 비용은 월 3~6만 원대 공용석부터 면적당 요금까지 다양합니다. 예비창업자 입주 가능 여부, 입주 기간과 연장, 신청 전에 걸리는 중복 입주·이력 조건을 실제 공고로 정리했습니다.",
  seo: {
    mainKeyword: "창업보육센터 입주",
    supportKeywords: ["창업보육센터 입주 비용", "창업보육센터 비교", "창업보육센터 지원사업"],
    searchIntent:
      "창업보육센터에 들어가면 무엇을 받고 비용은 얼마인지, 예비창업자나 초기 창업자도 입주할 수 있는지, 신청 전에 어떤 조건에 걸리는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.22",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.23",
    note: "창업보육센터의 정의와 지정 요건, 입주자 사용료 감면 근거는 2026년 11월 23일 국가법령정보센터의 「중소기업창업 지원법」 제53조로 확인했습니다. 입주 대상, 이용료, 보증금, 입주 기간과 연장, 제외 대상, 사업장 이전 의무, 평가 방식은 2026년 11월 23일 K-Startup에 게시된 네 기관의 모집 공고 본문으로 다시 확인했습니다. 첨부 공고문은 열어보지 않았으므로 신청 전에는 첨부 공고문과 운영기관 안내를 최종 기준으로 확인해야 합니다. 입주 필요성 문장은 이해를 돕기 위한 가상의 예시입니다.",
    sources: [
      { label: "국가법령정보센터, 중소기업창업 지원법 제53조", url: STARTUP_ACT_URL },
      { label: "K-Startup, 2026년 하반기 서울창업허브 창동 입주기업 모집", url: SEOUL_HUB_CHANGDONG_URL },
      { label: "K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고(인천테크노파크)", url: INCHEON_ONE_PERSON_URL },
      { label: "K-Startup, 2027년 상반기 경기도여성창업보육센터 입주기업 모집 공고", url: GYEONGGI_WOMEN_BI_URL },
      { label: "K-Startup, 2027년 송파ICT청년창업지원센터 입주 모집 공고", url: SONGPA_ICT_URL },
      { label: "K-Startup, 사업공고 모집중 목록", url: KSTARTUP_ONGOING_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00105-startup-incubator-move-in-cost-guide-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00105-startup-incubator-move-in-cost-guide-hero.jpg",
  paragraphs: [
    "창업보육센터는 창업기업에 사무 공간과 장비를 저렴하게 내주고 경영·기술 지원을 함께 하는 곳입니다. 지정 요건은 창업기업 10곳 이상이 쓸 수 있는 500제곱미터 이상 공간과 전문인력 2명 이상입니다.",
    "2026년 11월 K-Startup 공고 기준 공용석은 월 3만 3천 원에서 6만 원 사이였고, 서울창업허브 창동은 면적당 월 5,350원(VAT 별도)을 받았습니다.",
    "예비창업자를 받는 센터도 많지만, 입주 뒤 1~3개월 안에 사업장을 센터 주소로 등록하거나 이전하라는 조건이 붙습니다.",
    "신청 전에는 다른 공공 창업공간 입주 여부, 과거 입주 이력, 대표자 직장 건강보험 가입 상태부터 확인해야 합니다. 공고는 K-Startup의 시설·공간·보육 분야에서 모아 볼 수 있습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>창업보육센터 입주</strong> 비용은 생각보다 낮습니다.</p>
  <p>2026년 11월 K-Startup 공고를 보면 공용석은 <strong>월 3만 3천~6만 원</strong> 수준이었고, 예비창업자를 받는 센터도 여럿이었습니다.</p>
  <p>대신 돈보다 먼저 걸리는 조건이 있습니다. 지금 다른 창업공간에 있는지, 예전에 입주한 적이 있는지, 대표가 회사에 다니고 있는지입니다.</p>

  <h2>창업보육센터는 무엇을 주는 곳인가</h2>
  <p>「<a href="${STARTUP_ACT_URL}" target="_blank" rel="noopener noreferrer">중소기업창업 지원법</a>」 제53조는 창업보육센터를 창업기업에 시설과 장소를 내주고 경영·기술 분야를 지원하는 사업장으로 정의합니다.</p>
  <p>지정을 받으려면 세 가지를 갖춰야 합니다.</p>
  <ul>
    <li>창업기업 <strong>10곳 이상</strong>이 쓸 수 있는 <strong>500제곱미터 이상</strong> 공간</li>
    <li>시험기기·계측기기 같은 장비</li>
    <li>경영학 박사, 변호사 등 전문인력 <strong>2명 이상</strong></li>
  </ul>
  <p>같은 조항에 국가와 지자체가 국유·공유재산 사용료를 감면할 수 있다는 근거가 있어 시세보다 이용료가 낮습니다.</p>
  <p>실제 혜택은 센터마다 다릅니다. 확인한 공고들은 공간과 교육·멘토링 프로그램을 함께 걸었고, 사업화 자금을 직접 주는 곳은 드물었습니다. K-Startup '시설·공간·보육' 분야에는 1인 창조기업 지원센터, 청년창업지원센터, 창업허브도 함께 올라옵니다.</p>

  <h2>입주 비용과 기간, 공고 네 곳 비교</h2>
  <p>2026년 11월 23일 K-Startup에서 확인한 네 공고의 비용과 기간입니다.</p>
  <table>
    <thead>
      <tr>
        <th>센터</th>
        <th>월 이용료</th>
        <th>입주 기간</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="${GYEONGGI_WOMEN_BI_URL}" target="_blank" rel="noopener noreferrer"><strong>경기도여성창업보육센터</strong></a><br>공용실(약 1평)</td>
        <td>33,000원(VAT 포함)<br>보증금 9만 원, 퇴소 때 반환</td>
        <td>1년, 평가로 최대 3년</td>
      </tr>
      <tr>
        <td><a href="${SONGPA_ICT_URL}" target="_blank" rel="noopener noreferrer"><strong>송파ICT청년창업지원센터</strong></a></td>
        <td>개방 사무실 1인 4만 원<br>개별 사무실 1인 6만 원</td>
        <td>12개월</td>
      </tr>
      <tr>
        <td><a href="${INCHEON_ONE_PERSON_URL}" target="_blank" rel="noopener noreferrer"><strong>인천 1인 창조기업 지원센터</strong></a></td>
        <td>공동형 55,000원</td>
        <td>매년 연장평가, 최대 36개월</td>
      </tr>
      <tr>
        <td><a href="${SEOUL_HUB_CHANGDONG_URL}" target="_blank" rel="noopener noreferrer"><strong>서울창업허브 창동</strong></a><br>6~10인실</td>
        <td>㎡당 5,350원(VAT 별도)<br>관리비 없음</td>
        <td>24개월, 연장평가로 최대 2년 더</td>
      </tr>
    </tbody>
  </table>
  <p>1~2인 팀이라면 공용석이나 개방형 좌석이 월 3~6만 원대입니다.</p>
  <p>서울창업허브 창동처럼 방 단위로 내주는 곳은 면적에 따라 요금이 정해지고, 4대보험 가입자명부 인원으로 방 크기를 배정합니다. 6인실 이상이라 팀이 갖춰진 기업에 맞습니다.</p>

  <h2>예비창업자도 입주할 수 있나</h2>
  <p>네 곳 가운데 세 곳이 예비창업자를 받았습니다. 대신 입주 뒤 사업자를 내거나 주소를 옮기라는 조건이 붙습니다.</p>

  <h3>송파ICT청년창업지원센터</h3>
  <p>예비창업자도 가능하며 입주 후 3개월 안에 센터 주소로 사업장을 등록해야 합니다. 창업기업은 공고일 기준 창업 3년 이하, 만 39세 이하이고 입주 후 1개월 안에 사업장을 옮겨야 합니다.</p>

  <h3>인천 1인 창조기업 지원센터</h3>
  <p>예비 1인 창조기업과 창업 7년 이내 1인 창조기업이 지원할 수 있습니다.</p>

  <h3>경기도여성창업보육센터</h3>
  <p>경기도에 주소를 둔 여성 예비창업자와 도내 창업 3년 이내 여성기업이 대상입니다. 입주 후에는 주 사업장을 센터에 둬야 합니다.</p>

  <h3>서울창업허브 창동</h3>
  <p>공고 본문에 예비창업자 언급이 없고, 창업 7년 이내(신산업 10년 이내) 기업을 대상으로 적었습니다.</p>
  <p>사업장 주소 이전 조건은 꼭 따져봐야 합니다. 지역 한정 지원사업은 사업장 소재지로 자격을 보니, 준비 중인 다른 공고의 지역 요건과 맞는지 먼저 확인하세요.</p>

  <h2>신청 전에 걸리는 조건 네 가지</h2>
  <p>입주 심사는 사업계획서를 읽기 전에 자격부터 거릅니다. 네 공고에서 공통으로 보이는 제한 조건입니다.</p>

  <h3>1. 지금 다른 공공 창업공간에 입주해 있다</h3>
  <p>서울창업허브 창동과 송파는 국가·지자체·공공기관의 사무공간 지원을 받는 중이면 신청을 막았습니다. 새 입주일 전에 기존 지원이 끝나거나 중도 포기하면 신청할 수 있습니다.</p>
  <p>서울창업허브 창동은 선정 뒤 서울시와 자치구의 다른 창업지원시설에 중복 입주할 수 없다고 못 박았습니다.</p>

  <h3>2. 예전에 입주한 이력이 있다</h3>
  <p>경기도여성창업보육센터는 다른 창업보육센터 입주 경력자를 제외했고, 서울창업허브 창동은 창업허브·서울AI허브 등 7대 거점시설 입주 이력이 있으면 받지 않았습니다. 대학 창업보육센터 이력이 걸리는지는 운영기관에 먼저 물어보세요.</p>

  <h3>3. 대표가 직장 건강보험에 가입되어 있다</h3>
  <p>인천 1인 창조기업 지원센터는 건강보험자격득실확인서상 직장가입자를 제외했습니다. 재직 중이라면 퇴사 시점과 함께 판단해야 합니다.</p>

  <h3>4. 세금 체납이나 창업 제외 업종에 해당한다</h3>
  <p>국세·지방세 체납, 금융기관 채무불이행, 유흥주점·사행업 같은 창업 제외 업종은 대부분 제외 대상입니다.</p>

  <h2>평가에서 보는 것: 왜 이 센터인가</h2>
  <p>서류를 통과하면 대부분 발표나 면접이 이어집니다. 경기도여성창업보육센터는 사업 능력과 <strong>입주 적합성</strong>을 함께 보고, 송파는 입주기업 프로그램 참여를 필수로 두고 그 실적을 연장평가에 반영합니다.</p>
  <p>그래서 '입주 필요성'은 공간이 없다는 사정보다 센터에서 무엇을 하겠다는 계획으로 채우는 편이 낫습니다. 예를 들어 이렇게 써 볼 수 있습니다.</p>
  <blockquote>“지금은 대표와 개발자 2명이 카페와 자택을 오가며 일해 고객 인터뷰를 한 달에 세 번밖에 하지 못했습니다. 입주 후에는 센터 회의실에서 매주 고객 인터뷰를 하고, 센터의 지식재산권 멘토링을 받아 2027년 상반기까지 시제품 특허 출원을 마치겠습니다.”</blockquote>
  <p>팀 규모, 공간 부족으로 막힌 일, 쓸 시설과 프로그램, 기한이 한 문단에 들어 있습니다. 공고에 적힌 센터 프로그램 이름을 그대로 쓰면 심사위원이 찾는 답과 바로 이어집니다.</p>

  <h2>입주 공고 찾는 곳과 준비 순서</h2>
  <p><a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup 사업공고</a>에서 지원분야를 '시설·공간·보육'으로 고르면 관련 공고를 한곳에서 볼 수 있습니다. 확인한 네 곳 모두 2026년 11월에 접수를 시작했고 세 곳이 2027년 1월 입주분이니, 다음 해 입주를 노린다면 가을부터 살펴보세요.</p>
  <ol>
    <li>현재 입주 공간 종료일, 과거 입주 이력, 4대보험 가입 상태를 적어 둡니다.</li>
    <li>공고의 신청 대상(예비·업력·나이·지역)과 제외 대상을 대조합니다.</li>
    <li>납세증명서, 4대보험 가입자명부처럼 발급 기간이 정해진 서류를 먼저 뗍니다. 송파는 4대보험 가입자명부를 3개월 이내 발급분으로 받습니다.</li>
    <li>입주신청서와 사업계획서를 양식에 맞춰 씁니다. 서울창업허브 창동은 사업계획서나 IR 자료를 자유 양식으로 받았습니다.</li>
    <li>중복 입주 제한이 있으니 여러 곳에 붙을 때를 대비해 우선순위를 정해 둡니다.</li>
  </ol>

  <div class="dh-cta">
    <p>입주 공고마다 사업계획서 양식과 평가 항목이 다릅니다. 독스헌트에 공고문을 올리면 그 센터의 평가 방식과 프로그램에 맞춰 입주 필요성과 활용 계획 문단을 정리할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-incubator-move-in-cost-guide&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 입주 사업계획서 쓰기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${STARTUP_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 제53조 (2026.11.23 확인)</a></li>
      <li><a href="${SEOUL_HUB_CHANGDONG_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 하반기 서울창업허브 창동 입주기업 모집 (2026.11.23 확인)</a></li>
      <li><a href="${INCHEON_ONE_PERSON_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 1인 창조기업 지원센터 상반기 신규 입주기업 1차 모집 공고, 인천테크노파크 (2026.11.23 확인)</a></li>
      <li><a href="${GYEONGGI_WOMEN_BI_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 상반기 경기도여성창업보육센터 입주기업 모집 공고 (2026.11.23 확인)</a></li>
      <li><a href="${SONGPA_ICT_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2027년 송파ICT청년창업지원센터 입주 모집 공고 (2026.11.23 확인)</a></li>
      <li><a href="${KSTARTUP_ONGOING_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 사업공고 모집중 목록 (2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
