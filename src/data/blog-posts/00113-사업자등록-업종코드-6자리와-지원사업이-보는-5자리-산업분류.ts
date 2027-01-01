import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const NTS_ONLINE_SELLER_URL = "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2483&cntntsId=7804";
const NTS_CODE_REFORM_URL = "https://nts.go.kr/nts/na/ntt/selectNttInfo.do?mi=2207&nttSn=38012";
const STARTUP_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const VAT_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const PRE_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";

export const post113 = {
  page: 1,
  index: 1,
  slug: "business-registration-industry-code",
  sourceUrl: "https://docshunt.ai/blog_detail/business-registration-industry-code",
  title: "사업자등록 업종코드 6자리와 지원사업이 보는 5자리 산업분류",
  titleLines: ["사업자등록 업종코드", "6자리와 지원사업이 보는", "5자리 산업분류"],
  titleLineBreaks: "always",
  description:
    "사업자등록 업종코드를 홈택스에서 찾는 방법과, 정부지원사업이 국세청 6자리 코드 대신 한국표준산업분류 5자리로 업종을 보는 이유를 정리했습니다. 제외 업종 확인과 업종 추가 정정신고 순서도 담았습니다.",
  seo: {
    mainKeyword: "사업자등록 업종코드",
    supportKeywords: ["업종코드 조회", "업종 추가 정정신고", "창업지원 제외 업종"],
    searchIntent: "사업자등록 때 업종코드를 어디서 조회해 어떻게 고르고, 정부지원사업이 업종을 어떤 기준으로 판단하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.26",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.11.26",
    note: "업종코드 예시와 신설 시점은 국세청 온라인 판매자 세무 안내에서, 업종코드와 한국표준산업분류의 대응 관계와 연계표는 국세청 업종분류코드 개편 공지에서, 창업 제외 업종과 같은 종류 사업의 판단 기준은 중소기업창업 지원법 시행령 제2조·제4조에서, 업종 변경 시 정정신고와 재발급 기한은 부가가치세법 시행령 제14조에서 2026년 11월 26일 확인했습니다. 지원 제외 업종 코드와 부동산임대업 예외는 2026년 예비창업패키지 수정 공고 제2026-207호 기준이며, 이 모집은 끝났고 다음 공고에서 문구가 바뀔 수 있습니다. 쇼핑몰 창업자 사례는 설명을 위한 가정입니다.",
    sources: [
      { label: "국세청, 온라인 판매자(SNS마켓) 세무 안내", url: NTS_ONLINE_SELLER_URL },
      { label: "국세청, 업종분류코드 개편 안내", url: NTS_CODE_REFORM_URL },
      { label: "국가법령정보센터, 중소기업창업 지원법 시행령 제2조·제4조", url: STARTUP_DECREE_URL },
      { label: "국가법령정보센터, 부가가치세법 시행령 제14조", url: VAT_DECREE_URL },
      { label: "중소벤처기업부, 2026년 예비창업패키지 수정 모집공고 제2026-207호", url: PRE_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00113-business-registration-industry-code-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00113-business-registration-industry-code-hero.jpg",
  paragraphs: [
    "사업자등록 업종코드는 국세청이 세금 신고에 쓰는 6자리 번호입니다. 정부 창업지원사업 공고는 한국표준산업분류 세세분류 5자리로 업종을 보므로 신청 전에 내 6자리 코드와 5자리 분류를 맞춰 봐야 합니다.",
    "국세청은 2019년 업종코드를 한국표준산업분류와 대응하도록 개편했습니다. 홈택스 기준·단순경비율(업종코드) 조회에서 코드를 찾고 연계표로 5자리 번호를 확인할 수 있습니다.",
    "중소기업창업 지원법 시행령 제4조의 창업 제외 업종은 일반유흥주점업(56211), 무도유흥주점업(56212), 카지노 운영업(91242), 기타 사행시설 관리 및 운영업(91249)입니다.",
    "사업 중 업종이 바뀌거나 늘면 부가가치세법 시행령 제14조에 따라 정정신고를 하고, 세무서는 신고일부터 2일 이내에 사업자등록증을 다시 발급합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>사업자등록 업종코드는 국세청이 세금 신고에 쓰는 <strong>6자리 번호</strong>입니다.</p>
  <p>그런데 정부 창업지원사업 공고는 업종을 이 번호로 적지 않습니다. 제외 업종도, 동종·이종 판단도 <strong>한국표준산업분류 세세분류 5자리</strong>를 씁니다.</p>
  <p>그래서 사업자등록 화면에서 한 번, 지원사업 공고를 읽을 때 한 번, 두 번호를 맞춰 봐야 합니다.</p>

  <h2>6자리 코드와 5자리 분류는 무엇이 다른가</h2>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>국세청 업종코드</th>
        <th>한국표준산업분류 세세분류</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>자릿수</td>
        <td>6자리 (예: 525101)</td>
        <td>5자리 (예: 56211)</td>
      </tr>
      <tr>
        <td>만드는 곳</td>
        <td>국세청</td>
        <td>국가데이터처 작성·고시</td>
      </tr>
      <tr>
        <td>쓰이는 곳</td>
        <td>사업자등록, 부가세·종합소득세 신고, 경비율</td>
        <td>창업지원 제외 업종, 동종·이종 업종 판단</td>
      </tr>
      <tr>
        <td>사업자등록증 표기</td>
        <td colspan="2">번호가 아니라 업태·종목이 글자로 적힘</td>
      </tr>
    </tbody>
  </table>
  <p>두 번호가 따로 노는 것은 아닙니다. <a href="${NTS_CODE_REFORM_URL}" target="_blank" rel="noopener noreferrer">국세청 업종분류코드 개편 안내</a>를 보면 국세청은 2019년 업종코드를 979개에서 1,585개로 늘려 표준산업분류와 맞췄고 연계표도 함께 내놓았습니다.</p>
  <p>전산 코드가 바뀌어도 사업자등록증의 업태·종목 글자는 그대로입니다. 등록증만 봐서는 내 코드가 몇 번인지 알 수 없습니다.</p>

  <h2>홈택스에서 내 업종코드 찾기</h2>
  <ol>
    <li>홈택스 '조회/발급 → 기타조회' 아래의 <strong>기준·단순경비율(업종코드) 조회</strong> 화면을 엽니다.</li>
    <li>판매할 물건이나 서비스의 핵심 단어나 숫자로 검색합니다.</li>
    <li>코드 옆 <strong>적용범위</strong>와 예시를 읽고 내 사업과 맞는지 확인합니다.</li>
    <li>연계표에서 대응하는 표준산업분류 5자리 번호를 찾아 메모해 둡니다.</li>
  </ol>
  <p>이름이 비슷해도 적용범위가 갈립니다. <a href="${NTS_ONLINE_SELLER_URL}" target="_blank" rel="noopener noreferrer">국세청 온라인 판매자 세무 안내</a>는 같은 통신판매업도 세 코드로 나눕니다.</p>
  <ul>
    <li><strong>525101 전자상거래 소매업:</strong> 온라인으로 상품을 소매합니다. 오픈마켓 판매자가 해당하며 SNS 판매는 빠집니다.</li>
    <li><strong>525104 SNS 마켓:</strong> 블로그·카페 등 SNS 채널 판매·알선·중개 코드입니다(2019년 9월 1일 이후 신규·정정 적용).</li>
    <li><strong>525103 전자상거래 소매중개업:</strong> 오픈마켓 운영 사업자용이며 입점 판매자는 제외됩니다.</li>
  </ul>

  <h2>스마트스토어와 인스타그램을 같이 한다면</h2>
  <p>예를 들어 국내 제조사에서 반려동물 용품을 사들여 오픈마켓에서 팔고, 인스타그램 공동구매도 가끔 열 계획이라고 해 보겠습니다.</p>
  <p>매출 대부분이 오픈마켓 재판매라면 주업종은 <strong>525101 전자상거래 소매업</strong>이 맞습니다. 인스타그램 판매가 일회성이 아니라 계속·반복된다면 <strong>525104 SNS 마켓</strong> 추가를 검토하세요.</p>
  <p>반대로 상품을 직접 만들어 판다면 판매 채널이 온라인이어도 제조업 쪽 코드가 맞을 수 있습니다. 판매 코드보다 제조 품목 적용범위부터 찾아보세요.</p>
  <p>업종은 사업계획서 아이템과도 이어져야 합니다. 2026년 예비창업패키지는 <strong>선정된 창업아이템 관련 업종으로</strong> 협약종료일 2개월 전까지 사업자등록을 하도록 했습니다.</p>
  <p>계획서는 'AI 기반 반려동물 맞춤 플랫폼'인데 등록을 소매업만 해 두면 연결이 약해 보입니다. 평가 단계와 분야별 정원은 <a href="/blog_detail/pre-startup-package-competition-managing-institution">예비창업패키지 경쟁률 글</a>에서 볼 수 있습니다.</p>

  <h2>지원사업에서 업종이 걸리는 세 곳</h2>

  <h3>1. 창업 제외 업종</h3>
  <p><a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">중소기업창업 지원법 시행령 제4조</a>와 <a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 공고</a> 붙임 1이 뺀 업종은 네 가지입니다.</p>
  <ul>
    <li>일반유흥주점업(56211), 무도유흥주점업(56212)</li>
    <li>카지노 운영업(91242), 기타 사행시설 관리 및 운영업(91249)</li>
  </ul>
  <p>시행규칙에 따로 정한 추가 업종은 없었습니다(2026년 11월 26일 확인). 이미 운영하는 사람뿐 아니라 <strong>운영하려는 사람</strong>도 제외되며, 개별 공고가 제외 업종을 더 둘 수 있습니다.</p>

  <h3>2. 같은 업종으로 다시 창업하는 경우</h3>
  <p>시행령 제2조는 폐업 뒤 같은 세세분류 사업을 다시 여는 것을 창업에서 뺍니다. 2026년 9월 1일부터는 폐업일 뒤 1년 이상 지나면 창업으로 봅니다.</p>
  <p>2026년 예비창업패키지는 당시 기준으로 폐업일 뒤 3년(부도·파산은 2년)을 요구했습니다. 업력 계산은 <a href="/blog_detail/startup-business-age-criteria">창업 업력 기준 글</a>에 따로 정리했습니다.</p>

  <h3>3. 부동산임대업만 하고 있는 경우</h3>
  <p>2026년 예비창업패키지는 2026년 1월 22일 기준 직원 없이 <strong>부동산임대업만</strong> 하는 개인사업자에게 예외를 뒀습니다. 협약 종료 2개월 전까지 다른 업종 법인으로 창업하면 신청할 수 있었습니다.</p>
  <p>등록증에 다른 업종이 하나라도 같이 올라가 있으면 이 예외를 못 씁니다. '혹시 몰라' 넣어 둔 업종이 여기서 발목을 잡습니다.</p>

  <h2>업종을 추가하거나 바꾸는 순서</h2>
  <p><a href="${VAT_DECREE_URL}" target="_blank" rel="noopener noreferrer">부가가치세법 시행령 제14조</a>에 따라 업종이 바뀌면 지체 없이 <strong>사업자등록 정정신고</strong>를 해야 합니다. 세무서나 홈택스로 낼 수 있고, 신고일부터 <strong>2일 이내</strong>에 새 등록증이 나옵니다.</p>
  <ol>
    <li>추가할 6자리 코드와 대응하는 5자리 분류가 지원할 공고의 제외·동종 조건에 걸리지 않는지 봅니다.</li>
    <li>사업자등록증과 필요한 허가·등록 서류를 첨부해 정정신고를 냅니다.</li>
    <li>재발급된 등록증의 업태·종목이 사업계획서 아이템과 맞는지 확인하고, 공고 판단 기준일보다 앞서 정정이 끝났는지 날짜를 기록해 둡니다.</li>
  </ol>

  <h2>자주 묻는 질문</h2>
  <h3>예비창업자는 업종코드를 미리 정해야 하나요?</h3>
  <p>등록 전에는 코드가 없지만 선정 뒤 기한 안에 아이템 관련 업종으로 등록해야 하니 미리 찾아 두는 편이 낫습니다. 시점은 <a href="/blog_detail/pre-startup-package-business-registration-deadline">예비창업패키지 사업자등록 글</a>에서 다뤘습니다.</p>
  <p>합격 후기를 참고할 때는 어느 해 공고 기준인지부터 보세요. 읽는 순서는 <a href="/blog_detail/pre-startup-package-review-reading-checklist">예비창업패키지 후기·경쟁률 글</a>에 있습니다.</p>

  <h3>업종코드를 잘못 골랐으면 불이익이 있나요?</h3>
  <p>실제 사업과 다르면 정정신고로 바로잡습니다. 코드는 경비율과 연결돼 세금이 달라질 수 있으니 애매하면 국세상담센터(126)나 세무사에게 적용범위를 확인하세요.</p>

  <h3>업종을 여러 개 등록해도 되나요?</h3>
  <p>실제로 하는 사업이면 여러 개 올릴 수 있습니다. 다만 부동산임대업 예외처럼 업종 수가 자격에 영향을 주는 공고가 있으니 하지 않는 사업은 미리 넣지 마세요.</p>

  <div class="dh-cta">
    <p>업종을 정리했다면 사업계획서의 아이템 설명도 같은 말로 맞춰 둘 차례입니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 초안을 먼저 만들어 볼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=business-registration-industry-code&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${NTS_ONLINE_SELLER_URL}" target="_blank" rel="noopener noreferrer">국세청, 온라인 판매자(SNS마켓) 세무 안내 (2026.11.26 확인)</a></li>
      <li><a href="${NTS_CODE_REFORM_URL}" target="_blank" rel="noopener noreferrer">국세청, 업종분류코드 개편 안내 (2026.11.26 확인)</a></li>
      <li><a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 시행령 제2조·제4조 (2026.11.26 확인)</a></li>
      <li><a href="${VAT_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 부가가치세법 시행령 제14조 (2026.11.26 확인)</a></li>
      <li><a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 수정 모집공고 제2026-207호 (2026.11.26 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
