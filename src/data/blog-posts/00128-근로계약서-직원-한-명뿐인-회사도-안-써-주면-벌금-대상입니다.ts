import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const LSA_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B7%BC%EB%A1%9C%EA%B8%B0%EC%A4%80%EB%B2%95";
const LSA_DECREE_URL = "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B7%BC%EB%A1%9C%EA%B8%B0%EC%A4%80%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const LSA_DECREE_TABLE_URL =
  "https://www.law.go.kr/LSW/lsBylInfoPLinkR.do?lsiSeq=270551&bylNo=0001&bylBrNo=00&bylCls=BE&bylEfYd=20251023&bylEfYdYn=Y";
const FIXED_TERM_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B8%B0%EA%B0%84%EC%A0%9C%EB%B0%8F%EB%8B%A8%EC%8B%9C%EA%B0%84%EA%B7%BC%EB%A1%9C%EC%9E%90%EB%B3%B4%ED%98%B8%EB%93%B1%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0";
const FIXED_TERM_DECREE_TABLE_URL =
  "https://www.law.go.kr/LSW/lsBylInfoPLinkR.do?lsiSeq=230833&bylNo=0001&bylBrNo=00&bylCls=BE&bylEfYd=20210408&bylEfYdYn=Y";
const MINIMUM_WAGE_NOTICE_URL = "https://www.minimumwage.go.kr/customer/notice/view.do?bultnId=4774";
const MINIMUM_WAGE_2027_URL = "https://www.minimumwage.go.kr/customer/news/view.do?bultnId=4738";
const MINIMUM_WAGE_HOME_URL = "https://www.minimumwage.go.kr/";

