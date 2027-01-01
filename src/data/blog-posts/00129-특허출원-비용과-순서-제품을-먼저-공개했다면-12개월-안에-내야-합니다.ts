import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const PATENT_ACT_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%ED%97%88%EB%B2%95";
const PATENT_DECREE_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%ED%97%88%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const FEE_RULE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%8A%B9%ED%97%88%EB%A3%8C%EB%93%B1%EC%9D%98%EC%A7%95%EC%88%98%EA%B7%9C%EC%B9%99";
const FEE_RULE_TABLE5_URL = "https://www.law.go.kr/LSW/lsBylInfoPLinkR.do?bylSeq=17993025&lsiSeq=283819";
const PATENT_PORTAL_URL = "https://www.patent.go.kr/smart/portal/Main.do";

export const post129 = {
  page: 1,
  index: 1,
  slug: "patent-application-guide",
  sourceUrl: "https://docshunt.ai/blog_detail/patent-application-guide",
  title: "특허출원 비용과 순서, 제품을 먼저 공개했다면 12개월 안에 내야 합니다",
  titleLines: ["특허출원 비용과 순서", "제품을 먼저 공개했다면", "12개월 안에 내야 합니다"],
  titleLineBreaks: "always",
  description:
    "특허출원은 제품을 시연·판매·게시한 날부터 12개월 안에 해야 공개한 발명도 특허를 받을 길이 남습니다. 출원 뒤 3년 안 심사청구, 청구항 10개 기준 관청 비용과 중소기업·개인 감경까지 법령 기준으로 정리했습니다.",
  seo: {
    mainKeyword: "특허출원",
    supportKeywords: ["특허출원비용", "특허등록비용", "특허출원방법", "공지예외주장"],
    searchIntent:
      "제품이나 기술을 가진 예비·초기 창업자가 특허출원을 언제, 어떤 순서로, 얼마를 들여 해야 하는지, 이미 공개한 발명도 출원할 수 있는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.04",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.04",
    note: "특허요건(제29조), 공지 예외(제30조), 특허출원일(제42조의2), 국내우선권(제55조), 심사청구(제59조), 우선심사(제61조), 출원공개(제64조), 특허료(제79조), 설정등록(제87조), 존속기간(제88조)은 특허법(2025년 11월 11일 시행본)에서, 우선심사 대상(제9조)은 특허법 시행령에서, 출원료·심사청구료·우선심사신청료·우선권주장 신청료·공지 예외 보완료(제2조)와 감면 절차(제7조), 감경률(별표 5)은 특허료 등의 징수규칙(2026년 2월 27일 개정본)에서 2026년 12월 4일 확인했습니다. 청구항 10개 계산과 창업자 사례는 설명을 위한 가정이며, 실제 납부액은 특허로에서 산정되는 금액을 따르세요. 특허료(설정등록료) 금액표와 우선심사의 세부 요건은 이 글에서 다루지 않았습니다.",
    sources: [
      { label: "국가법령정보센터, 특허법", url: PATENT_ACT_URL },
      { label: "국가법령정보센터, 특허법 시행령", url: PATENT_DECREE_URL },
      { label: "국가법령정보센터, 특허료 등의 징수규칙", url: FEE_RULE_URL },
      { label: "국가법령정보센터, 특허료 등의 징수규칙 별표 5", url: FEE_RULE_TABLE5_URL },
      { label: "지식재산처 특허로", url: PATENT_PORTAL_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00129-patent-application-guide-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00129-patent-application-guide-hero.jpg",
  paragraphs: [
    "크라우드펀딩 상세페이지나 데모데이, 블로그로 제품을 먼저 보여 줬다면 그날부터 12개월 안에 특허출원을 해야 합니다. 출원서에 공지 예외 주장을 적고 30일 안에 증명 서류를 내야 합니다.",
    "출원만으로는 심사가 시작되지 않습니다. 출원일부터 3년 안에 심사청구를 해야 하며, 등록료를 내고 설정등록을 마쳐야 특허권이 생깁니다. 존속기간은 출원일 후 20년까지입니다.",
    "청구범위가 덜 정리됐어도 발명의 설명만 적어 출원일을 먼저 잡을 수 있습니다. 다만 1년 2개월 안에 청구범위를 보정하지 않으면 취하됩니다.",
    "관청 비용은 전자출원·청구항 10개 기준 72만2천 원입니다. 중소기업과 일반 개인은 70% 감경(21만6천6백 원), 19~29세·65세 이상 개인은 85% 감경(10만8천3백 원)을 받습니다.",
    "벤처기업이나 발명을 실시·준비 중인 출원은 우선심사(신청료 20만 원)를 신청할 수 있고, 감경을 놓쳤다면 납부일부터 5년 안에 사후 감면을 청구할 수 있습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>크라우드펀딩 상세페이지, 데모데이 발표, 블로그로 제품을 먼저 보여 줬다면 <strong>그날부터 12개월 안에 특허출원</strong>을 해야 합니다.</p>
  <p><a href="${PATENT_ACT_URL}" target="_blank" rel="noopener noreferrer">특허법</a> 제29조는 이미 공개된 발명에 특허를 주지 않지만, 제30조는 발명자 측이 공개한 날부터 12개월 안에 출원하면 예외로 인정합니다.</p>
  <p>12개월을 넘기면 내 소개글이 내 출원을 막는 선행기술이 될 수 있습니다.</p>
  <p>2025년 10월 1일 개정으로 &lsquo;특허청장&rsquo;은 &lsquo;지식재산처장&rsquo;으로 바뀌었고, 출원과 납부는 <a href="${PATENT_PORTAL_URL}" target="_blank" rel="noopener noreferrer">특허로</a>에서 진행합니다.</p>

  <h2>출원부터 등록까지, 꼭 지킬 날짜들</h2>
  <p>출원은 심사를 기다리는 단계일 뿐이고, 특허권은 등록료를 내고 설정등록을 해야 생깁니다(제79·87조).</p>
  <ul>
    <li>공개한 발명 출원: 공개일부터 12개월, 증명 서류는 출원일부터 30일(제30조)</li>
    <li>청구범위 없이 낸 출원 보정: 출원일(우선권 시 선출원일)부터 1년 2개월, 놓치면 취하(제42조의2)</li>
    <li>개량 발명 국내우선권: 먼저 낸 출원일부터 1년(제55조)</li>
    <li>출원공개: 출원일(우선권 시 선출원일)부터 1년 6개월 뒤(제64조)</li>
    <li>심사청구: 출원일부터 3년 안, 미청구 시 취하(제59조)</li>
  </ul>
  <p>출원만으로는 심사가 시작되지 않으니 3년 안에 심사청구를 해야 합니다. 특허권은 설정등록일부터 <strong>출원일 후 20년까지</strong> 이어집니다(제88조).</p>
  <p>사업계획서나 투자 자료에는 &lsquo;출원&rsquo;과 &lsquo;등록&rsquo;을 구분해 출원번호와 출원일을 함께 적으세요.</p>

  <h2>이미 공개했다면, 출원서 한 줄과 30일</h2>
  <p>제30조의 12개월 예외는 발명자 측 공개(제1호)와 의사에 반한 공개(제2호)에 적용됩니다. 다만 국내외 출원공개나 등록공고는 제외됩니다.</p>
  <ol>
    <li>출원서에 <strong>공지 예외를 주장</strong>한다는 취지를 적습니다.</li>
    <li>출원일부터 <strong>30일 안에 증명 서류</strong>(상세페이지 캡처, 발표 자료 등)를 냅니다.</li>
  </ol>
  <p>빠뜨렸다면 보완수수료(전자 1만8천 원, <a href="${FEE_RULE_URL}" target="_blank" rel="noopener noreferrer">징수규칙</a> 제2조)를 내고 보정 가능 기간이나 특허결정 등본 수령일부터 3개월(설정등록 전) 안에 보완할 수 있습니다(제30조제3항).</p>
  <p>단, 12개월 출원 기한 자체는 늘어나지 않습니다.</p>
  <p>예를 들어 2026년 3월 10일에 크라우드펀딩으로 제품 구조를 공개했다면 늦어도 2027년 3월 10일까지 출원해야 합니다(제14조). 해외 진출 시 나라별 기준이 다르므로 공개 전 변리사와 확인하세요.</p>

  <h2>청구범위가 없어도 출원일은 먼저 잡습니다</h2>
  <p>명세서에 청구범위를 비워 두더라도 <strong>발명의 설명을 적어</strong> 제출하면 출원일이 확보됩니다(제42조의2제1항).</p>
  <p>대신 청구범위가 없으면 심사청구를 할 수 없고(제59조제2항제1호), 출원일부터 1년 2개월 안에 보정하지 않으면 취하됩니다(제42조의2제2·3항).</p>
  <p>국내우선권을 주장했다면 선출원일부터 1년 2개월을 셉니다. 2026년 1월 5일 선출원 뒤 12월 4일 우선권 출원을 했다면 보정 기한은 2027년 3월 5일입니다(제14조).</p>
  <p>그 사이 타인이 심사청구를 하면 통지일부터 3개월로 당겨질 수 있습니다. 출원 후 1년 안 개량 발명은 국내우선권으로 다시 낼 수 있으며(제55조), 신청료는 전자 1만8천 원입니다.</p>

  <h2>관청 비용, 청구항 10개 기준 얼마인가</h2>
  <p><a href="${FEE_RULE_URL}" target="_blank" rel="noopener noreferrer">특허료 등의 징수규칙</a> 제2조 기준 출원료는 전자 4만6천 원(자체 SW 5만6천 원·임시명세서 제외, 서면 6만6천 원+20면 초과 면당 1천 원)입니다.</p>
  <p>심사청구료는 16만6천 원에 청구항 1개당 5만1천 원이 붙습니다. 전자 출원·청구항 10개에 <a href="${FEE_RULE_TABLE5_URL}" target="_blank" rel="noopener noreferrer">별표 5</a> 감경을 적용하면 이렇습니다.</p>
  <table>
    <thead>
      <tr><th>항목</th><th>감경 전</th><th>70% 감경</th><th>85% 감경</th></tr>
    </thead>
    <tbody>
      <tr><td>출원료</td><td>46,000원</td><td>13,800원</td><td>6,900원</td></tr>
      <tr><td>심사청구료</td><td>676,000원</td><td>202,800원</td><td>101,400원</td></tr>
      <tr><td>합계</td><td>722,000원</td><td>216,600원</td><td>108,300원</td></tr>
    </tbody>
  </table>
  <p>청구항 수가 비용을 가장 크게 움직입니다. 등록 시 3년분 특허료(제79조)와 변리사 수임료는 별도이니 견적에 관청 비용이 포함됐는지 확인하세요.</p>

  <h2>감경 비율은 출원인에 따라 갈립니다</h2>
  <p>출원료·심사청구료·처음 3년분 특허료 감경률은 세 구간이며, 4년분부터는 모두 50% 감경됩니다.</p>
  <ul>
    <li>19~29세, 65세 이상 개인: 85% 감경(출원료 권리 유형별 연 20건까지)</li>
    <li>그 밖의 개인: 70% 감경(출원료 권리 유형별 연 20건까지)</li>
    <li>중소기업(중소기업기본법 제2조제1항): 70% 감경</li>
  </ul>
  <p>개인 감경은 <strong>발명자와 출원인이 같을 때만</strong> 됩니다(별표 5 비고 2). 회사 출원은 중소기업 증명 서류를 내되, 기제출·행정정보 공동이용 시 생략됩니다(제7조제6·7항, 별표 5 비고 8).</p>
  <p>증명 서류가 없다면 <a href="/blog_detail/sme-confirmation-certificate">중소기업확인서 발급 글</a>을 먼저 보세요.</p>
  <p>법인 핵심 기술을 대표 개인 명의로 내면 투자·지원사업에서 회사 자산으로 설명하기 어려울 수 있습니다. 감경을 놓쳐도 납부일부터 5년 안에 사후 감면을 청구할 수 있습니다(제7조제8항).</p>

  <h2>심사를 앞당기고 싶다면, 우선심사</h2>
  <p><a href="${PATENT_DECREE_URL}" target="_blank" rel="noopener noreferrer">특허법 시행령</a> 제9조에 해당하면 우선심사를 신청할 수 있습니다. 신청료는 20만 원이며 대상이 아니라고 결정되거나 결정 전에 신청을 취하하면 신청료는 4만 원입니다.</p>
  <ul>
    <li>벤처기업(제5호) 또는 기술혁신형 중소기업(제5호의2) 출원</li>
    <li>AI·IoT 등 4차 산업혁명 관련 기술 활용 출원(제2호의2)</li>
    <li>국가연구개발사업 결과물 출원(제6호)</li>
    <li>발명을 실시 중이거나 실시를 준비 중인 출원(제8호)</li>
  </ul>
  <p>벤처 기준은 <a href="/blog_detail/venture-company-certification-requirements">벤처기업 인증 요건 글</a>에서, 제품 이름 보호는 <a href="/blog_detail/trademark-registration">상표등록 글</a>에서 이어서 확인하세요.</p>
  <p>2026년 예비창업패키지는 특허를 가점이 아닌 평가 참고 증빙으로 받았습니다. 가점 항목은 <a href="/blog_detail/pre-startup-package-bonus-evidence-submission">예비창업패키지 가점 글</a>을 참고하세요.</p>

  <div class="dh-note">
    <p><strong>실제 납부액은 특허로 산정 금액을 따르세요</strong></p>
    <p>2026년 12월 4일 기준 특허법·시행령과 징수규칙을 바탕으로 적었습니다. 실제 수수료와 감면 여부는 특허로 접수 화면에서 확인하세요.</p>
  </div>

  <div class="dh-cta">
    <p>지원사업 사업계획서에 기술의 차별성과 지식재산 확보 계획을 적을 때는 출원번호, 출원일, 심사청구 여부처럼 확인할 수 있는 사실부터 써야 문장이 흔들리지 않습니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들고, 기술·지식재산 칸을 지금 상태에 맞게 고칠 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=patent-application-guide&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${PATENT_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 특허법 제29·30·42조의2·55·59·61·64·79·87·88조 (2025.11.11 시행본, 2026.12.4 확인)</a></li>
      <li><a href="${PATENT_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 특허법 시행령 제9조 우선심사의 대상 (2026.12.4 확인)</a></li>
      <li><a href="${FEE_RULE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 특허료 등의 징수규칙 제2·7조 (2026.2.27 개정본, 2026.12.4 확인)</a></li>
      <li><a href="${FEE_RULE_TABLE5_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 특허료 등의 징수규칙 별표 5 특허료, 등록료 및 수수료의 감경 (2026.12.4 확인)</a></li>
      <li><a href="${PATENT_PORTAL_URL}" target="_blank" rel="noopener noreferrer">지식재산처 특허로, 전자출원·수수료 납부 (2026.12.4 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
