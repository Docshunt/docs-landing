import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const SBA_ARTICLE2_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EC%83%81%EA%B3%B5%EC%9D%B8%EA%B8%B0%EB%B3%B8%EB%B2%95/%EC%A0%9C2%EC%A1%B0";
const SBA_DECREE_ARTICLE3_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EC%83%81%EA%B3%B5%EC%9D%B8%EA%B8%B0%EB%B3%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9/%EC%A0%9C3%EC%A1%B0";
const SBA_DECREE_ARTICLE4_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%86%8C%EC%83%81%EA%B3%B5%EC%9D%B8%EA%B8%B0%EB%B3%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9/%EC%A0%9C4%EC%A1%B0";
const SME_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EA%B8%B0%EB%B3%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const KOSME_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";
const SMALL_BIZ_2027_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073760";

export const post119 = {
  page: 1,
  index: 1,
  slug: "small-business-owner-criteria",
  sourceUrl: "https://docshunt.ai/blog_detail/small-business-owner-criteria",
  title: "소상공인 기준, 직원이 5명이어도 해당될 수 있는 이유",
  titleLines: ["소상공인 기준,", "직원이 5명이어도", "해당될 수 있는 이유"],
  titleLineBreaks: "always",
  description:
    "소상공인 기준은 소기업이면서 상시 근로자가 5명 미만(광업·제조업·건설업·운수업은 10명 미만)인 기업입니다. 대표와 등기 임원, 3개월 이내 계약직, 월 60시간 미만 단시간 근로자를 빼고 세는 법과 업종별 매출 기준, 3년 유예를 정리했습니다.",
  seo: {
    mainKeyword: "소상공인 기준",
    supportKeywords: ["소상공인 조건", "소기업 기준", "상시근로자수 계산", "소상공인 상시근로자"],
    searchIntent:
      "창업 초기 대표가 직원을 뽑거나 매출이 늘 때 소상공인 전용 지원 자격이 유지되는지 알기 위해 소상공인 기준(소기업 매출 기준과 업종별 상시근로자 수)과 상시근로자 계산법을 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.29",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "소상공인의 정의와 3년 유예는 소상공인기본법(2026년 6월 3일 시행본) 제2조에서, 업종별 상시 근로자 기준과 제외 대상, 단시간 근로자 0.5명 계산, 창업 시기별 산정 방법, 임원의 범위는 같은 법 시행령(2026년 2월 1일 시행본) 제2조·제3조에서, 유예가 적용되지 않는 경우는 같은 시행령 제4조에서, 주된 업종과 평균매출액등 산정은 중소기업기본법 시행령(2026년 1월 2일 시행본) 제4조·제7조에서, 소기업의 업종별 평균매출액등 기준은 같은 시행령 제8조와 별표 3에서 2026년 12월 29일 확인했습니다. 2027년 3월 30일과 4월 21일에 시행될 소상공인기본법 개정(법률 제22037호, 제22110호)에도 제2조를 바꾸는 내용은 없습니다. 중소벤처기업진흥공단 정책자금의 소상공인 제외와 예외는 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호) 8쪽에서, 모두의 창업 공고 예정 시기는 2027년 창업지원사업 통합공고(제2026-693호)에서 확인했습니다. 인원 계산 예시는 설명을 위한 가정입니다.",
    sources: [
      { label: "국가법령정보센터, 소상공인기본법 제2조", url: SBA_ARTICLE2_URL },
      { label: "국가법령정보센터, 소상공인기본법 시행령 제3조", url: SBA_DECREE_ARTICLE3_URL },
      { label: "국가법령정보센터, 소상공인기본법 시행령 제4조", url: SBA_DECREE_ARTICLE4_URL },
      { label: "국가법령정보센터, 중소기업기본법 시행령 제8조·별표 3", url: SME_DECREE_URL },
      { label: "중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)", url: KOSME_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      { label: "중소벤처기업부, 2027년 소상공인 지원사업 통합 공고(제2026-702호)", url: SMALL_BIZ_2027_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00119-small-business-owner-criteria-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00119-small-business-owner-criteria-hero.jpg",
  paragraphs: [
    "소상공인 기준은 업종별 매출 기준에 맞는 소기업이면서, 주된 사업의 상시 근로자가 5명 미만(광업·제조업·건설업·운수업은 10명 미만)인 기업입니다.",
    "상시 근로자에서는 대표, 등기 임원·무급 가족종사자, 일용직, 3개월 이내 계약직, 기업부설연구소 연구전담요원, 월 60시간 미만 단시간 근로자가 빠집니다. 월 60시간 이상 단시간 근로자는 0.5명으로 셉니다.",
    "인원은 하루 기준이 아니라 매월 말일 인원의 평균으로 계산하며, 소기업 매출 기준은 정보통신업 50억 원·도소매업 60억 원·음식점업 15억 원 이하 등 업종마다 다릅니다.",
    "규모가 커져 기준을 넘어도 다음 해부터 3년간은 소상공인으로 유예됩니다. 단 상시 근로자가 20명 이상이 되거나 중소기업에서 벗어나면 유예가 적용되지 않습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>소상공인 기준은 <strong>소기업이면서 주된 사업의 상시 근로자가 5명 미만</strong>인 기업입니다. 광업·제조업·건설업·운수업은 <strong>10명 미만</strong>까지 해당합니다(<a href="${SBA_ARTICLE2_URL}" target="_blank" rel="noopener noreferrer">소상공인기본법 제2조</a>, <a href="${SBA_DECREE_ARTICLE3_URL}" target="_blank" rel="noopener noreferrer">시행령 제3조</a>).</p>
  <p>여기서 상시 근로자는 사무실에서 일하는 전체 인원과 다릅니다. 제외되는 사람과 0.5명으로 세는 기준이 있어 직원이 다섯 명이어도 소상공인일 수 있습니다.</p>

  <h2>두 관문: 업종별 인원 기준과 주된 업종</h2>
  <p>업종이 두 개 이상이면 매출 비중이 가장 큰 업종이 주된 업종입니다. 다만 인원 기준과 매출 기준이 보는 매출 기간이 다릅니다.</p>
  <p><strong>인원 기준</strong>의 주된 업종은 직전 사업연도 매출액(1년 미만은 연 환산)으로 정합니다(시행령 제3조 제2항).</p>
  <p>반면 <strong>소기업 매출 기준</strong>의 주된 업종은 원칙적으로 직전 3개 사업연도 평균매출액등으로 봅니다(중소기업기본법 시행령 제4조·제7조).</p>
  <p>직접 만든 제품을 온라인으로 팔면 보통 제조업으로 봅니다. 타사 제품도 같이 팔아 비중이 바뀌면 기준이 10명 미만과 5명 미만 사이에서 갈립니다.</p>
  <p>내 업종코드 확인법은 <a href="/blog_detail/business-registration-industry-code">사업자등록 업종코드 글</a>을 참고하세요.</p>

  <h2>상시 근로자에서 빠지는 사람</h2>
  <p>대표는 근로자가 아니라 처음부터 빠집니다. 근로자 중에서도 아래 사람은 세지 않습니다(시행령 제3조 제3항).</p>
  <ul>
    <li>임원 — 법인의 등기 이사·감사, 개인사업자의 무한책임사원·업무집행자·무급 가족종사자(배우자·직계존비속, 시행령 제2조 제3호)</li>
    <li>일용근로자(소득세법 시행령 제20조 제1항)와 3개월 이내 기간제 근로자</li>
    <li>인정받은 기업부설연구소·연구개발전담부서의 연구전담요원</li>
    <li>한 달 소정근로시간이 60시간 미만인 단시간 근로자</li>
  </ul>
  <p>월 소정근로시간이 60시간 이상인 단시간 근로자는 <strong>1명을 0.5명으로</strong> 셉니다(시행령 제3조 제4항). 공동창업자는 등기 이사로 올리면 빠지고, 근로계약을 맺으면 포함됩니다.</p>

  <h2>직원 다섯 명인 회사를 직접 세어 보면</h2>
  <p>예를 들어 정보통신업(5명 미만 기준) 1년 차 법인에 다섯 명이 일한다고 해 보겠습니다.</p>
  <ul>
    <li>대표와 등기 이사인 공동창업자 — <strong>0명</strong></li>
    <li>정규직 개발자 2명(주 40시간) — <strong>2명</strong></li>
    <li>단시간 디자이너 1명(월 80시간) — <strong>0.5명</strong></li>
    <li>고객 응대 아르바이트 1명(월 40시간), 2개월 계약직 1명 — <strong>각 0명</strong></li>
  </ul>
  <p>직원은 다섯 명이지만 상시 근로자는 <strong>2.5명</strong>이라 기준 안입니다. 정규직이 두 명 더 있어도 4.5명으로 유지되고, 세 명 더 있으면 5.5명으로 기준을 넘습니다. 제조업이라면 10명 미만이라 여유가 훨씬 큽니다.</p>

  <h2>하루 인원이 아니라 월말 인원의 평균</h2>
  <p>상시 근로자 수는 매월 말일 인원의 평균입니다(시행령 제3조 제4항). 창업 시기에 따라 계산 구간이 다릅니다.</p>
  <ul>
    <li>직전 사업연도를 12개월 채워 영업한 경우 — 직전 사업연도 월말 인원 합 ÷ 12</li>
    <li>창업한 달에 판단하는 경우 — 그날의 인원</li>
    <li>창업 12개월 미만 — 창업한 달부터 판단일까지 월말 인원 평균</li>
    <li>직전·당해 사업연도 창업 후 12개월 이상 경과(직전 연도 첫날 창업 포함) — 판단월부터 거꾸로 12개월 월말 평균</li>
  </ul>
  <p>그래서 한두 달 인원이 늘어도 바로 벗어나지는 않습니다. 2025년 이전 창업 회사가 2026년 12월에 증원하면 2027년에는 12월 한 달만 들어가고, 2027년 내내 유지해야 2028년에 열두 달이 반영됩니다.</p>

  <h2>업종별 소기업 매출 기준</h2>
  <p>인원이 기준 아래여도 소기업이어야 합니다. 주된 업종별 평균매출액등이 <a href="${SME_DECREE_URL}" target="_blank" rel="noopener noreferrer">중소기업기본법 시행령</a> 제8조·별표 3 이하인지 봅니다.</p>
  <table>
    <thead>
      <tr>
        <th>주된 업종</th>
        <th>소기업 평균매출액등 기준</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>식료품·의복·가구·전자부품 등 제조업 다수</td>
        <td>120억 원 이하</td>
      </tr>
      <tr>
        <td>건설업, 인쇄업, 고무·플라스틱제품 제조업 등</td>
        <td>80억 원 이하</td>
      </tr>
      <tr>
        <td>도매 및 소매업</td>
        <td>60억 원 이하</td>
      </tr>
      <tr>
        <td>정보통신업</td>
        <td>50억 원 이하</td>
      </tr>
      <tr>
        <td>부동산업</td>
        <td>40억 원 이하</td>
      </tr>
      <tr>
        <td>전문·과학·기술, 사업시설관리·지원·임대, 예술·스포츠·여가</td>
        <td>30억 원 이하</td>
      </tr>
      <tr>
        <td>숙박·음식점, 교육, 보건·사회복지, 수리·기타 개인 서비스업</td>
        <td>15억 원 이하</td>
      </tr>
    </tbody>
  </table>
  <p>음식점·교육처럼 기준이 15억 원인 업종은 매출이 빨리 느는 해에 인원과 함께 챙겨야 합니다. 평균매출액등 계산과 관계기업 지분은 <a href="/blog_detail/sme-confirmation-certificate">중소기업확인서 발급 글</a>을 참고하세요.</p>

  <h2>기준을 넘어도 3년은 유예됩니다</h2>
  <p>규모가 커져 기준을 벗어나면 <strong>다음 해부터 3년 동안</strong>은 소상공인으로 봅니다(법 제2조 제2항). 다만 <a href="${SBA_DECREE_ARTICLE4_URL}" target="_blank" rel="noopener noreferrer">시행령 제4조</a>에 따라 아래 경우는 유예가 안 됩니다.</p>
  <ul>
    <li>상시 근로자가 <strong>20명 이상</strong>이 된 경우</li>
    <li>중소기업에서 벗어나거나 소기업이 아닌 기업과 합병한 경우</li>
    <li>유예 후 다시 소상공인이 되었다가 또 기준을 넘은 경우</li>
    <li>공시대상기업집단 소속이 되거나 유예를 자진 포기한 경우(철회 불가)</li>
  </ul>
  <p>유예는 한 번 쓰고 나면 다시 받기 어려우니 채용 시기를 잡을 때 함께 따져 보세요.</p>

  <h2>지원사업·대출 신청 전에 확인할 것</h2>
  <p>정책자금 대출은 소상공인 여부에 따라 기관이 갈립니다. <a href="${KOSME_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 중진공 정책자금</a>은 소상공인을 원칙적으로 제외합니다.</p>
  <p>단 제조업·혁신성장·초격차·신산업 분야 소상공인, 사회적기업, 3년 유예 기업은 예외입니다. 중점지원분야 소상공인은 청년전용창업자금도 가능하고, 수출기업 자금은 융자제외 업종만 아니면 신청할 수 있습니다(<a href="/blog_detail/startup-loan-conditions">창업자금 대출 조건 글</a>).</p>
  <p>공고가 확인서를 요구하면 중소기업현황정보시스템에서 발급받습니다. 소상공인 여부는 중소기업확인서의 기업 구분으로 나옵니다.</p>

  <h2>자주 묻는 질문</h2>
  <h3>2027년에 소상공인 기준이 바뀌나요?</h3>
  <p>2026년 12월 29일 공포 법령 기준으로는 인원과 매출 기준이 그대로입니다. 2027년 3월 30일·4월 21일 시행 개정에서도 정의와 3년 유예는 바뀌지 않습니다.</p>

  <h3>대표 혼자 운영하면 소상공인인가요?</h3>
  <p>상시 근로자가 0명이라 인원 기준을 충족합니다. 업종별 소기업 매출 기준과 중소기업 요건에 맞으면 소상공인입니다.</p>

  <h3>예비창업자도 소상공인인가요?</h3>
  <p>창업일은 법인 설립등기일, 개인 사업자등록일이라 등록 전엔 예비창업자 대상 사업을 먼저 봅니다. 단 2027년 소상공인 온·오프라인 교육처럼 예비창업자를 받는 일부 사업도 있습니다.</p>
  <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 따르면 <a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업</a>이 2~3월 공고 예정입니다. 업력 계산은 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>을 보세요.</p>

  <h3>주 15시간 아르바이트는 몇 명으로 세나요?</h3>
  <p>주가 아니라 근로계약서의 월 소정근로시간 기준입니다. 월 60시간 미만이면 0명, 60시간 이상이면 0.5명으로 셉니다.</p>

  <div class="dh-cta">
    <p>소상공인 여부와 상시 근로자 수는 지원사업 신청서의 기업 현황 칸에 그대로 들어갑니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들어 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=small-business-owner-criteria&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${SBA_ARTICLE2_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 소상공인기본법 제2조 (2026.12.29 확인)</a></li>
      <li><a href="${SBA_DECREE_ARTICLE3_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 소상공인기본법 시행령 제2·3조 (2026.12.29 확인)</a></li>
      <li><a href="${SBA_DECREE_ARTICLE4_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 소상공인기본법 시행령 제4조 (2026.12.29 확인)</a></li>
      <li><a href="${SME_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업기본법 시행령 제4·7·8조·별표 3 (2026.12.29 확인)</a></li>
      <li><a href="${KOSME_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호) (2026.12.29 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.29 확인)</a></li>
      <li><a href="${SMALL_BIZ_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 소상공인 지원사업 통합 공고(제2026-702호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