export const post128 = {
  page: 1,
  index: 1,
  slug: "employment-contract-checklist",
  sourceUrl: "https://docshunt.ai/blog_detail/employment-contract-checklist",
  title: "근로계약서, 직원 한 명뿐인 회사도 안 써 주면 벌금 대상입니다",
  titleLines: ["근로계약서", "직원 한 명뿐인 회사도", "안 써 주면 벌금 대상입니다"],
  titleLineBreaks: "always",
  description:
    "근로계약서는 직원이 한 명뿐인 회사도 계약할 때 임금·근로시간·휴일을 적어 서면으로 줘야 하고, 어기면 500만 원 이하 벌금 대상입니다. 아르바이트와 5인 미만 사업장 기준, 써도 무효인 문장, 3년 보존 의무까지 확인하세요.",
  seo: {
    mainKeyword: "근로계약서",
    supportKeywords: ["표준근로계약서", "근로계약서 미작성", "근로계약서 작성", "단시간근로자 근로계약서"],
    searchIntent:
      "첫 직원이나 아르바이트를 뽑는 예비·초기 창업자가 근로계약서에 무엇을 적고 언제 어떻게 줘야 하는지, 안 쓰면 어떤 책임이 생기는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.03",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.03",
    note: "근로기준법의 적용 범위(제11조), 근로조건 명시와 서면 교부(제17조), 단시간근로자의 휴일·연차 적용 제외(제18조제3항), 위약 예정 금지(제20조), 서류 보존(제42조), 임금대장·임금명세서(제48조), 휴게(제54조), 휴일(제55조), 연소자 증명서와 근로계약(제66·67조), 벌칙과 과태료(제114·116조)는 근로기준법(2026년 10월 8일 시행본)에서, 상시 근로자 수 산정(제7조의2), 명시할 근로조건(제8조), 보존 대상 서류(제22조)와 4명 이하 사업장 적용 규정(별표 1)은 근로기준법 시행령(2025년 10월 23일 시행본)에서, 기간제·단시간근로자 서면 명시(제17조)와 과태료(제24조), 4명 이하 사업장 적용 규정(시행령 별표 1)은 기간제 및 단시간근로자 보호 등에 관한 법률과 그 시행령에서, 2026년 최저임금과 2027년 최저임금안·고시 공지는 최저임금위원회 누리집에서 2026년 12월 3일 확인했습니다. 쇼핑몰 아르바이트 예시는 설명을 위한 가정입니다. 내 사업장의 적용 여부는 관할 지방고용노동관서(고객상담센터 1350)에 확인하세요.",
    sources: [
      { label: "국가법령정보센터, 근로기준법", url: LSA_URL },
      { label: "국가법령정보센터, 근로기준법 시행령", url: LSA_DECREE_URL },
      { label: "국가법령정보센터, 근로기준법 시행령 별표 1", url: LSA_DECREE_TABLE_URL },
      { label: "국가법령정보센터, 기간제 및 단시간근로자 보호 등에 관한 법률", url: FIXED_TERM_ACT_URL },
      { label: "국가법령정보센터, 기간제법 시행령 별표 1", url: FIXED_TERM_DECREE_TABLE_URL },
      { label: "최저임금위원회, 최저임금 안내", url: MINIMUM_WAGE_HOME_URL },
      { label: "최저임금위원회, 2027년도 적용 최저임금안 보도참고자료", url: MINIMUM_WAGE_2027_URL },
      { label: "최저임금위원회, 2027년 적용 최저임금 고시", url: MINIMUM_WAGE_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00128-employment-contract-checklist-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00128-employment-contract-checklist-hero.jpg",
  paragraphs: [
    "직원이 한 명뿐이거나 주 2~3일 나오는 아르바이트라도 계약할 때 근로계약서를 써서 서면(전자문서 포함)으로 줘야 합니다. 상시 4명 이하 사업장에도 적용되며 어기면 500만 원 이하 벌금 대상입니다.",
    "5명 미만 사업장에서는 연차 유급휴가(제60조)만 빠지고 계약서, 3년 보존, 임금명세서, 휴게, 주 1회 유급휴일은 그대로 적용됩니다. 주 소정근로시간이 15시간 미만이면 주휴일과 연차가 적용되지 않습니다.",
    "기간제나 단시간근로자는 기간제법 제17조에 따라 계약기간, 근로일·근로시간, 휴게, 임금, 휴일·휴가, 장소·업무를 서면으로 명시해야 하며 위반 시 500만 원 이하 과태료 대상입니다.",
    "퇴사 시 위약금 조항은 금지되고, 법 기준에 못 미치는 조건은 무효가 됩니다. 계약서는 퇴사 후 3년간 보존하고 임금을 줄 때마다 임금명세서를 교부해야 합니다.",
    "2026년 최저임금은 시급 10,320원, 2027년 최저임금안은 10,700원입니다. 해를 넘겨 일하는 계약이라면 1월 전에 시급을 다시 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>직원이 한 명뿐이어도, 주 2~3일 나오는 아르바이트라도 근로계약서는 계약할 때 써서 건네야 합니다.</p>
  <p><a href="${LSA_URL}" target="_blank" rel="noopener noreferrer">근로기준법</a> 제17조는 임금, 소정근로시간, 휴일, 연차 유급휴가를 명시하고 <strong>서면으로 교부</strong>하도록 정합니다.</p>
  <p>상시 4명 이하 사업장에도 적용되며(<a href="${LSA_DECREE_TABLE_URL}" target="_blank" rel="noopener noreferrer">시행령 별표 1</a>), 어기면 <strong>500만 원 이하 벌금</strong> 대상입니다(제114조).</p>
  <p>첫 채용에서 가장 흔한 실수가 시급만 말로 정하고 계약서를 미루는 것입니다.</p>

  <h2>근로계약서에 꼭 들어가야 하는 항목</h2>
  <table>
    <thead>
      <tr><th>항목</th><th>근거</th><th>서면 교부</th></tr>
    </thead>
    <tbody>
      <tr><td>임금(구성항목·계산방법·지급방법)</td><td>법 제17조제1항제1호·제2항</td><td>예</td></tr>
      <tr><td>소정근로시간</td><td>법 제17조제1항제2호</td><td>예</td></tr>
      <tr><td>휴일(주 1회 이상 유급휴일, 제55조)</td><td>법 제17조제1항제3호</td><td>예</td></tr>
      <tr><td>연차 유급휴가(제60조)</td><td>법 제17조제1항제4호</td><td>예(5명 미만 예외)</td></tr>
      <tr><td>일하는 장소와 맡을 업무</td><td>시행령 제8조제1호</td><td>명시 의무</td></tr>
      <tr><td>취업규칙 기재사항(법 제93조제1~12호)</td><td>시행령 제8조제2호</td><td>명시 의무</td></tr>
      <tr><td>기숙사 규칙(해당 시)</td><td>시행령 제8조제3호</td><td>명시 의무</td></tr>
    </tbody>
  </table>
  <p>서면에는 전자문서도 포함됩니다. 전자계약이나 서명한 PDF를 메일·메신저로 보내도 인정됩니다.</p>
  <p>임금이나 근로시간이 바뀌면 계약서를 다시 써서 줘야 합니다(제17조제1항).</p>
  <p>표준근로계약서든 자체 양식이든 위 항목을 빠뜨리지 말고, 장소·업무도 다툼을 막기 위해 함께 적어 두세요.</p>

  <h2>5명 미만 회사에서 빠지는 건 연차 정도입니다</h2>
  <p>상시 4명 이하 사업장에는 시행령 별표 1의 조문만 적용됩니다(법 제11조). 그래도 계약서와 직결된 의무는 대부분 들어 있습니다.</p>
  <ul>
    <li><strong>적용:</strong> 계약서 교부(제17조), 3년 보존(제42조), 임금 지급(제43조)·임금대장·명세서(제48조), 휴게(제54조), 주 1회 유급휴일(제55조제1항), 위약 예정 금지(제20조)</li>
    <li><strong>미적용:</strong> 연차 유급휴가(제60조). 칸을 비우거나 별도 약정 휴가만 적습니다.</li>
  </ul>
  <p>상시 근로자 수는 직전 1개월 연인원을 가동일수로 나눠 계산합니다(시행령 제7조의2제1항).</p>
  <p>평균이 5명 미만이어도 5명 미만인 날이 절반 미만이면 5명 이상 사업장입니다(같은 조 제2항). 가동일 20일 중 11일이 5명이면 평균 4.55명이어도 5명 이상으로 봅니다.</p>
  <p>알바·계약직도 포함되며, 비친족 근로자가 한 명이라도 있으면 동거 친족도 숫자에 들어갑니다.</p>
  <p>4주 평균 1주 소정근로시간이 15시간 미만이면 주휴일(제55조)과 연차(제60조)는 적용되지 않습니다(제18조제3항).</p>

  <h2>아르바이트·계약직이면 기간제법 항목이 붙습니다</h2>
  <p>기간제·단시간근로자 계약은 <a href="${FIXED_TERM_ACT_URL}" target="_blank" rel="noopener noreferrer">기간제법</a> 제17조에 따라 여섯 가지를 <strong>모두 서면으로</strong> 적어야 합니다. 어기면 500만 원 이하 과태료 대상입니다(제24조제2항제2호).</p>
  <ol>
    <li>근로계약기간</li>
    <li>근로시간·휴게</li>
    <li>임금의 구성항목·계산방법·지불방법</li>
    <li>휴일·휴가</li>
    <li>일하는 장소와 맡을 업무</li>
    <li>근로일과 근로일별 근로시간(단시간근로자만)</li>
  </ol>
  <p>4명 이하 사업장에는 <a href="${FIXED_TERM_DECREE_TABLE_URL}" target="_blank" rel="noopener noreferrer">기간제법 시행령 별표 1</a>의 1호, 2호 휴게, 3호, 4호 휴일, 5호와 과태료가 적용됩니다. 규모와 무관하게 여섯 항목을 다 적는 편이 안전합니다.</p>
  <p>예를 들어 1인 쇼핑몰이 포장 아르바이트를 3개월(2027년 1월 4일~3월 31일) 채용한다고 해 보겠습니다.</p>
  <p>월·수·금 10:00~15:00에 휴게 30분(12:00~12:30)을 두면 하루 4시간 30분, 주 13시간 30분입니다. 시급 11,000원(익월 10일 계좌 지급)과 장소·업무, 주 15시간 미만이라 주휴일·연차 없음(제18조제3항)을 적습니다.</p>
  <p>4시간에 30분, 8시간에 1시간 이상 휴게를 줘야 합니다(제54조). 2월부터 주 5일(22시간 30분)로 늘리면 주휴일이 생기므로 계약서를 다시 써서 줘야 합니다.</p>

  <h2>계약서에 적어도 효력이 없는 문장</h2>
  <p>서로 서명했더라도 법에 어긋난 조항은 효력이 없습니다.</p>

  <h3>&lsquo;3개월 내 퇴사 시 교육비 50만 원 배상&rsquo;</h3>
  <p>위약금이나 손해배상액을 미리 정하는 계약은 금지됩니다(제20조). 어기면 500만 원 이하 벌금 대상입니다(제114조).</p>

  <h3>주 15시간 이상 근로자에게 &lsquo;주휴일 없음&rsquo;</h3>
  <p>법 기준에 못 미치는 조건은 그 부분만 무효가 되고 법 기준이 적용됩니다(제15조). 반대로 계약서와 실제가 다르면 근로자는 손해배상 청구와 즉시 해제를 할 수 있습니다(제19조).</p>
  <p><a href="${MINIMUM_WAGE_HOME_URL}" target="_blank" rel="noopener noreferrer">2026년 최저임금</a>은 시급 10,320원, <a href="${MINIMUM_WAGE_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 최저임금안</a>은 10,700원입니다(2026년 8월 5일 <a href="${MINIMUM_WAGE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">고용노동부 고시 제2026-60호</a>).</p>
  <p>해를 넘겨 일하는 계약이라면 1월 전에 고시 금액을 확인하고 임금을 고쳐 다시 교부하세요.</p>

  <h2>건넨 뒤 3년 동안 챙길 세 가지</h2>
  <p>근로자 서명 사본이나 전자계약 교부 기록을 남겨 두면 교부 다툼을 막을 수 있습니다.</p>
  <p>임금을 줄 때마다 임금대장을 적고(제48조제1항), 구성항목·계산방법·공제 내역을 담은 임금명세서를 서면이나 전자문서로 줘야 합니다(제48조제2항).</p>
  <p>근로자 명부, 계약서(퇴사일부터), 임금대장(마지막 기재일부터), 임금·고용·퇴직·휴가 서류는 3년간 보존해야 합니다(제42조, <a href="${LSA_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령</a> 제22조).</p>
  <p>명세서 미교부와 보존 위반은 각 500만 원 이하 과태료 대상입니다(제116조제2항제2호). 4대보험 지원 조건은 <a href="/blog_detail/durunuri-eligibility">두루누리 지원대상 글</a>에서 이어서 보세요.</p>

  <h2>자주 걸리는 세 가지 상황</h2>

  <h3>이미 구두로 정하고 일을 시작했다면</h3>
  <p>지금이라도 필수 항목을 담아 서면으로 교부하세요. 지난 기간의 처리는 지방고용노동관서(1350)에 확인해야 합니다.</p>

  <h3>18세 미만 아르바이트라면</h3>
  <p>서면 명시가 별도 의무이며(제67조제3항), 가족관계기록사항 증명서와 친권자·후견인 동의서를 비치해야 합니다(제66조).</p>
  <p>15세 이상 18세 미만은 하루 7시간, 주 35시간을 넘길 수 없습니다(제69조, 합의 시 하루 1시간·주 5시간 연장).</p>

  <h3>4시간만 일할 때도 휴게 30분을 줘야 하나</h3>
  <p>원칙은 그렇지만 2026년 12월 10일 시행 개정 제54조에 따라 근로자가 명시 요청하면 예외가 인정됩니다. 요청 기록을 꼭 남겨 두세요.</p>

  <div class="dh-note">
    <p><strong>사업장별 적용 여부는 노동관서에 확인하세요</strong></p>
    <p>2026년 12월 3일 기준 근로기준법·기간제법과 최저임금위원회 고시를 바탕으로 적었습니다. 내 사업장 적용 여부는 관할 지방고용노동관서(1350)에 확인하세요.</p>
  </div>

  <div class="dh-cta">
    <p>지원사업 사업계획서의 채용 계획에 적는 직무, 근로시간, 월 인건비는 협약 뒤 실제 근로계약서와 같은 숫자여야 집행 때 다시 맞출 일이 줄어듭니다. 독스헌트에 공고와 사업 내용을 넣으면 공고 양식에 맞춘 사업계획서 초안을 먼저 만들어 보고, 인력 계획 칸을 계약 조건에 맞춰 고칠 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=employment-contract-checklist&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${LSA_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 근로기준법 제11·15·17~20·42·43·48·54·55·66·67·69·114·116조 (2026.10.8 시행본, 2026.12.3 확인)</a></li>
      <li><a href="${LSA_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 근로기준법 시행령 제7·7조의2·8·22조 (2025.10.23 시행본, 2026.12.3 확인)</a></li>
      <li><a href="${LSA_DECREE_TABLE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 근로기준법 시행령 별표 1 상시 4명 이하 사업장 적용 규정 (2026.12.3 확인)</a></li>
      <li><a href="${FIXED_TERM_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 기간제 및 단시간근로자 보호 등에 관한 법률 제2·3·17·24조 (2026.12.3 확인)</a></li>
      <li><a href="${FIXED_TERM_DECREE_TABLE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 기간제법 시행령 별표 1 상시 4명 이하 사업장 적용 규정 (2026.12.3 확인)</a></li>
      <li><a href="${MINIMUM_WAGE_HOME_URL}" target="_blank" rel="noopener noreferrer">최저임금위원회, 최저임금 안내 (2026.12.3 확인)</a></li>
      <li><a href="${MINIMUM_WAGE_2027_URL}" target="_blank" rel="noopener noreferrer">최저임금위원회, 2027년도 적용 최저임금안 시간급 10,700원 보도참고자료 (2026.7.15)</a></li>
      <li><a href="${MINIMUM_WAGE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">최저임금위원회, 2027년 적용 최저임금 고시(고용노동부 고시 제2026-60호) (2026.8.5)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
