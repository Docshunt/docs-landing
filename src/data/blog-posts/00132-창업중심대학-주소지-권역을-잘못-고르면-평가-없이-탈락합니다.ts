import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const REGIONAL_2026_NOTICE_URL = "https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000119067";
const K_STARTUP_NOTICE = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=";
const REGIONAL_2026_REVISED_URL = `${K_STARTUP_NOTICE}176503`;
const UNIVERSITY_2026_REVISED_URL = `${K_STARTUP_NOTICE}176498`;
const HOST_2027_NOTICE_URL = "https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128233";
const PRESS_2026_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156746816";

export const post132 = {
  page: 1,
  index: 1,
  slug: "startup-central-university-region",
  sourceUrl: "https://docshunt.ai/blog_detail/startup-central-university-region",
  title: "창업중심대학 지역기반, 권역을 잘못 고르면 평가 없이 탈락합니다",
  titleLines: ["창업중심대학 지역기반,", "권역을 잘못 고르면", "평가 없이 탈락합니다"],
  titleLineBreaks: "always",
  description:
    "창업중심대학 지역기반은 예비창업자는 주소지, 창업기업은 본점이 있는 권역의 대학에 신청하는 것이 원칙입니다. 대학발과 다른 점, 2026년 공고문 기준 권역별 대학, 자부담, 심사 방식, 선정 뒤 의무를 정리했습니다.",
  seo: {
    mainKeyword: "창업중심대학",
    supportKeywords: ["창업중심대학 공고", "창업중심대학 신청 자격", "창업중심대학 지역기반", "창업중심대학 대학발"],
    searchIntent:
      "창업중심대학 지역기반에 지원하려는 예비창업자와 업력 7년 이내 창업자가 어느 대학에 신청해야 하는지, 자격과 지원금·자부담, 심사 방식, 다음 공고 전 준비할 것을 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.08",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.16",
    note: "신청 대상과 업력 기준일, 지역기반·대학발 모집 규모와 중복 신청 처리, 6개 권역별 창업중심대학과 대학별 선정 규모, 타 권역 신청 시 탈락, 청년 우선 선정, 신청 제외 대상(창업사업화 협약 이력 3회 이상, 같은 해 다른 중앙부처 창업사업화 사업 등), 사업화 자금과 총사업비 구성, 접수 기간과 사업계획서 분량, 서류·발표 평가 절차와 60점 기준, 평가 항목, 이의신청 기한, 협약체결확약서, 협약기간, 선정 후 권역·사업자 유지 의무는 2026년도 창업중심대학 지역기반 (예비)창업기업 모집공고(수정, 중소벤처기업부 공고 제2026-205호) 첨부 공고문을 K-Startup에서 2026년 12월 16일 다시 확인했습니다. 대학발의 대상과 신청 권역, 주력산업 조건은 같은 날 대학발 모집공고(수정, 제2026-206호) 첨부 공고문에서 확인했습니다. 2027년 신규 주관기관 모집 기간과 (예비)창업기업 모집공고 예정 시기는 같은 날 신규 주관기관 모집공고(제2026-646호)에서 확인했습니다. 2027년 모집 조건은 확인되지 않았으며, 자부담 계산 예시는 설명을 위한 가정입니다.",
    sources: [
      {
        label: "기업마당, 2026년 창업중심대학 지역기반 (예비)창업기업 모집 공고(중소벤처기업부 공고 제2026-135호)",
        url: REGIONAL_2026_NOTICE_URL,
      },
      {
        label: "K-Startup, 2026년도 창업중심대학 지역기반 (예비)창업기업 모집공고(수정, 제2026-205호)",
        url: REGIONAL_2026_REVISED_URL,
      },
      {
        label: "K-Startup, 2026년도 창업중심대학 대학발 (예비)창업기업 모집공고(수정, 제2026-206호)",
        url: UNIVERSITY_2026_REVISED_URL,
      },
      { label: "기업마당, 2027년 창업중심대학 신규 주관기관 모집 공고", url: HOST_2027_NOTICE_URL },
      { label: "정책브리핑, 2026년 창업중심대학 참여기업 모집(중소벤처기업부 보도자료)", url: PRESS_2026_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00132-startup-central-university-regional-track-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00132-startup-central-university-regional-track-hero.jpg",
  paragraphs: [
    "창업중심대학은 예비창업자부터 업력 7년 이내 창업자까지 신청하는 중기부 지원사업입니다. 2026년 지역기반은 535개사 내외를 뽑아 사업화 자금을 평균 5천만 원, 최대 1억 원까지 지원했습니다.",
    "지역기반은 예비창업자 주소지나 창업기업 본점이 속한 권역의 대학에만 신청할 수 있습니다. 다른 권역 대학을 고르면 평가 없이 탈락합니다(레전드50+ 참여기업 예외).",
    "지역기반과 대학발 중 하나만 낼 수 있으며, 창업기업은 정부지원 70% 이하에 자기부담 30% 이상(현금 10% 이상·현물 20% 이하)을 맞춰야 합니다. 예비창업자는 자기부담이 없습니다.",
    "사업계획서 10쪽 이내 서류평가와 30분 이내 발표평가를 거쳐 선정되면 협약 종료일까지 권역을 유지하고, 종료 뒤 1년 이상 사업을 이어가야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>창업중심대학은 <strong>예비창업자부터 업력 7년 이내 창업자</strong>까지 신청할 수 있는 중소벤처기업부 창업사업화 지원사업입니다.</p>
  <p>2026년 지역기반 공고는 535개사 내외를 뽑아 사업화 자금을 <strong>평균 5천만 원, 최대 1억 원</strong>까지 지원했습니다(<a href="${REGIONAL_2026_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 지역기반 모집 공고</a>).</p>
  <p>다만 지역기반은 아무 대학이나 고를 수 없습니다. <a href="${REGIONAL_2026_REVISED_URL}" target="_blank" rel="noopener noreferrer">수정 공고(제2026-205호)</a>는 주소지나 본점이 속한 권역이 아닌 대학을 고르면 <strong>평가 절차 없이 탈락</strong>시킨다고 못 박았습니다.</p>

  <h2>주소지나 본점으로 신청 권역이 정해집니다</h2>
  <p>예비창업자는 <strong>주민등록상 주소지</strong>, 창업기업은 <strong>사업자등록증 본점 소재지</strong>가 기준입니다. 지점이나 분점 주소로는 신청할 수 없습니다.</p>
  <p>판단 시점은 신청 완료일(2026년은 3월 24일)이었습니다. 예외로 「레전드50+」 참여기업은 프로젝트 지역이 다르면 선정확인서 발급 광역자치단체 권역 대학에 신청할 수 있었습니다.</p>
  <table>
    <thead>
      <tr>
        <th>권역</th>
        <th>해당 지역</th>
        <th>2026년 창업중심대학</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>수도권</td><td>서울, 경기, 인천</td><td>한양대, 성균관대</td></tr>
      <tr><td>충청권</td><td>대전, 세종, 충남, 충북</td><td>호서대, 한남대, 충북대</td></tr>
      <tr><td>동남권</td><td>부산, 울산, 경남</td><td>부산대, 경상국립대</td></tr>
      <tr><td>호남권</td><td>광주, 전북, 전남, 제주</td><td>전북대, 전남대</td></tr>
      <tr><td>강원권</td><td>강원</td><td>강원대</td></tr>
      <tr><td>대경권</td><td>대구, 경북</td><td>대구대</td></tr>
    </tbody>
  </table>
  <p>대학마다 48개사 내외를 뽑았습니다. 수도권처럼 대학이 여럿이면 인천 기업이 한양대·성균관대를 비교해 고르듯 한 곳을 선택합니다.</p>
  <p>같은 아이템으로 이름만 바꿔 여러 대학에 내면 전부 탈락합니다. 선정 후 협약 종료일까지 권역을 못 지키면 제재·환수 대상이 될 수 있으니 주소 이전은 신청 전에 마치세요.</p>

  <h2>지역기반과 대학발, 둘 중 하나만 냅니다</h2>
  <p>2026년 모집 규모는 지역기반 535개사 내외, 대학발 222개사 내외였습니다. 둘 다 지원하면 <strong>최종 제출을 먼저 마친 유형 하나만</strong> 인정됩니다.</p>
  <p>지역기반은 권역 안의 (예비)창업자라면 대학과 무관하게 낼 수 있습니다.</p>
  <p>반면 <a href="${UNIVERSITY_2026_REVISED_URL}" target="_blank" rel="noopener noreferrer">대학발(제2026-206호)</a>은 대학 소속(재·휴학생, 교직원, 연구원), Bi-net 대학 보육 입주·기술이전 기업, 대학 기술지주 투자 기업 대상입니다.</p>
  <p>대학별 주력산업 아이템이어야 하며, 예비창업자는 관련 대학 권역, 창업기업은 관련 대학 또는 본점 권역에서 고릅니다.</p>

  <h2>나이와 업력보다 먼저 볼 제외 조건</h2>
  <p>2026년 기준 예비창업자는 공고일(3월 3일) 현재 본인 명의 사업자·법인이 없는 사람, 창업기업은 2019년 3월 4일~2026년 3월 3일 개업·설립 기업이었습니다.</p>
  <p>나이 제한은 없지만 지역기반 60%는 만 39세 이하 청년을 우선 뽑았습니다. 아래에 해당하면 신청할 수 없습니다.</p>
  <ul>
    <li>공고문 지정 중기부 창업사업화(예창패·초창패·창도패·창업중심대학 등) 협약 3회 이상</li>
    <li>같은 해(2026년) 중앙부처·공공기관 창업사업화 수행 중(중단·포기 포함, 이전 연도·지자체 가능)</li>
    <li>국세·지방세 체납, 금융 채무불이행 규제 중(예외 제외) 또는 휴·폐업 중</li>
  </ul>
  <p>타 사업 동시 선정 시 <strong>협약체결확약서를 먼저 낸 한 곳만</strong> 수행하며 다른 창진원 평가에서는 빠집니다(<a href="/blog_detail/pre-startup-package-agreement-commitment-other-programs">협약체결확약서 글</a> 참고).</p>

  <h2>1억 원짜리 계획이면 내 돈은 얼마인가</h2>
  <p>창업기업의 총사업비는 <strong>정부지원사업비 70% 이하 + 자기부담 30% 이상</strong>으로 짭니다. 자기부담은 현금 10% 이상, 현물 20% 이하입니다.</p>
  <p>예를 들어 총사업비를 1억 원으로 잡으면 정부지원 7,000만 원(70%), 현금 1,000만 원(10%), 현물 2,000만 원(20%)이 됩니다.</p>
  <p>현물은 대표·참여 직원 인건비, 사무실 임차료, 보유 기자재로 채웁니다. 현물 20%를 못 채우면 그만큼 현금을 더 넣어야 합니다.</p>
  <p><strong>예비창업자는 자기부담 없이 정부지원사업비 100%</strong>로 짤 수 있습니다. 현금·현물 계산은 <a href="/blog_detail/government-grant-self-funding">정부지원사업 자부담 글</a>에서 확인하세요.</p>

  <h2>사업계획서 10쪽, 발표와 질의응답 30분</h2>
  <p>심사는 요건검토 → 서류평가(2배수 내외) → 발표평가 → 최종 선정 순서입니다. 단계마다 60점 미만이면 정원이 남아도 떨어집니다.</p>
  <p>발표평가는 <strong>대표자 발표 15~20분과 질의응답을 합쳐 30분 이내</strong>입니다. 대표가 빠지면 평가에서 제외되며, 위임서를 받은 법인등기부등본상 임원만 대신 발표할 수 있습니다(외국인 대표는 통역사의 조력만 허용). 이의신청은 통보 다음 날부터 6일 안에 한 번 가능합니다.</p>
  <p>사업계획서는 10쪽 이내이고 마감 뒤 고칠 수 없습니다. 서류와 발표 모두 아래 네 항목을 봅니다.</p>

  <h3>문제인식과 실현가능성</h3>
  <p>문제인식은 아이템 개발 배경과 필요성을, 실현가능성은 협약기간 안의 개발·구체화 계획을 봅니다.</p>
  <p>2026년 협약기간은 8개월 이내(5~12월 예정)였습니다. 8개월 안에 끝낼 월별 산출물과 인터뷰 근거를 맞춰 적으세요(<a href="/blog_detail/business-plan-schedule-budget-alignment">일정·예산 맞추기 글</a> 참고).</p>

  <h3>성장전략과 팀 구성</h3>
  <p>성장전략은 첫 고객·가격·차별성·후속 자금조달을, 팀 구성은 대표와 채용 예정 인력의 역량과 역할 분담을 보여 줍니다.</p>

  <h2>선정된 뒤 지켜야 할 기한</h2>
  <p>협약체결확약서는 요청 다음 영업일부터 3일 이내입니다. 서류 통과 창업기업이 낼 창업기업확인서는 약 3주 걸리니 미리 신청하세요(<a href="/blog_detail/startup-company-confirmation-certificate">창업기업확인서 글</a> 참고).</p>
  <p>예비창업자는 협약 종료 30일 전까지 관련 업종 사업자등록을 마쳐야 합니다. 지역기반은 종료일까지 권역을 유지하고, 종료 뒤 1년 이상 사업을 이어가야 제재(1년 참여제한 등)를 피합니다.</p>

  <div class="dh-note">
    <p><strong>2026년 일정과 2027년 상황 (2026년 12월 16일 확인)</strong></p>
    <p>2026년은 3월 3일 공고, 3월 24일 18시 마감 뒤 서류(3~4월)·발표(4월)·선정(5월) 순이었습니다. 12월 2~23일 <a href="${HOST_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">신규 주관기관 모집</a>은 대학 선발 공고이며, 2027년 창업기업 모집은 2월 중 예정입니다.</p>
  </div>

  <h2>다음 공고 전에 해 둘 것</h2>
  <ol>
    <li>주소지·본점 권역을 확인하고 별첨 소개자료로 대학 프로그램을 비교합니다.</li>
    <li>2018~2025년 붙임 2 협약 이력이 3회 미만인지 확인합니다(창도패 성장촉진·창구·마중·정글·엔업 제외).</li>
    <li>대표 본인 K-Startup 실명인증(최대 3일 소요)과 자부담 현금 10% 이상을 준비합니다.</li>
    <li>네 항목에 맞춰 10쪽 초안을 미리 쓰고, 마감 2~3일 전에 제출합니다.</li>
  </ol>

  <div class="dh-cta">
    <p>창업중심대학 서류평가는 10쪽 이내 사업계획서 하나로 문제인식, 실현가능성, 성장전략, 팀 구성을 봅니다. 독스헌트에 공고와 회사 정보를 넣으면 평가 항목 순서에 맞춘 사업계획서 초안을 먼저 만들어 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-central-university-region&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${REGIONAL_2026_NOTICE_URL}" target="_blank" rel="noopener noreferrer">기업마당, 2026년 창업중심대학 지역기반 (예비)창업기업 모집 공고(중소벤처기업부 공고 제2026-135호, 2026.3.3 공고, 2026.12.16 확인)</a></li>
      <li><a href="${REGIONAL_2026_REVISED_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년도 창업중심대학 지역기반 (예비)창업기업 모집공고(수정, 제2026-205호, 첨부 공고문 포함, 2026.12.16 확인)</a></li>
      <li><a href="${UNIVERSITY_2026_REVISED_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년도 창업중심대학 대학발 (예비)창업기업 모집공고(수정, 제2026-206호, 첨부 공고문 포함, 2026.12.16 확인)</a></li>
      <li><a href="${HOST_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">기업마당, 2027년 창업중심대학 신규 주관기관 모집 공고(2026.12.2 게시, 2026.12.16 확인)</a></li>
      <li><a href="${PRESS_2026_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 2026년 창업중심대학 참여기업 모집(중소벤처기업부 보도자료, 2026.12.16 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
