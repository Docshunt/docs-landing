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
  modifiedDate: "2026.12.29",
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
    "신사업창업사관학교라는 이름으로는 새 공고를 찾기 어렵습니다. 중소벤처기업부 소상공인 지원사업 통합 공고는 2025년부터 이 사업을 '혁신 소상공인 창업지원(옛 신사업창업사관학교)'으로 적었고, 2026년 공고는 신청 창구를 소상공인24로 안내했습니다.",
    "같은 해 소상공인시장진흥공단은 모두의 창업 프로젝트의 로컬트랙을 맡아 예비창업자를 뽑았고, 사업화자금은 최대 3천만원이었습니다. 2차 모집공고는 선정자가 지켜야 할 규정에 '신사업창업사관학교 운영지침'을 넣었습니다.",
    "1차 모집공고의 로컬트랙은 예전 신사업창업사관학교에서 사업화 자금을 받은 사람을 기수와 관계없이 신청 제외 대상으로 두었습니다. 2차 공고의 로컬트랙 제외 목록에는 이 항목이 따로 적혀 있지 않았습니다.",
    "1차 로컬트랙은 사업자등록이 없는 예비창업자만 받았고, 2차는 업력 7년 이내 기창업자도 받되 2라운드에 오르면 사업자등록을 하도록 했습니다.",
    "정책브리핑 기사(2026.12.4)에 따르면 2027년 모두의 창업은 연 2회, 총 2만 명 규모로 예산이 확정됐습니다. 2027년 창업지원사업 통합공고에는 모두의 창업 모집공고가 2027년 2월 또는 3월에 나온다고 적혀 있습니다. 대상은 예비창업자와 다른 업종으로 창업하려는 기창업자입니다. 로컬트랙도 이어질 것으로 보입니다. 2027년 멘토기관 모집 수정공고(제2026-696호)가 로컬트랙을 맡을 기관을 8개 내외로 따로 뽑기 때문입니다. 단, 로컬트랙의 모집 인원과 자격은 참여자 모집공고가 나와야 알 수 있습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>신사업창업사관학교라는 이름으로는 새 공고를 찾기 어렵습니다. 중소벤처기업부 소상공인 지원사업 통합 공고는 <a href="${SMALL_BIZ_2025_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2025년 공고</a>부터 이 사업을 <strong>'혁신 소상공인 창업지원(옛 신사업창업사관학교)'</strong>으로 적었고, <a href="${SMALL_BIZ_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 공고</a>는 신청 창구를 소상공인24로 안내했습니다. 그리고 2026년 소상공인시장진흥공단은 <a href="${MODOO1_NOTICE_URL}" target="_blank" rel="noopener noreferrer">모두의 창업 프로젝트</a>의 <strong>로컬트랙</strong>을 맡아 예비창업자를 뽑았습니다. 2026년 12월 29일에 나온 <a href="${SMALL_BIZ_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 공고</a>에는 '혁신 소상공인 창업지원'도 '신사업창업사관학교'도 없습니다. 예비창업자가 다음으로 볼 공고는 2027년 2월 또는 3월에 나올 예정인 모두의 창업입니다.</p>
  <p>옛 이름으로 검색하면 2025년까지의 모집 기사와 후기가 먼저 나옵니다. 그 글에 적힌 교육 기간, 점포 체험, 지원금 액수를 그대로 믿고 준비하면 지금 공고와 어긋납니다. 아래는 공고문 원문에서 확인한 것만 모았습니다.</p>

  <h2>공고문에 남은 네 가지 단서</h2>
  <p>두 사업이 같은 사업이라고 한 문장으로 못 박은 공고는 찾지 못했습니다. 다만 공식 문서 네 곳이 같은 방향을 가리킵니다.</p>
  <table>
    <thead>
      <tr>
        <th>문서</th>
        <th>적힌 내용</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2025년 소상공인 지원사업 통합 공고<br />(제2024-617호, 2024.12.27)</td>
        <td>사업명 '혁신소상공인 창업지원(옛 신사업창업사관학교)', 예비창업자 510명 내외, 예산 192.3억원, 신청은 신사업창업사관학교 홈페이지</td>
      </tr>
      <tr>
        <td>2026년 소상공인 지원사업 통합 공고<br />(제2025-652호, 2025.12.29)</td>
        <td>사업명 '혁신 소상공인 창업지원(옛 신사업창업사관학교)', 예비창업자 560명 내외, 예산 225.5억원, 소상공인24(sbiz24.kr) 온라인 신청</td>
      </tr>
      <tr>
        <td>모두의 창업 1차 모집공고<br />(제2026-208호, 2026.3.26)</td>
        <td>로컬트랙 운영기관은 소상공인시장진흥공단. 신청 제외 대상에 '신사업창업사관학교사업에서 사업화 자금 지원을 받은 자(기수 불문)'</td>
      </tr>
      <tr>
        <td>모두의 창업 2차 모집공고<br />(제2026-511호, 2026.8.20)</td>
        <td>선정자가 지켜야 할 관련 규정 목록에 '신사업창업사관학교 운영지침'</td>
      </tr>
    </tbody>
  </table>
  <p>정리하면, 예전 신사업창업사관학교를 맡던 소상공인시장진흥공단이 2026년에는 모두의 창업 로컬트랙에서 예비창업자를 뽑았고, 그 운영에 신사업창업사관학교 운영지침이 함께 적용됐습니다. 2026년 1~2월에 '혁신 소상공인 창업지원'이 따로 모집됐는지는 공식 자료로 확인하지 못했습니다.</p>

  <h2>예전 방식과 2026년 로컬트랙, 무엇이 달라졌나</h2>
  <p>통합 공고가 설명한 계획과 모두의 창업 공고를 나란히 놓으면 차이가 보입니다.</p>
  <table>
    <thead>
      <tr>
        <th>항목</th>
        <th>혁신 소상공인 창업지원(통합 공고상 계획)</th>
        <th>모두의 창업 로컬트랙(1차·2차 공고)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>대상</td>
        <td>예비창업자</td>
        <td>1차: 예비창업자만<br />2차: 예비창업자 또는 업력 7년 이내 기창업자</td>
      </tr>
      <tr>
        <td>규모</td>
        <td>560명 내외</td>
        <td>1차 1,000명, 2차 2,000명(1라운드 진출 기준)</td>
      </tr>
      <tr>
        <td>지원</td>
        <td>창업 교육, 1:1 멘토링, 점포경영체험, 사업화 자금(브랜딩·시제품·패키징·마케팅·점포 리모델링)</td>
        <td>창업활동자금, 멘토링, 사업화자금 최대 3천만원, 최종 우승자 상금 최대 1억원</td>
      </tr>
      <tr>
        <td>선발</td>
        <td>선정 평가 → 교육·팀빌딩 → 오디션 및 사업화</td>
        <td>2차 기준: 도전신청서 아이디어 심사 → 지역 예선(서류) → 권역별 공개 피칭 → 전국 오디션</td>
      </tr>
      <tr>
        <td>신청</td>
        <td>소상공인24(sbiz24.kr)</td>
        <td>모두의 창업 플랫폼(modoo.or.kr)</td>
      </tr>
    </tbody>
  </table>
  <p>가장 큰 변화는 첫 관문입니다. 예전처럼 교육생으로 먼저 뽑히는 구조가 아니라, 처음에는 <strong>도전신청서 한 장으로 아이디어를 심사</strong>합니다. <a href="${MODOO1_PRESS_URL}" target="_blank" rel="noopener noreferrer">1차 보도자료</a>는 로컬트랙을 지역 특색과 자원을 활용한 창업 아이디어를 가진 예비창업자 대상으로 소개했고, 공고문은 로컬트랙을 '지역자원을 기반으로 창의성과 혁신성을 결합하여 새로운 가치를 창출'하는 창업으로 정의했습니다.</p>

  <h2>예전에 지원금을 받았다면 다시 낼 수 있나</h2>
  <p>1차 공고 로컬트랙은 신사업창업사관학교에서 <strong>사업화 자금</strong>을 받은 사람을 기수와 관계없이 신청 제외 대상으로 두었습니다. 교육만 듣고 사업화 자금을 받지 않았다면 이 항목에는 해당하지 않습니다.</p>
  <p><a href="${MODOO2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 공고</a>의 로컬트랙 제외 목록에는 이 문장이 따로 없었습니다. 대신 1차 모두의 창업에서 2라운드를 통과해 사업을 수행 중인 사람, 1차에서 지원을 일부 받고 정당한 사유 없이 중도 포기한 사람이 새로 빠졌습니다. 제외 대상은 공고마다 달라졌으니, 다음 공고가 나오면 이 목록부터 읽는 편이 안전합니다.</p>

  <h2>사업자등록 시점과 막히는 업종</h2>
  <p>예비창업자 여부는 두 공고 모두 국세청의 <strong>사업자등록사실여부증명원</strong>으로 판단했고, 아이디어가 선정되면 통보일로부터 5일 안에 운영기관에 내야 했습니다. 업종이나 매출과 관계없이 본인 명의 사업자등록이 있으면 예비창업자가 아닙니다. 2차 공고는 직원 없이 부동산임대업만 하는 개인사업자를 조건부로 예비창업자로 봤습니다.</p>
  <ul>
    <li><strong>1차 로컬트랙:</strong> 공고일부터 선정일까지 사업자등록이 없어야 했습니다.</li>
    <li><strong>2차 로컬트랙:</strong> 기창업자도 받았지만, 기존 사업과 다른 업종으로 창업해야 하고 2라운드에 오르면 사업자등록을 해야 했습니다. 라운드 중 등록 시점은 <a href="/blog_detail/modoo-startup-business-registration-during-round">모두의 창업 사업자등록 글</a>에 따로 정리했습니다.</li>
  </ul>
  <p>업종 제한도 있습니다. 1차 로컬트랙은 음식점업, 주점업, 비알콜음료점업, 종합소매업, 자동차 판매업 등으로 창업하려는 사람을 제외하되, 이종업종 결합·구독경제·로컬자원 융합처럼 혁신성이 평가에서 인정되면 예외적으로 지원할 수 있다고 적었습니다. 2차 공고에서는 이 목록이 빠지고, 1차에도 있던 소상공인정책자금 융자제외 대상업종만 남았습니다. 유흥주점, 금융·보험업, 부동산업과 보건업(일부 예외) 등이 들어 있고 음식점과 카페는 없습니다. 이렇게 공고마다 달라지니 카페나 식당을 준비한다면 새 공고의 제외 업종부터 확인하세요. 아이디어 문장에는 '무엇이 새로운지'가 먼저 보여야 합니다.</p>

  <h2>도전신청서 아이디어 문장, 이렇게 바꿔 봅니다</h2>
  <p>아래는 설명을 위한 가정 예시입니다. 실제 평가 결과를 보장하지 않습니다.</p>
  <blockquote>
    <p><strong>처음 문장:</strong> 고향인 지역에서 감성 카페를 열어 지역 주민과 관광객에게 맛있는 디저트를 제공하겠습니다.</p>
  </blockquote>
  <p>이 문장은 음식점·음료점 창업으로만 읽힙니다. 지역자원이 무엇인지, 기존 가게와 무엇이 다른지가 없습니다.</p>
  <blockquote>
    <p><strong>고친 문장:</strong> 지역 농가에서 크기 기준에 못 미쳐 버려지는 감자를 받아 냉동 감자빵으로 만들고, 수도권 고객에게 월 정기배송합니다. 매장은 제조 공간과 체험 공간으로만 씁니다.</p>
  </blockquote>
  <p>고친 문장에는 지역자원(농가의 감자), 새로운 방식(정기배송), 판매 대상이 들어 있습니다. 공고의 로컬트랙 정의와 1차 공고가 든 예외 사유(구독경제, 로컬자원 융합)에 맞춰 읽을 수 있습니다. 실제로 쓸 때는 농가 이름, 연간 버려지는 양처럼 직접 확인한 숫자를 붙이세요.</p>

  <h2>2027년을 기다린다면 지금 할 일</h2>
  <p><a href="${BUDGET_FINAL_URL}" target="_blank" rel="noopener noreferrer">정책브리핑 기사(2026.12.4)</a>에 따르면 2027년 모두의 창업은 <strong>연 2회, 총 2만 명</strong> 규모로 예산이 확정됐습니다. <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 창업지원사업 통합공고</a>에는 모두의 창업 모집공고가 2027년 2월 또는 3월에 나온다고 적혀 있습니다. 대상은 예비창업자와 다른 업종으로 창업하려는 기창업자입니다. 로컬트랙도 이어질 것으로 보입니다. <a href="${MENTOR_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년 멘토기관 모집 수정공고</a>(제2026-696호)가 로컬트랙을 맡을 기관을 8개 내외로 따로 뽑기 때문입니다. 단, 로컬트랙의 모집 인원과 자격은 참여자 모집공고가 나와야 알 수 있습니다. 달라지는 점은 <a href="/blog_detail/modoo-startup-3-2027-changes">2027년 모두의 창업 글</a>에서 볼 수 있습니다.</p>
  <ol>
    <li><strong>볼 곳 정하기:</strong> 예비창업자라면 모두의 창업 플랫폼(modoo.or.kr)에서 2월부터 모집공고를 확인합니다. 이미 사업을 하는 소상공인이라면 소상공인24(sbiz24.kr)에서 '로컬앵커 트랙(옛 로컬기업 육성)'을 봅니다. 지원 규모가 2026년 291개사에서 2027년 600개사 내외로 늘었습니다. 공고 시기는 같은 문서 안에 1월과 2월이 함께 적혀 있으니 1월부터 확인하세요.</li>
    <li><strong>사업자등록 서두르지 않기:</strong> 예비창업자로 낼 생각이라면 공고 자격을 확인하기 전에 사업자를 내지 않는 편이 안전합니다. 홈택스에서 사업자등록사실여부증명원을 미리 떼어 본인 상태를 확인해 둡니다.</li>
    <li><strong>지역자원 한 줄 정리:</strong> 어느 지역의 어떤 자원을 쓰는지, 누구에게 무엇을 파는지를 한 문단으로 써 둡니다. 도전신청서의 첫 심사가 이 아이디어로 이뤄집니다.</li>
    <li><strong>트랙 하나만 고르기:</strong> 2026년 공고는 일반/기술트랙과 로컬트랙 중 한 트랙, 아이디어 하나만 받았습니다. 어느 쪽이 맞는지는 <a href="/blog_detail/modoo-startup-one-track-one-idea-rule">모두의 창업 중복신청 글</a>을 참고하세요.</li>
  </ol>

  <h2>자주 묻는 것</h2>
  <p><strong>신사업창업사관학교 수료생 정책자금 연계는 아직 있나요?</strong> 2026년 통합 공고의 '혁신 소상공인 창업지원' 설명에는 수료생 대상 정책자금 연계(교육 수료 후 1년 이내)가 적혀 있었습니다. 2026년 소상공인 정책자금 중 혁신성장촉진자금(일반형)도 수료생을 대상에 넣었습니다. 2027년에는 이 자금이 성장촉진자금으로 통합됐고, 공고의 신청 대상에 수료생은 없습니다. 대신 '모두의 창업 일정단계(라운드) 진출업체'가 들어 있습니다. 접수는 2027년 1월 26일에 시작합니다. 이미 수료했다면 신청할 수 있는 다른 자금을 국번 없이 1357에 물어보세요.</p>
  <p><strong>로컬트랙은 비수도권만 뽑나요?</strong> 아닙니다. 다만 2026년 1차·2차 모두 로컬트랙 선정 규모를 수도권 10% 내외, 비수도권 90% 내외로 나눴습니다.</p>

  <div class="dh-note">
    <p><strong>2026년 12월 29일 기준</strong></p>
    <p>2026년 모두의 창업 1차(2026.3.26~5.15)와 2차(2026.8.20~9.17) 모집은 모두 끝났습니다. 2027년 모두의 창업 모집공고는 아직 나오지 않았습니다. 새 공고가 나오면 그 공고문이 이 글보다 우선합니다.</p>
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
