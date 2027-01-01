import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const SMALL_BIZ_2025_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1055474&cbIdx=310";
const SMALL_BIZ_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1064353&cbIdx=310";
const MODOO1_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066642&cbIdx=310";
const MODOO1_PRESS_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=86&bcIdx=1066657";
const MODOO2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";
const BUDGET_FINAL_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148977261";
const SMALL_BIZ_2027_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073760";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";
const MENTOR_2027_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do?schM=view&pbancSn=180030";
const SEMAS_2027_NOTICE_URL = "https://ols.semas.or.kr/ols/man/SMAN052M/page.do?bltwtrSeq=430&bbsTypeCd=01";
const SEMAS_2026_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1072683";

export const post135 = {
  page: 1,
  index: 1,
  slug: "new-business-startup-academy-modoo-local-track",
  sourceUrl: "https://docshunt.ai/blog_detail/new-business-startup-academy-modoo-local-track",
  title: "신사업창업사관학교, 바뀐 이름과 2026년 모두의 창업 로컬트랙",
  titleLines: ["신사업창업사관학교,", "바뀐 이름과 2026년", "모두의 창업 로컬트랙"],
  titleLineBreaks: "always",
  description:
    "신사업창업사관학교는 2025년 통합공고부터 '혁신 소상공인 창업지원'으로 적혔고, 2026년에는 소상공인시장진흥공단이 모두의 창업 로컬트랙을 맡았습니다. 공고문으로 확인한 신청 창구·자격·지원금 변화와 2027년 준비 순서를 정리했습니다.",
  seo: {
    mainKeyword: "신사업창업사관학교",
    supportKeywords: ["혁신 소상공인 창업지원", "신사업창업사관학교 2027", "모두의 창업 로컬트랙"],
    searchIntent: "신사업창업사관학교를 찾았는데 공고가 보이지 않아, 지금 이름과 신청 경로, 자격이 어떻게 바뀌었는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.11",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "사업 이름은 중소벤처기업부 공고 제2024-617호 「2025년 소상공인 지원사업 통합 공고」(신청은 신사업창업사관학교 홈페이지)부터 '혁신소상공인 창업지원(옛 신사업창업사관학교)'으로 적혔고, 2026년 계획(지원규모, 지원내용, 신청 창구, 일정)은 중소벤처기업부 공고 제2025-652호 「2026년 중소벤처기업부 소상공인 지원사업 통합 공고」 첨부 공고문에서, 모두의 창업 로컬트랙의 자격·제외 대상·라운드별 지원·관련 규정은 공고 제2026-208호(1차)와 제2026-511호(2차) 첨부 공고문 및 2026년 3월 26일 보도자료에서, 2027년 모두의 창업 규모는 2026년 12월 4일 정책브리핑 기사에서 2026년 12월 11일 확인했습니다. 2026년 1~2월에 '혁신 소상공인 창업지원'이 모두의 창업과 별도로 모집됐는지는 공식 자료로 확인하지 못해 본문에서 단정하지 않았습니다. 2026년 12월 29일에는 공고 제2026-702호 「2027년 소상공인 지원사업 통합 공고」의 25개 사업에 '혁신 소상공인 창업지원'과 '신사업창업사관학교'가 없는 것, 제2026-693호 창업지원사업 통합공고의 모두의 창업 공고 예정 시기와 대상, 제2026-511호의 로컬트랙 제외 업종과 라운드별 지원을 확인했습니다. 2027년 로컬트랙 멘토기관을 8개 내외로 뽑는 것은 K-Startup에 올라온 제2026-696호 멘토기관 모집 수정공고에서 확인했습니다. 2027년 로컬트랙의 참여 인원과 자격은 아직 공고되지 않았습니다.",
    sources: [
      { label: "중소벤처기업부, 2025년 소상공인 지원사업 통합 공고(공고 제2024-617호)", url: SMALL_BIZ_2025_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 소상공인 지원사업 통합 공고(공고 제2025-652호)", url: SMALL_BIZ_NOTICE_URL },
      { label: "중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고(공고 제2026-208호)", url: MODOO1_NOTICE_URL },
      { label: "중소벤처기업부 보도자료, '모두의 창업 프로젝트' 도전자 모집(2026.3.26)", url: MODOO1_PRESS_URL },
      { label: "중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고 2차(공고 제2026-511호)", url: MODOO2_NOTICE_URL },
      { label: "정책브리핑, 2027년 중소벤처기업부 예산 확정 기사(2026.12.4)", url: BUDGET_FINAL_URL },
      { label: "중소벤처기업부, 2027년 소상공인 지원사업 통합 공고(공고 제2026-702호)", url: SMALL_BIZ_2027_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      {
        label: "중소벤처기업부, 2027년 「모두의 창업 프로젝트」 멘토기관 모집 수정공고(제2026-696호, K-Startup)",
        url: MENTOR_2027_NOTICE_URL,
      },
      { label: "소상공인시장진흥공단, 2027년 소상공인 정책자금 융자사업 공고", url: SEMAS_2027_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 소상공인 정책자금 융자사업 공고(변경)(제2026-616호)", url: SEMAS_2026_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00135-new-business-startup-academy-modoo-local-track-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00135-new-business-startup-academy-modoo-local-track-hero.jpg",
  paragraphs: [
    "신사업창업사관학교는 2025년 통합 공고부터 '혁신 소상공인 창업지원'으로 적혔고, 2026년에는 소상공인시장진흥공단이 모두의 창업 로컬트랙을 맡아 예비창업자를 뽑았습니다.",
    "2027년 소상공인 지원사업 통합 공고에는 두 이름 모두 빠졌습니다. 예비창업자가 다음으로 확인할 공고는 2027년 2월 또는 3월에 나올 예정인 모두의 창업입니다.",
    "1차 로컬트랙은 예비창업자만 받고 신사업창업사관학교 사업화 자금 수혜자를 제외했지만, 2차는 업력 7년 이내 이종업종 기창업자도 받고 제외 목록도 달라졌습니다.",
    "2027년 모두의 창업은 연 2회 총 2만 명 규모로 예산이 확정됐고, 로컬트랙 멘토기관 8개 내외도 따로 뽑습니다. 예비창업자라면 사업자등록을 서두르지 말고 지역자원 기반 아이디어부터 다듬어 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>신사업창업사관학교라는 이름으로는 새 공고를 찾기 어렵습니다.</p>
  <p>중기부 통합 공고는 <a href="${SMALL_BIZ_2025_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2025년</a>부터 이 사업을 <strong>'혁신 소상공인 창업지원(옛 신사업창업사관학교)'</strong>으로 적었고, <a href="${SMALL_BIZ_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 공고</a>는 신청 창구를 소상공인24로 안내했습니다.</p>
  <p>같은 해 소상공인시장진흥공단은 <a href="${MODOO1_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업 프로젝트</a> <strong>로컬트랙</strong>을 맡아 예비창업자를 뽑았습니다. 2026년 12월 29일 나온 <a href="${SMALL_BIZ_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 통합 공고</a>에는 두 이름 모두 없습니다.</p>
  <p>옛 후기만 보고 점포 체험이나 교육 기간을 준비하면 지금 공고와 어긋납니다. 예비창업자가 다음으로 볼 공고는 2027년 2~3월 예정인 모두의 창업입니다.</p>

  <h2>공고문에 남은 네 가지 단서</h2>
  <p>두 사업이 같다고 못 박은 문서는 없지만, 공식 공고 네 건이 같은 흐름을 보여 줍니다.</p>
  <p>2025년 통합 공고(제2024-617호)는 예비창업자 510명·예산 192.3억 원에 신사업창업사관학교 홈페이지 신청을, 2026년 통합 공고(제2025-652호)는 560명·225.5억 원에 소상공인24 신청을 적었습니다.</p>
  <p>이어 2026년 3월 모두의 창업 1차 공고(제2026-208호)는 소상공인시장진흥공단이 로컬트랙을 맡고, 신사업창업사관학교 사업화 자금 수혜자(기수 불문)를 제외 대상에 올렸습니다.</p>
  <p>8월 <a href="${MODOO2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 공고(제2026-511호)</a>는 선정자가 따를 규정 목록에 '신사업창업사관학교 운영지침'을 넣었습니다. 2026년 1~2월에 별도 모집이 있었는지는 공식 자료로 확인되지 않았습니다.</p>

  <h2>예전 방식과 2026년 로컬트랙 비교</h2>
  <table>
    <thead>
      <tr>
        <th>항목</th>
        <th>혁신 소상공인 창업지원(계획)</th>
        <th>모두의 창업 로컬트랙(1·2차)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>대상</td>
        <td>예비창업자</td>
        <td>1차 예비창업자 / 2차 예비·업력 7년 이내 기창업자</td>
      </tr>
      <tr>
        <td>규모</td>
        <td>560명 내외</td>
        <td>1차 1,000명, 2차 2,000명(1라운드 기준)</td>
      </tr>
      <tr>
        <td>지원</td>
        <td>교육, 멘토링, 점포 체험, 사업화 자금</td>
        <td>창업활동자금, 멘토링, 사업화 최대 3천만 원, 우승 상금 최대 1억 원</td>
      </tr>
      <tr>
        <td>선발</td>
        <td>선정평가 → 교육·팀빌딩 → 오디션·사업화</td>
        <td>도전신청서 → 지역 예선 → 공개 피칭 → 전국 오디션(2차 기준)</td>
      </tr>
      <tr>
        <td>신청</td>
        <td>소상공인24(sbiz24.kr)</td>
        <td>모두의 창업 플랫폼(modoo.or.kr)</td>
      </tr>
    </tbody>
  </table>
  <p>가장 큰 변화는 첫 관문입니다. 교육생으로 먼저 뽑히는 대신 <strong>도전신청서 한 장으로 아이디어부터 심사</strong>합니다.</p>
  <p><a href="${MODOO1_PRESS_URL}" target="_blank" rel="noopener noreferrer">1차 보도자료</a>와 공고문은 로컬트랙을 지역 특색과 자원에 창의성·혁신성을 더해 새 가치를 만드는 창업으로 정의했습니다.</p>

  <h2>예전 수혜 여부와 사업자등록·제외 업종</h2>
  <h3>과거 지원금을 받았다면</h3>
  <p>1차 로컬트랙은 신사업창업사관학교에서 <strong>사업화 자금</strong>을 받은 사람을 기수와 무관하게 제외했습니다. 교육만 듣고 자금을 안 받았다면 해당하지 않습니다.</p>
  <p>2차 공고에서는 이 문장이 빠지고, 1차 2라운드 통과 수행자와 정당한 사유 없는 중도 포기자가 제외됐습니다. 새 공고가 나오면 제외 목록부터 확인하세요.</p>

  <h3>사업자등록 시점과 업종 제한</h3>
  <p>예비창업자 여부는 국세청 <strong>사업자등록사실여부증명원</strong>(선정 통보 후 5일 이내 제출)으로 봅니다. 1차는 공고일부터 선정일까지 미등록이어야 했습니다.</p>
  <p>2차는 직원 없는 부동산임대업 개인사업자를 조건부 예비창업자로 봤고, 기창업자도 다른 업종 창업 조건으로 받되 2라운드 진출 시 사업자등록을 요구했습니다. 등록 시점은 <a href="/blog_detail/modoo-startup-business-registration-during-round">모두의 창업 사업자등록 글</a>을 참고하세요.</p>
  <p>업종 기준도 달라졌습니다. 1차는 음식점·주점·비알콜음료점·종합소매·자동차판매업을 제외하되 구독경제·로컬자원 융합 등 혁신성이 인정되면 예외를 뒀습니다.</p>
  <p>2차는 이 목록이 빠지고 소상공인정책자금 융자제외 대상업종(유흥주점·금융·부동산·일부 보건업 등, 음식점·카페 없음)만 남았습니다. 카페나 식당을 준비한다면 새 공고의 제외 업종을 꼭 보세요.</p>

  <h2>도전신청서 문장, 이렇게 바꿔 보세요</h2>
  <p>예를 들어 지역 카페를 준비하는 예비창업자의 아이디어 문장을 고쳐 보겠습니다.</p>
  <blockquote>
    <p><strong>처음 문장:</strong> 고향에서 감성 카페를 열어 주민과 관광객에게 맛있는 디저트를 팔겠습니다.</p>
  </blockquote>
  <p>이 문장은 일반 음료점 창업으로만 읽힙니다. 지역자원이 무엇인지, 기존 가게와 무엇이 다른지 보이지 않습니다.</p>
  <blockquote>
    <p><strong>고친 문장:</strong> 지역 농가에서 크기 미달로 버려지는 감자로 냉동 감자빵을 만들어 수도권에 월 정기배송합니다. 매장은 제조·체험 공간으로만 씁니다.</p>
  </blockquote>
  <p>지역자원(농가 감자), 새 방식(정기배송), 판매 대상이 한 번에 드러납니다. 실제로 쓸 때는 농가 이름과 연간 폐기량처럼 직접 확인한 숫자를 붙이세요.</p>

  <h2>2027년을 기다린다면 지금 할 일</h2>
  <p><a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">정책브리핑(2026.12.4)</a>에 따르면 2027년 모두의 창업은 <strong>연 2회, 총 2만 명</strong> 규모로 확정됐습니다. <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에는 2~3월 공고 예정, 예비창업자와 이종업종 기창업자 대상으로 적혔습니다.</p>
  <p><a href="${MENTOR_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 멘토기관 수정공고(제2026-696호)</a>가 로컬트랙 기관 8개 내외를 따로 뽑아 로컬트랙도 이어질 전망입니다. 세부 변화는 <a href="/blog_detail/modoo-startup-3-2027-changes">2027년 모두의 창업 글</a>에서 보세요.</p>
  <ol>
    <li>예비창업자는 2월부터 modoo.or.kr을, 기창업 소상공인은 1월부터 sbiz24.kr '로컬앵커 트랙(옛 로컬기업 육성, 2026년 291개사→2027년 600개사 내외)'을 확인합니다.</li>
    <li>예비창업자로 지원한다면 공고 확인 전까지 사업자등록을 미루고, 홈택스에서 사업자등록사실여부증명원을 미리 확인해 둡니다.</li>
    <li>어느 지역 자원으로 누구에게 무엇을 팔지 한 문단으로 미리 써 둡니다.</li>
    <li>일반/기술트랙과 로컬트랙 중 한 트랙, 아이디어 하나만 골라 둡니다. 기준은 <a href="/blog_detail/modoo-startup-one-track-one-idea-rule">모두의 창업 중복신청 글</a>에 있습니다.</li>
  </ol>

  <h2>자주 묻는 것</h2>
  <h3>수료생 정책자금 연계는 아직 있나요</h3>
  <p>2026년 혁신성장촉진자금(일반형)은 수료생을 대상에 넣었지만, 2027년 성장촉진자금으로 통합되며 수료생은 빠지고 '모두의 창업 일정단계(라운드) 진출업체'가 들어갔습니다.</p>
  <p>접수는 2027년 1월 26일 시작합니다. 기존 수료생이 이용할 다른 자금은 1357에 문의하세요.</p>

  <h3>로컬트랙은 비수도권만 뽑나요</h3>
  <p>아닙니다. 다만 2026년 1·2차 모두 수도권 10% 내외, 비수도권 90% 내외로 비중을 나눴습니다.</p>

  <div class="dh-note">
    <p><strong>2026년 12월 29일 기준</strong></p>
    <p>2026년 모두의 창업 1차(3.26~5.15)와 2차(8.20~9.17) 모집은 끝났습니다. 2027년 새 공고가 나오면 그 공고문이 우선합니다.</p>
  </div>

  <div class="dh-cta">
    <p class="dh-cta-lead">다음 모집이 열리기 전에, 신청서 초안부터 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=new-business-startup-academy-modoo-local-track&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${SMALL_BIZ_2025_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2025년 소상공인 지원사업 통합 공고(공고 제2024-617호, 첨부 공고문, 2026.12.11 확인)</a></li>
      <li><a href="${SMALL_BIZ_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 중소벤처기업부 소상공인 지원사업 통합 공고(공고 제2025-652호, 첨부 공고문, 2026.12.11 확인)</a></li>
      <li><a href="${MODOO1_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고(공고 제2026-208호, 첨부 공고문, 2026.12.11 확인)</a></li>
      <li><a href="${MODOO1_PRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료, 아이디어 한 줄로 창업에 도전한다, '모두의 창업 프로젝트' 도전자 모집(2026.3.26)</a></li>
      <li><a href="${MODOO2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고 2차(공고 제2026-511호, 첨부 공고문, 2026.12.29 확인)</a></li>
      <li><a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 국가 창업 시대로 전환 가속…소상공인 지원·혁신기업 육성 강화(2026.12.4)</a></li>
      <li><a href="${SMALL_BIZ_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 소상공인 지원사업 통합 공고(공고 제2026-702호, 첨부 공고문, 2026.12.29 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호, 첨부 공고문, 2026.12.29 확인)</a></li>
      <li><a href="${MENTOR_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 「모두의 창업 프로젝트」 멘토기관 모집 수정공고(제2026-696호, K-Startup, 2026.12.29 확인)</a></li>
      <li><a href="${SEMAS_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">소상공인시장진흥공단, 2027년 소상공인 정책자금 융자사업 공고 (2026.12.29 공고, 2026.12.29 확인)</a></li>
      <li><a href="${SEMAS_2026_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 소상공인 정책자금 융자사업 공고(변경)(제2026-616호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
