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
  modifiedDate: "2026.12.23",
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
    "지원사업 사업계획서에 넣을 시장조사 숫자는 대부분 무료 공공 사이트 세 곳에서 시작할 수 있습니다. 산업·인구·사업체 수처럼 넓은 숫자는 국가통계포털(KOSIS), 매장을 여는 업종의 상권과 경쟁 점포는 소상공인365, 특정 분야의 원자료는 공공데이터포털에서 찾습니다.",
    "숫자 옆에는 기관, 통계 이름, 기준 시점, 확인한 날짜 네 가지를 함께 적습니다. 2026년 예비창업패키지 양식은 문제 인식 장에 '창업 아이템의 국내·외 시장 현황 및 문제점'을, 성장전략 장에 '경쟁사 분석, 목표 시장 진입 전략'을 쓰게 되어 있어 두 곳 모두 숫자의 출처가 드러나야 합니다.",
    "찾는 순서는 고객을 한 줄로 정하고, 그 고객을 세는 통계를 찾고, 기준 시점을 확인한 뒤, 내 아이템의 고객으로 좁히는 가정을 따로 적는 것입니다. 공공 통계에 맞는 숫자가 없으면 고객 인터뷰처럼 직접 확인한 범위를 밝혀서 씁니다.",
    "뉴스 기사나 블로그에 나온 시장 규모를 그대로 옮기기보다는 기사가 인용한 원래 조사 기관과 보고서를 찾아 그 이름으로 적는 편이 안전합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>지원사업 사업계획서에 넣을 시장조사 숫자는 대부분 <strong>무료 공공 사이트 세 곳</strong>에서 시작할 수 있습니다. 산업·인구·사업체 수처럼 넓은 숫자는 국가통계포털(KOSIS), 가게를 여는 업종의 상권과 주변 점포는 소상공인365, 특정 분야의 원자료는 공공데이터포털입니다. 그리고 숫자 옆에는 <strong>기관, 통계 이름, 기준 시점, 확인한 날짜</strong>를 함께 적습니다.</p>
  <p>유료 보고서를 사기 전에, 또는 뉴스 기사에서 본 "시장 규모 ○조 원"을 옮기기 전에 이 순서로 한 번 찾아보세요. 아래는 2026년 예비창업패키지 양식을 기준으로, 어느 칸에 어떤 숫자가 들어가는지부터 정리했습니다.</p>

  <h2>양식에서 숫자가 들어가는 두 칸</h2>
  <p>K-Startup에 올라온 <a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 사업계획서 양식</a>에서 시장조사 결과가 들어갈 자리는 두 곳입니다.</p>
  <table>
    <thead>
      <tr>
        <th>양식 위치</th>
        <th>인쇄된 세부항목</th>
        <th>들어갈 숫자</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1. 문제 인식(Problem)</td>
        <td>창업 아이템의 국내·외 시장 현황 및 문제점</td>
        <td>문제를 겪는 사람이나 사업체가 얼마나 되는지, 그 문제가 얼마나 자주·크게 생기는지</td>
      </tr>
      <tr>
        <td>3. 성장전략(Scale-up)</td>
        <td>경쟁사 분석, 목표 시장 진입 전략</td>
        <td>처음 팔 지역·고객층의 크기, 같은 업종 경쟁 점포나 대체 서비스의 수</td>
      </tr>
    </tbody>
  </table>
  <p>같은 공고문의 평가지표는 문제인식을 "창업아이템을 개발하게 된 동기(문제인식), 해결방안(필요성) 등"으로, 성장전략을 "창업아이템의 사업화를 위한 시장진입 전략, 자금조달 방안 등"으로 설명합니다. 그러니 1장의 숫자는 "이 문제가 실제로 있다"를, 3장의 숫자는 "처음 들어갈 시장이 여기다"를 보여 주는 데 쓰입니다. 같은 통계를 두 장에 반복해 붙이기보다 1장은 넓게, 3장은 좁게 나눠 쓰는 편이 읽기 쉽습니다.</p>

  <h2>아이템별로 먼저 열 사이트</h2>
  <p>세 곳 모두 무료이고, 각 기관이 밝힌 설명은 이렇습니다.</p>
  <ul>
    <li><strong><a href="${KOSIS_INTRO_URL}" target="_blank" rel="noopener noreferrer">국가통계포털(KOSIS)</a></strong>: 국가데이터처가 제공하는, 국내·국제 통계를 한곳에서 찾는 서비스입니다. 400여 개 기관이 작성하는 국가승인통계를 싣고 있고, IMF·Worldbank·OECD 같은 국제기구 통계도 제공한다고 소개합니다.</li>
    <li><strong>소상공인365(bigdata.sbiz.or.kr)</strong>: <a href="${SBIZ365_PRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료</a>에 따르면 2006년부터 운영한 상권정보시스템을 고도화해 2025년 1월 2일 정식 서비스를 시작했습니다. 빅데이터 상권분석(입지평가·배달정보 분석 리포트 포함), 내 가게 경영진단, 상권·시장 핫트렌드, 정책정보 올가이드를 제공하고, 처음 쓰는 사람을 위한 '따라하기' 기능이 있습니다.</li>
    <li><strong><a href="${DATA_GO_KR_INTRO_URL}" target="_blank" rel="noopener noreferrer">공공데이터포털</a></strong>: 공공기관이 만들거나 가진 공공데이터를 한곳에서 파일데이터, 오픈API, 시각화로 제공하는 통합 창구입니다.</li>
  </ul>
  <p>어디부터 열지는 아이템 종류로 고르면 됩니다. 아래 표는 독스헌트가 정리한 출발점이고, 한 곳에서 찾지 못하면 다른 곳으로 넘어가면 됩니다.</p>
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
        <td>카페·음식점·학원처럼 가게를 여는 업종</td>
        <td>소상공인365 빅데이터 상권분석</td>
        <td>후보 상권의 같은 업종 점포 수, 유동인구, 배달 비중</td>
      </tr>
      <tr>
        <td>특정 고객층이나 업종 전체를 상대로 파는 제품·서비스</td>
        <td>KOSIS</td>
        <td>고객이 되는 인구·가구 수, 고객이 되는 업종의 사업체 수와 종사자 수</td>
      </tr>
      <tr>
        <td>해외 판매를 계획하는 아이템</td>
        <td>KOSIS의 국제 통계</td>
        <td>진출하려는 나라의 인구, 경제 규모 같은 기초 숫자</td>
      </tr>
      <tr>
        <td>교통·환경·보건처럼 공공기관 자료가 많은 분야</td>
        <td>공공데이터포털</td>
        <td>기관이 공개한 시설 목록, 이용 건수 같은 원자료</td>
      </tr>
    </tbody>
  </table>
  <p>KOSIS에서 업종 이름을 넣었는데 원하는 표가 나오지 않으면, 내 아이템 이름이 아니라 <strong>고객이 속한 업종이나 인구 집단</strong>으로 바꿔 검색해 보세요. 예를 들어 미용실 예약 앱이라면 "예약 앱"보다 "미용업 사업체 수"가 통계에 가깝습니다.</p>

  <h2>큰 숫자에서 내 고객 숫자로 좁히는 순서</h2>
  <ol>
    <li><strong>고객을 한 줄로 정합니다.</strong> "20~30대"보다 "직원 5명 미만 미용실 원장"처럼 셀 수 있는 단위로 씁니다.</li>
    <li><strong>그 단위를 세는 통계를 찾습니다.</strong> 사람이면 인구·가구, 가게면 사업체 수, 지역 상권이면 소상공인365의 점포 수입니다.</li>
    <li><strong>기준 시점을 확인합니다.</strong> 공공 통계는 조사한 연도와 공표한 연도가 다를 수 있습니다. 표에 적힌 기준 연도를 그대로 옮깁니다.</li>
    <li><strong>좁히는 가정은 따로 적습니다.</strong> "그중 온라인 예약을 쓰지 않는 곳" 같은 비율은 통계가 아니라 내 가정이나 직접 조사 결과입니다. 숫자와 가정이 한 문장에 섞이지 않게 나눕니다.</li>
  </ol>
  <p>이렇게 좁힌 숫자를 전체 시장, 들어갈 수 있는 시장, 처음 얻을 시장으로 나누는 계산은 <a href="/blog_detail/business-plan-market-size-tam-sam-som">사업계획서 시장규모</a> 글에서 산식과 함께 다뤘습니다.</p>

  <h2>출처는 숫자 바로 옆에 한 줄로</h2>
  <p>출처를 맨 뒤 참고자료에만 모아 두면 읽는 사람이 숫자마다 뒤로 넘겨 확인해야 합니다. 표나 문장 바로 아래에 아래 형식으로 한 줄을 붙여 두면, 숫자가 어디서 왔는지와 얼마나 최근인지가 함께 보입니다.</p>
  <div class="dh-note">
    <p><strong>출처 한 줄 형식</strong></p>
    <p>(출처: 작성 기관, 「통계 이름」, 기준 연도 또는 기준 시점, ○○○○.○○.○○ 확인)</p>
    <p>소상공인365처럼 화면에서 조건을 골라 본 결과라면 고른 지역·업종 조건도 괄호 안에 함께 적습니다.</p>
  </div>
  <p>아래는 형식을 보여 주기 위한 <strong>가상의 예시</strong>입니다. 숫자 자리는 일부러 ○로 비워 두었습니다.</p>
  <table>
    <thead>
      <tr>
        <th>고치기 전</th>
        <th>고친 뒤(예시)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>국내 미용 시장은 계속 성장하고 있어 수요가 충분합니다.</td>
        <td>전국 미용업 사업체는 ○만 곳이고, 이 중 직원 5명 미만이 ○%입니다(출처: 작성 기관, 「통계 이름」, ○○○○년 기준, 2026.12.13 확인). 첫 1년은 ○○구 미용실 ○곳 중 ○곳을 목표로 합니다. ○○구 미용실 수는 소상공인365 상권분석에서 ○○구·미용업 조건으로 확인했습니다.</td>
      </tr>
    </tbody>
  </table>
  <p>고친 문장은 "성장하고 있다"는 평가를 빼고, 셀 수 있는 고객 단위와 숫자의 출처만 남겼습니다. 성장하는지 줄어드는지는 같은 통계의 몇 년 치를 나란히 놓으면 따로 보여 줄 수 있습니다.</p>

  <h2>공공 통계에 맞는 숫자가 없을 때</h2>
  <p>새로운 서비스일수록 딱 맞는 통계가 없는 경우가 많습니다. 이때는 숫자를 지어내거나 비슷해 보이는 큰 시장 숫자로 대신하지 말고, 두 가지로 나눠 씁니다.</p>
  <ul>
    <li><strong>가까운 공공 통계 + 범위 표시:</strong> 고객을 세는 통계는 쓰되 "온라인 예약 미사용 비율은 공공 통계로 확인하지 못해 아래 인터뷰 결과로 대신했습니다"처럼 빈 곳을 밝힙니다.</li>
    <li><strong>직접 확인한 숫자:</strong> 인터뷰나 설문, 시범 판매 결과를 몇 명에게 언제 확인했는지와 함께 적습니다. 답변을 근거 문장으로 바꾸는 방법은 <a href="/blog_detail/customer-interview-evidence-business-plan">사업계획서 고객 인터뷰 작성법</a> 글에 정리했습니다.</li>
  </ul>
  <p>뉴스 기사나 블로그에서 본 시장 규모를 쓰고 싶다면, 기사가 인용한 원래 조사 기관과 보고서 이름을 찾아 그 이름으로 적으세요. 기사 이름만 출처로 달면 숫자가 어떤 기준으로 계산됐는지 확인할 길이 없습니다. 근거가 약한 문장을 고르는 방법은 <a href="/blog_detail/business-plan-missing-evidence">사업계획서 근거</a> 글도 참고하세요.</p>

  <h2>자주 묻는 것</h2>
  <p><strong>유료 시장 보고서를 사야 하나요?</strong><br />공공 통계로 고객 수와 경쟁 점포 수를 먼저 채워 보고, 그래도 비는 숫자가 있을 때 검토해도 늦지 않습니다. 참고로 2026년 예비창업패키지 공고문은 1단계 지원 내용을 "BM 구체화를 위한 시장조사 및 최소기능 제품(MVP) 제작 등 사업화 준비"로 적었습니다. 다만 선정 뒤 어떤 비목으로 어디까지 집행할 수 있는지는 협약 때 주관기관 기준을 확인해야 합니다.</p>
  <p><strong>통계 표를 그대로 캡처해 넣어도 되나요?</strong><br />2026년 예비창업패키지 사업계획서는 목차 1페이지를 빼고 10페이지 이내입니다. 큰 표를 통째로 넣기보다 필요한 숫자 두세 개만 뽑아 작은 표로 만들고 출처 한 줄을 다는 편이 분량을 덜 씁니다.</p>
  <p><strong>2027년 양식에도 같은 칸이 있을까요?</strong><br />중소벤처기업부의 예비창업패키지는 <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 없습니다. 2027년에 지원할 다른 사업의 양식은 모집공고가 나오면 문항과 세부항목 이름부터 다시 확인하세요.</p>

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
