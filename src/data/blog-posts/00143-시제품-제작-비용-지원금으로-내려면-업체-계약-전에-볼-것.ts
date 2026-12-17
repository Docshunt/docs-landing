import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const GUIDELINE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const PRE_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";
const MAKEALL_URL = "https://www.makeall.com/home/kor/maker/find/index.do?menuPos=1";
const CHEONGJU_NOTICE_URL = "https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000127456";
const YEUNGNAM_NOTICE_URL = "https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000126882";
const YONGSAN_NOTICE_URL = "https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000125850";

export const post143 = {
  page: 1,
  index: 1,
  slug: "prototype-cost-startup-grant",
  sourceUrl: "https://docshunt.ai/blog_detail/prototype-cost-startup-grant",
  title: "시제품 제작 비용, 지원금으로 내려면 업체 계약 전에 볼 것",
  titleLines: ["시제품 제작 비용,", "지원금으로 내려면", "업체 계약 전에 볼 것"],
  titleLineBreaks: "always",
  description:
    "시제품 제작 비용은 창업지원사업 사업비로 낼 수 있지만 양산용 금형, 재하청 업체, 절반 넘는 선금은 막힙니다. 선정 전에 쓸 메이커 스페이스와 지역 지원사업, 외주 계약 전 확인할 조건, 2,000만 원 배분 예시를 정리했습니다.",
  seo: {
    mainKeyword: "시제품 제작",
    supportKeywords: ["시제품 제작 비용", "시제품 제작 지원사업", "시제품 제작 업체", "메이커스페이스"],
    searchIntent:
      "시제품을 어디서 만들고 제작비를 정부지원사업 사업비로 낼 수 있는지, 외주 업체와 계약하기 전에 무엇을 확인해야 하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.17",
  modifiedDate: "2026.12.17",
  verification: {
    date: "2026.12.17",
    note: "사업비 규칙은 2026년 초기창업패키지(일반형) 공고에 첨부된 중소기업창업 지원사업 통합관리지침 제14차 개정본, 비목과 양식은 2026년 예비창업패키지 수정 공고(제2026-207호) 첨부 파일, 시설과 지역 공고는 메이크올과 기업마당에서 2026년 12월 17일 확인했습니다. 급수 화분 예시의 금액과 일정은 모두 가상 숫자입니다. 2027년 공고와 지침은 반영하지 않았습니다.",
    sources: [
      {
        label: "K-Startup, 2026년 초기창업패키지(일반형) 모집공고 (별첨7) 중소기업창업 지원사업 통합관리지침 제14차",
        url: GUIDELINE_URL,
      },
      {
        label:
          "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식·[별첨 4] 질의응답",
        url: PRE_STARTUP_NOTICE_URL,
      },
      { label: "메이크올(중소벤처기업부·창업진흥원), 메이커 스페이스 찾기", url: MAKEALL_URL },
      { label: "기업마당, 청주시 2026년 시제품 고도화 바우처 지원 프로그램 공고", url: CHEONGJU_NOTICE_URL },
      { label: "기업마당, 2026년 YUnicorn 시제품 제작 및 사업화 지원 공고", url: YEUNGNAM_NOTICE_URL },
      { label: "기업마당, 2026년 서울용산시제품제작소 금형지원 공고", url: YONGSAN_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00143-prototype-cost-startup-grant-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00143-prototype-cost-startup-grant-hero.jpg",
  paragraphs: [
    "시제품 제작 비용은 예비창업패키지 같은 창업지원사업의 사업비로 낼 수 있습니다. 재료를 사면 재료비, 업체에 맡기면 외주용역비입니다. 다만 양산용 금형, 다른 곳에 재하청을 주는 업체, 용역비의 절반을 넘는 선금에는 쓸 수 없습니다.",
    "선정되기 전이라면 메이크올에서 가까운 메이커 스페이스를 찾아 첫 모형을 만들거나, 지역과 대학이 여는 시제품 제작 지원사업을 확인하는 길이 있습니다.",
    "외주 계약 전에는 업체의 유사 제품 제작 경험, 사업자등록증의 업종, 재하청 여부, 2,000만 원 초과 여부, 선금 비율, 납품 날짜를 확인합니다.",
    "사업계획서에는 시제품의 형태와 수량, 만드는 순서, 비목별 산출 근거를 서로 맞춰 적습니다. 2026년 예비창업패키지 1단계 사업비는 협약 시작일부터 4개월 안에 써야 했습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>시제품 제작 비용은 예비창업패키지나 초기창업패키지 같은 창업지원사업의 사업비로 낼 수 있습니다. 직접 만들 재료를 사면 재료비, 업체에 맡기면 외주용역비입니다. 다만 <strong>양산용 금형, 일부 작업을 다른 곳에 재하청하는 업체, 용역비의 절반을 넘는 선금</strong>에는 쓸 수 없습니다.</p>
  <p>이 조건은 업체와 계약한 뒤에 알면 고치기 어렵습니다. 계약서 문구와 돈 나가는 날짜가 이미 정해졌기 때문입니다. 아직 선정 전이라면 사업비 말고 다른 방법으로 첫 모형을 만들 수 있으니, 그 길부터 보겠습니다.</p>

  <h2>선정 전이라면 메이커 스페이스에서 첫 모형부터</h2>
  <p>메이커 스페이스는 3D프린터나 절삭 장비를 갖추고 일반인에게 여는 작업 공간입니다. 중소벤처기업부와 창업진흥원이 운영하는 <a href="${MAKEALL_URL}" target="_blank" rel="noopener noreferrer">메이크올의 스페이스 찾기</a>에는 2026년 12월 17일 기준으로 전국 127곳이 올라와 있습니다. 지역과 장비로 걸러 볼 수 있고, 시설마다 기본이용료가 무료인지 부분유료인지 적혀 있습니다. 장비만 빌려주는 곳이 있는가 하면 '시제품 제작지원'이나 '기술멘토링'까지 하는 곳도 있습니다.</p>
  <p>가기 전에 세 가지를 전화로 물어보면 헛걸음을 줄일 수 있습니다.</p>
  <ul>
    <li>도면 파일이 없어도 되는지. 없다면 모델링 교육이나 대행이 있는지</li>
    <li>장비를 쓰기 전에 안전 교육을 들어야 하는지, 다음 교육은 언제인지</li>
    <li>재료비를 따로 내는지, 내가 사 간 재료를 써도 되는지</li>
  </ul>
  <p>이 단계의 목표는 팔 물건이 아닙니다. 크기가 맞는지, 손에 쥐었을 때 불편하지 않은지, 고객이 무엇에 쓰는 물건인지 알아보는지 확인할 정도면 됩니다. 이때 찍은 사진과 고객 반응은 나중에 사업계획서의 실현 가능성 항목에 근거로 들어갑니다.</p>

  <h2>시제품 제작 지원사업은 지역과 소속부터 따집니다</h2>
  <p>창업패키지 말고 시제품만 따로 돕는 공고도 있습니다. 지자체, 대학, 테크노파크가 각자 열기 때문에 자격이 제각각입니다. 아래는 2026년 하반기에 기업마당에 올라온 공고 세 건이며 <strong>모두 접수가 끝났습니다.</strong></p>
  <table>
    <thead>
      <tr>
        <th>공고와 접수 기간</th>
        <th>누가, 무엇을 받았나</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="${CHEONGJU_NOTICE_URL}" target="_blank" rel="noopener noreferrer">청주시 시제품 고도화 바우처</a><br />2026.10.22~11.3</td>
        <td>청주에 본점·지점·연구소 중 하나를 둔 업력 7년 미만 창업기업(학생·교원 창업기업의 신청을 권함). 전문 제조업체를 연결해 기업당 최대 500만 원 상당(부가세 포함) 제작</td>
      </tr>
      <tr>
        <td><a href="${YEUNGNAM_NOTICE_URL}" target="_blank" rel="noopener noreferrer">영남대 YUnicorn 시제품 제작 및 사업화 지원</a><br />2026.9.14~10.18</td>
        <td>영남대 재학생·교원과 경북지역 대학(원) 재학생 등. 재료비, 외주용역비, 디자인, 시험·인증비, 금형 제작</td>
      </tr>
      <tr>
        <td><a href="${YONGSAN_NOTICE_URL}" target="_blank" rel="noopener noreferrer">서울용산시제품제작소 금형지원</a><br />2026.8.26~9.10</td>
        <td>전자기기 기반 제품을 개발·제조하는 창업기업과 중소기업. 최대 6개 제품, 제품당 최대 1,650만 원 상당의 금형 설계·제작</td>
      </tr>
    </tbody>
  </table>
  <p>접수 기간이 2주에서 한 달 남짓이라 공고를 본 뒤 도면을 준비하면 빠듯합니다. 기업마당에서 공고명에 '시제품'을 넣고 마감된 공고까지 포함해 검색해 보세요. 내 지역에서 작년 몇 월에, 어떤 자격으로 열렸는지 알면 다음 공고를 기다릴 시기를 가늠할 수 있습니다.</p>

  <h2>창업패키지 사업비로 만들 때 돈이 들어가는 비목</h2>
  <p>창업패키지에 선정돼 협약하면 시제품에 드는 돈을 비목으로 나눠 씁니다. 아래는 <a href="${GUIDELINE_URL}" target="_blank" rel="noopener noreferrer">중소기업창업 지원사업 통합관리지침(제14차, 2025년 12월 개정)</a>의 정의를 시제품 제작에 맞춰 추린 것입니다.</p>
  <table>
    <thead>
      <tr>
        <th>비목</th>
        <th>시제품에 쓰는 예와 제한</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>재료비</strong></td>
        <td>부품, 원단, 원료처럼 시제품을 만드는 재료. 귀금속과 보석은 사전승인을 받은 예외만 가능</td>
      </tr>
      <tr>
        <td><strong>외주용역비</strong></td>
        <td>설계, 가공, 조립처럼 직접 하기 어려운 일부 공정을 사업자등록된 업체에 맡기는 돈</td>
      </tr>
      <tr>
        <td><strong>기계장치</strong></td>
        <td>시제품 제작에 여러 번 쓸 장비와 공구. 사무용 가구와 집기는 불가</td>
      </tr>
      <tr>
        <td><strong>지급수수료</strong></td>
        <td>시험·인증비, 장비 임차비. 시험성적서와 인증서는 협약기간 안에 발급돼야 함</td>
      </tr>
    </tbody>
  </table>
  <p>장비는 사는 것과 빌리는 것을 비교해 보세요. 사업비로 산 장비는 마음대로 팔 수 없고 협약이 끝난 뒤에도 5년간 관리해야 합니다(개당 500만 원 이하는 예외). 한두 번 쓸 장비라면 빌리는 쪽이 손이 덜 갑니다.</p>
  <p>지출 순서도 정해져 있습니다. 주관기관이 먼저 검토한 뒤에 돈을 쓸 수 있습니다. 선정 발표가 났다고 바로 업체와 계약하지 말고, 협약과 사전검토가 끝났는지 주관기관에 확인한 다음 도장을 찍으세요.</p>

  <h2>외주 견적서를 받으면 이 여섯 줄을 봅니다</h2>
  <p>외주용역비 규칙은 지침 제38조에 모여 있습니다. 견적서와 계약서 초안을 옆에 놓고 한 줄씩 대조해 보세요.</p>
  <ol>
    <li><strong>금형이 있다면 시금형인가, 양산용인가.</strong> 시제품의 시금형은 만들 수 있지만 양산이 목적인 금형 제작비는 낼 수 없습니다. 견적서에 '금형 1식'이라고만 적혀 있으면 용도를 써 달라고 하세요.</li>
    <li><strong>비슷한 제품을 만들어 본 업체인가.</strong> 제작 경험이 없는 업체, 맡길 일과 사업자등록증의 업태·업종이 이어지지 않는 업체와는 계약할 수 없습니다. 견적과 함께 제작 사례와 사업자등록증을 받습니다.</li>
    <li><strong>직접 다 만드는가.</strong> 계약한 업체가 일부라도 재하청을 주면 사업비를 쓸 수 없습니다. 디자인 회사가 케이스 가공은 다른 공장에 맡기는 식이라면 디자인과 가공을 각각 계약해야 하는지 주관기관에 물어보세요.</li>
    <li><strong>부가세를 포함해 2,000만 원을 넘는가.</strong> 넘으면 주관기관의 사전 심의를 거쳐야 하고 견적서도 두 곳 이상에서 받아야 합니다. 심의에 걸리는 시간을 제작 일정에 더하세요.</li>
    <li><strong>선금이 절반 이하인가.</strong> 선금을 합쳐 전체 용역비의 50%를 넘을 수 없습니다. 선금이 500만 원 이상이면 선금보증보험증권도 제출해야 하니 업체가 발급해 줄 수 있는지 물어보세요.</li>
    <li><strong>납품일이 협약 종료일보다 앞서는가.</strong> 기간을 늘리더라도 협약 종료일을 넘길 수 없습니다. 내 사정으로 계약을 깨면 위약금은 사업비로 낼 수 없습니다.</li>
  </ol>
  <p>아는 업체에 맡길 때는 하나 더 있습니다. 배우자나 부모·자녀가 대표이거나 일하고 있는 기업, 대표가 지금 다니는 기업에는 사업비를 쓸 수 없습니다. 대표가 예전에 다닌 기업도 제한 대상이니 퇴직 날짜를 들고 주관기관에 먼저 확인하세요.</p>

  <h2>가상 예시: 2,000만 원으로 급수 화분을 두 번 만든다면</h2>
  <p>화분에 물을 자동으로 주는 기기를 준비하는 예비창업자를 가정했습니다. <a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지</a>는 1단계에서 2,000만 원 안팎을 주고 협약 시작일부터 4개월 안에 쓰게 했습니다. 그 조건에 맞춰 나눈 <strong>가상의 금액이며 시세가 아닙니다.</strong></p>
  <table>
    <thead>
      <tr>
        <th>시기와 비목</th>
        <th>산출 근거</th>
        <th>금액</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1개월<br />재료비</td><td>펌프·센서·회로 10세트 × 12만 원</td><td>120만 원</td></tr>
      <tr><td>1개월<br />외주용역비</td><td>외형 설계와 3D 출력 케이스 5개</td><td>380만 원</td></tr>
      <tr><td>2개월<br />무형자산 취득비</td><td>급수 방식 특허 출원 1건</td><td>200만 원</td></tr>
      <tr><td>3개월<br />재료비</td><td>2차 부품 30세트 × 5만 원</td><td>150만 원</td></tr>
      <tr><td>3~4개월<br />외주용역비</td><td>시금형 1벌과 시험 사출 30개</td><td>900만 원</td></tr>
      <tr><td>4개월<br />지급수수료</td><td>제품 시험 1회</td><td>250만 원</td></tr>
      <tr><td><strong>합계</strong></td><td></td><td><strong>2,000만 원</strong></td></tr>
    </tbody>
  </table>
  <p>돈을 한 번에 쓰지 않고 1차 5개와 2차 30개로 나눈 이유는 순서 때문입니다. 1차 케이스를 고객에게 써 보게 하고 물통 크기나 뚜껑 방향을 고친 다음 금형을 파야 합니다. 금형부터 만들면 고칠 때마다 수정비가 붙습니다.</p>
  <p>날짜도 맞춰 봅니다. 900만 원짜리 시금형 계약의 선금은 450만 원까지입니다. 업체가 "제작에 6주, 시험 사출에 2주"라고 답했다면 늦어도 2개월 차가 끝나기 전에 계약해야 4개월 안에 잔금까지 치를 수 있습니다. 고객 테스트와 도면 수정에 쓸 시간은 그보다 앞의 몇 주뿐입니다.</p>

  <h2>사업계획서 세 칸의 숫자를 맞추세요</h2>
  <p>2026년 예비창업패키지 양식에서 시제품은 세 곳에 나옵니다. 위 예시를 그대로 옮기면 이렇게 됩니다.</p>
  <ul>
    <li><strong>산출물(협약기간 내 목표):</strong> "자동 급수 화분 시제품 2종(3D 출력 5개, 시험 사출 30개)". 양식은 형태와 수량을 함께 적으라고 안내합니다.</li>
    <li><strong>사업추진 일정:</strong> "1개월 차 1차 시제품 5개 제작, 2개월 차 고객 10명 사용 후 도면 수정, 4개월 차 2차 시제품 30개 완성"</li>
    <li><strong>정부지원사업비 집행계획:</strong> "외주용역비: 급수 화분 케이스 시금형 1벌 및 시험 사출 30개, 900만 원"</li>
  </ul>
  <p>산출물에 30개라고 쓰고 집행계획에는 부품을 10세트만 잡으면 앞뒤가 맞지 않습니다. 양식의 작성 예시에도 시금형 제작 외주용역이 들어 있으니, 무엇을 만드는 금형인지 이름까지 적어 주세요. 다른 비목까지 함께 짜야 한다면 <a href="/blog_detail/1777511331543x693426580638985500">사업비 집행계획 작성법</a>을 이어서 보시면 됩니다.</p>

  <h2>시제품을 맡기기 전에 남는 질문</h2>
  <p><strong>시제품이 없어도 예비창업패키지에 신청할 수 있나요?</strong><br />2026년 양식은 시제품 설계와 제작을 앞으로의 일정으로 적게 되어 있고, 사업비 용도에도 시제품 제작이 들어 있습니다. 완성품이 없어도 계획으로 쓸 수 있습니다. 종이 모형이나 3D 출력물이라도 있으면 계획을 설명하기가 쉬워집니다.</p>
  <p><strong>앱이나 웹 서비스도 같은가요?</strong><br />개발을 외부에 맡기면 같은 외주용역비 규칙을 따릅니다. 금형 대신 어느 화면과 기능까지 만드는지가 계약서의 과업 내용이 됩니다. 모두의 창업은 별도 기준이 있으니 <a href="/blog_detail/modoo-startup-outsourcing-advance-payment-limit">모두의 창업 외주용역 선금 기준</a>을 확인하세요.</p>
  <p><strong>이미 만든 시제품 비용을 나중에 받을 수 있나요?</strong><br />사업비는 협약기간에 쓰는 돈이고 집행 전에 주관기관 검토를 받습니다. 선정 전에 낸 제작비를 돌려받을 생각으로 먼저 계약하지 마세요.</p>

  <div class="dh-note">
    <p><strong>2027년 공고가 나오면 다시 볼 것</strong></p>
    <p>이 글의 비목과 금액은 2026년 공고와 지침 기준입니다. 2027년 기준은 바뀔 수 있습니다. 사업별 세부관리기준이 따로 정한 내용이 있으면 그쪽을 먼저 따르고, 헷갈리는 지출은 주관기관 답변을 글로 받아 두세요.</p>
  </div>

  <div class="dh-cta">
    <p>만들 시제품의 형태, 수량, 견적이 정해졌다면 독스헌트에 공고와 함께 넣어 보세요. 양식 순서에 맞춘 초안을 받은 뒤 산출물, 일정, 집행계획의 숫자를 견적서와 맞추면 됩니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=prototype-cost-startup-grant&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${GUIDELINE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 초기창업패키지(일반형) 모집공고 (별첨7) 중소기업창업 지원사업 통합관리지침 제14차(2026.12.17 확인)</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) 공고문·[별첨 1] 사업계획서 양식·[별첨 4] 질의응답(2026.12.17 확인)</a></li>
      <li><a href="${MAKEALL_URL}" target="_blank" rel="noopener noreferrer">메이크올(중소벤처기업부·창업진흥원), 메이커 스페이스 찾기(2026.12.17 확인)</a></li>
      <li><a href="${CHEONGJU_NOTICE_URL}" target="_blank" rel="noopener noreferrer">기업마당, 청주시 2026년 시제품 고도화 바우처 지원 프로그램 공고(2026.12.17 확인)</a></li>
      <li><a href="${YEUNGNAM_NOTICE_URL}" target="_blank" rel="noopener noreferrer">기업마당, 2026년 YUnicorn 시제품 제작 및 사업화 지원 공고(2026.12.17 확인)</a></li>
      <li><a href="${YONGSAN_NOTICE_URL}" target="_blank" rel="noopener noreferrer">기업마당, 2026년 서울용산시제품제작소 금형지원 공고(2026.12.17 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
