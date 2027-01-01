import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PRE_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const KOSIS_INTRO_URL = "https://kosis.kr/serviceInfo/kosisIntroduce.do";
const SBIZ365_PRESS_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=86&bcIdx=1055566";
const DATA_GO_KR_INTRO_URL = "https://www.data.go.kr/ugs/selectPortalInfoView.do";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post139 = {
  page: 1,
  index: 1,
  slug: "market-research-public-statistics-business-plan",
  sourceUrl: "https://docshunt.ai/blog_detail/market-research-public-statistics-business-plan",
  title: "시장조사, 사업계획서에 쓸 통계는 어디서 찾고 출처는 어떻게 적나",
  titleLines: ["시장조사,", "사업계획서에 쓸 통계는", "어디서 찾고", "출처는 어떻게 적나"],
  titleLineBreaks: "always",
  description:
    "시장조사로 사업계획서 시장 현황 칸을 채우려는 예비창업자를 위해, 국가통계포털(KOSIS)·소상공인365·공공데이터포털 중 아이템별로 먼저 열 곳과 통계 출처를 한 줄로 적는 형식을 2026년 예비창업패키지 양식 기준으로 정리했습니다.",
  seo: {
    mainKeyword: "시장조사",
    supportKeywords: ["KOSIS", "상권분석", "소상공인365", "사업계획서 시장 현황"],
    searchIntent:
      "지원사업 사업계획서의 시장 현황과 목표 시장 칸에 넣을 숫자를 무료 공공 통계 사이트에서 찾는 순서와 출처를 적는 방법을 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.13",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.23",
    note: "양식 항목과 평가지표는 K-Startup에 올라온 2026년 예비창업패키지 수정 공고(제2026-207호) 공고문과 [별첨 1] 사업계획서 양식에서, 국가통계포털·소상공인365·공공데이터포털의 설명은 각 기관 누리집과 중소벤처기업부 보도자료에서 2026년 12월 13일 확인했습니다. 아이템별로 먼저 열 곳과 출처 적는 형식은 독스헌트의 정리이며, 문장 예시의 숫자 자리는 일부러 비워 둔 가상 예시입니다. 2027년 창업지원사업 통합공고(제2026-693호)에 중소벤처기업부의 예비창업패키지가 없는 것은 2026년 12월 23일 확인했습니다.",
    sources: [
      {
        label: "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식",
        url: PRE_STARTUP_NOTICE_URL,
      },
      { label: "국가통계포털(KOSIS), 국가통계포털 소개", url: KOSIS_INTRO_URL },
      {
        label: "중소벤처기업부 보도자료, 데이터 기반 소상공인 경영지원 플랫폼 '소상공인 365' 정식서비스 런칭(2024.12.31)",
        url: SBIZ365_PRESS_URL,
      },
      { label: "공공데이터포털, 포털 소개", url: DATA_GO_KR_INTRO_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00139-market-research-public-statistics-business-plan-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00139-market-research-public-statistics-business-plan-hero.jpg",
  paragraphs: [
    "지원사업 사업계획서에 넣을 시장조사 숫자는 무료 공공 사이트 세 곳에서 시작할 수 있습니다. 넓은 산업·인구 통계는 국가통계포털(KOSIS), 매장 상권과 주변 점포는 소상공인365, 분야별 원자료는 공공데이터포털에서 찾습니다.",
    "숫자 옆에는 작성 기관, 통계 이름, 기준 시점, 확인한 날짜를 한 줄로 붙입니다. 2026년 예비창업패키지 양식은 1장 시장 현황과 3장 목표 시장 진입 전략 두 곳에 출처 있는 숫자를 요구합니다.",
    "고객을 셀 수 있는 단위로 정한 뒤 통계를 찾고, 기준 시점을 확인해 내 고객으로 좁히는 가정은 따로 적습니다.",
    "맞는 공공 통계가 없다면 가까운 통계의 범위를 밝히고, 고객 인터뷰나 시범 판매로 직접 확인한 숫자를 덧붙입니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>사업계획서에 쓸 시장조사 숫자는 유료 보고서를 사기 전에 <strong>무료 공공 사이트 세 곳</strong>부터 열어 보는 편이 빠릅니다.</p>
  <p>산업·인구·사업체 수는 국가통계포털(KOSIS), 매장 상권과 주변 점포는 소상공인365, 분야별 원자료는 공공데이터포털에서 찾습니다.</p>
  <p>숫자 옆에는 <strong>작성 기관, 통계 이름, 기준 시점, 확인한 날짜</strong>를 한 줄로 붙여야 근거가 남습니다.</p>

  <h2>양식에서 숫자가 들어가는 두 칸</h2>
  <p>K-Startup에 올라온 <a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 사업계획서 양식</a>에서 시장조사 숫자가 들어가는 자리는 두 곳입니다.</p>

  <h3>1장 문제 인식 · 국내·외 시장 현황 및 문제점</h3>
  <p>평가지표는 문제인식을 "창업아이템을 개발하게 된 동기(문제인식), 해결방안(필요성) 등"으로 설명합니다.</p>
  <p>이 칸에는 문제를 겪는 사람이나 사업체가 얼마나 되는지, 그 불편이 얼마나 자주·크게 생기는지 넓은 숫자를 넣습니다.</p>

  <h3>3장 성장전략 · 경쟁사 분석, 목표 시장 진입 전략</h3>
  <p>평가지표는 성장전략을 "창업아이템의 사업화를 위한 시장진입 전략, 자금조달 방안 등"으로 봅니다.</p>
  <p>여기에는 처음 팔 지역·고객층의 크기와 같은 업종 경쟁 점포·대체 서비스 수를 좁혀서 적습니다. 같은 통계를 두 장에 반복하지 말고 1장은 넓게, 3장은 좁게 나누세요.</p>

  <h2>아이템별로 먼저 열 사이트</h2>
  <p>세 사이트는 모두 무료입니다. <a href="${KOSIS_INTRO_URL}" target="_blank" rel="noopener noreferrer">국가통계포털(KOSIS)</a>은 국가데이터처가 운영하며 400여 개 기관의 국가승인통계와 IMF·Worldbank·OECD 국제통계를 제공합니다.</p>
  <p>소상공인365(bigdata.sbiz.or.kr)는 <a href="${SBIZ365_PRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료</a> 기준 2006년부터 운영한 상권정보시스템을 고도화해 2025년 1월 2일 정식 오픈했습니다.</p>
  <p>빅데이터 상권분석(입지평가·배달정보 분석 리포트 포함), 내 가게 경영진단, 상권·시장 핫트렌드, 정책정보 올가이드와 초보자용 '따라하기' 기능을 지원합니다.</p>
  <p><a href="${DATA_GO_KR_INTRO_URL}" target="_blank" rel="noopener noreferrer">공공데이터포털</a>은 공공기관이 보유한 데이터를 파일데이터, 오픈API, 시각화로 한곳에서 제공합니다.</p>
  <table>
    <thead>
      <tr>
        <th>아이템 종류</th>
        <th>먼저 열 곳</th>
        <th>찾을 숫자의 예</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>카페·음식점·학원 등 매장 업종</td>
        <td>소상공인365 빅데이터 상권분석</td>
        <td>후보 상권의 동종 점포 수, 유동인구, 배달 비중</td>
      </tr>
      <tr>
        <td>특정 고객층·업종 대상 제품·서비스</td>
        <td>KOSIS</td>
        <td>목표 인구·가구 수, 고객 업종의 사업체·종사자 수</td>
      </tr>
      <tr>
        <td>해외 판매 계획 아이템</td>
        <td>KOSIS 국제 통계</td>
        <td>진출 국가의 인구, 경제 규모 등 기초 통계</td>
      </tr>
      <tr>
        <td>교통·환경·보건 등 공공자료 분야</td>
        <td>공공데이터포털</td>
        <td>기관 공개 시설 목록, 이용 건수 등 원자료</td>
      </tr>
    </tbody>
  </table>
  <p>KOSIS에서 내 아이템 이름으로 검색해도 표가 안 나오면 <strong>고객이 속한 업종이나 인구 집단</strong>으로 바꿔 보세요. 미용실 예약 앱이라면 "예약 앱" 대신 "미용업 사업체 수"가 통계에 가깝습니다.</p>

  <h2>큰 숫자에서 내 고객 숫자로 좁히는 순서</h2>
  <ol>
    <li><strong>고객을 셀 수 있는 단위로 정합니다.</strong> "20~30대" 대신 "직원 5명 미만 미용실 원장"처럼 한 줄로 좁힙니다.</li>
    <li><strong>그 단위를 세는 통계를 찾습니다.</strong> 사람이면 인구·가구, 가게면 사업체 수, 지역 상권이면 소상공인365 점포 수입니다.</li>
    <li><strong>기준 시점을 확인합니다.</strong> 조사 연도와 공표 연도가 다를 수 있으니 표에 적힌 기준 연도를 그대로 옮깁니다.</li>
    <li><strong>좁히는 가정은 따로 적습니다.</strong> "온라인 예약 미사용 비율" 같은 추정치는 통계와 한 문장에 섞지 않습니다.</li>
  </ol>
  <p>전체 시장에서 처음 얻을 시장으로 나누는 산식은 <a href="/blog_detail/business-plan-market-size-tam-sam-som">사업계획서 시장규모</a> 글에서 자세히 볼 수 있습니다.</p>

  <h2>출처는 숫자 바로 옆에 한 줄로</h2>
  <p>출처를 맨 뒤 참고자료에만 모아 두면 평가자가 숫자를 확인할 때마다 페이지를 넘겨야 합니다. 표나 문장 바로 옆에 한 줄로 달아 두세요.</p>
  <div class="dh-note">
    <p><strong>출처 한 줄 형식</strong></p>
    <p>(출처: 작성 기관, 「통계 이름」, 기준 연도 또는 기준 시점, ○○○○.○○.○○ 확인)</p>
    <p>소상공인365처럼 조건을 골라 본 결과라면 선택한 지역·업종 조건도 괄호 안에 적습니다.</p>
  </div>
  <p>예를 들어 "국내 미용 시장은 계속 성장하고 있어 수요가 충분합니다"라는 문장은 근거가 비어 있습니다. 숫자 자리는 ○로 비워 두고 형식을 바꿔 보겠습니다.</p>
  <p>"전국 미용업 사업체는 ○만 곳이고, 직원 5명 미만이 ○%입니다(출처: 작성 기관, 「통계 이름」, ○○○○년 기준, 2026.12.13 확인)."</p>
  <p>"첫 1년은 ○○구 미용실 ○곳 중 ○곳을 목표로 합니다. ○○구 미용실 수는 소상공인365 상권분석에서 ○○구·미용업 조건으로 확인했습니다."</p>
  <p>막연한 평가 문장을 빼고 셀 수 있는 고객 단위와 출처만 남겼습니다. 성장 추세는 같은 통계의 몇 년 치를 나란히 놓아 보여 주면 됩니다.</p>

  <h2>공공 통계에 맞는 숫자가 없을 때</h2>
  <p>새로운 서비스일수록 딱 맞는 통계가 없는 경우가 많습니다. 숫자를 지어내거나 큰 시장 숫자로 덮기보다 두 가지로 나눠 적으세요.</p>

  <h3>가까운 공공 통계에 빈 범위 밝히기</h3>
  <p>고객을 세는 통계는 그대로 쓰되, "온라인 예약 미사용 비율은 공공 통계가 없어 인터뷰 결과로 대신했습니다"처럼 한계를 드러냅니다.</p>

  <h3>직접 확인한 숫자 붙이기</h3>
  <p>인터뷰·설문·시범 판매 결과는 몇 명에게 언제 확인했는지 함께 적습니다. 자세한 작성법은 <a href="/blog_detail/customer-interview-evidence-business-plan">사업계획서 고객 인터뷰 작성법</a> 글을 참고하세요.</p>
  <p>뉴스 기사나 블로그 숫자는 기사가 인용한 원 조사 기관과 보고서 이름을 찾아 적어야 합니다. 근거가 약한 문장을 손보는 방법은 <a href="/blog_detail/business-plan-missing-evidence">사업계획서 근거</a> 글에도 나와 있습니다.</p>

  <h2>자주 묻는 것</h2>
  <h3>유료 시장 보고서를 꼭 사야 하나요?</h3>
  <p>공공 통계로 고객 수와 경쟁 점포 수를 먼저 채우고, 그래도 비는 숫자가 있을 때 검토해도 늦지 않습니다.</p>
  <p>2026년 예비창업패키지 공고문은 1단계 지원 내용에 "BM 구체화를 위한 시장조사 및 최소기능 제품(MVP) 제작 등 사업화 준비"를 적었습니다. 다만 집행 가능한 비목과 범위는 협약 때 주관기관 기준을 확인해야 합니다.</p>

  <h3>통계 표를 그대로 캡처해 넣어도 되나요?</h3>
  <p>2026년 예비창업패키지 양식은 목차 1페이지를 빼고 10페이지 이내입니다. 큰 표를 통째로 넣기보다 필요한 숫자 두세 개만 작은 표로 뽑고 출처 한 줄을 다는 편이 분량을 아낍니다.</p>

  <h3>2027년 양식에도 같은 칸이 있을까요?</h3>
  <p>중소벤처기업부 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없습니다. 2027년에 지원할 사업의 새 공고가 나오면 문항과 세부항목 이름부터 다시 확인하세요.</p>

  <div class="dh-cta">
    <p>찾은 숫자와 출처를 양식 칸에 맞춰 문장으로 옮기기 어렵다면, 독스헌트에 아이템 정보와 지원할 공고를 넣어 양식 순서대로 된 사업계획서 초안을 먼저 받아 보세요. 초안의 시장 현황 문단에 찾은 통계와 출처 한 줄을 끼워 넣으면 됩니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=market-research-public-statistics-business-plan&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문 평가지표·지원 내용·[별첨 1] 사업계획서 양식(2026.12.13 확인)</a></li>
      <li><a href="${KOSIS_INTRO_URL}" target="_blank" rel="noopener noreferrer">국가통계포털(KOSIS), 국가통계포털 소개(2026.12.13 확인)</a></li>
      <li><a href="${SBIZ365_PRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료, 데이터 기반 소상공인 경영지원 플랫폼 '소상공인 365' 정식서비스 런칭(2024.12.31, 2026.12.13 확인)</a></li>
      <li><a href="${DATA_GO_KR_INTRO_URL}" target="_blank" rel="noopener noreferrer">공공데이터포털, 포털 소개(2026.12.13 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)(2026.12.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
