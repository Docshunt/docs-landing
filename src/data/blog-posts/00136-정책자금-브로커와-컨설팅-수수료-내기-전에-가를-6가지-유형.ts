import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const KOSME_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534";
const SEMAS_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1072683";
const BROKER_TF_URL = "https://www.korea.kr/multi/visualNewsView.do?newsId=148975276";
const REPORT_CARD_URL = "https://www.korea.kr/multi/visualNewsView.do?newsId=148976045";
const BILL_URL = "https://opinion.lawmaking.go.kr/gcom/nsmLmSts/out/2223730/detailRP";
const EARLY_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019";
const SEMAS_2027_NOTICE_URL = "https://ols.semas.or.kr/ols/man/SMAN052M/page.do?bltwtrSeq=430&bbsTypeCd=01";
const SMALL_BIZ_BILL_URL = "https://opinion.lawmaking.go.kr/gcom/nsmLmSts/out/2223725/detailRP";

export const post136 = {
  page: 1,
  index: 1,
  slug: "policy-fund-broker-consulting-fee",
  sourceUrl: "https://docshunt.ai/blog_detail/policy-fund-broker-consulting-fee",
  title: "정책자금 브로커와 컨설팅, 수수료 내기 전에 가를 6가지 유형",
  titleLines: ["정책자금 브로커와 컨설팅,", "수수료 내기 전에", "가를 6가지 유형"],
  titleLineBreaks: "always",
  description:
    "정책자금 브로커인지 헷갈리는 컨설팅 제안을 받았다면 정부 공고에 붙은 제3자 부당개입 6가지 유형과 먼저 대조해 보세요. 브로커가 낸 서류로 신청하면 생기는 융자 제한, 신고처 4곳과 포상금, 법 개정 진행 상황을 공고문 기준으로 정리했습니다.",
  seo: {
    mainKeyword: "정책자금 브로커",
    supportKeywords: ["정책자금 컨설팅", "정책자금 컨설팅 수수료", "제3자 부당개입", "정책자금 신고"],
    searchIntent:
      "정책자금을 신청하려는데 연락 온 컨설팅이 불법 브로커인지 가려내고, 이미 엮였다면 어떤 불이익이 있고 어디에 신고하는지 알고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.12.11",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "부당개입 6가지 유형과 본인 신청 원칙, 자진신고 면책제도는 2026년 소상공인 정책자금 융자사업 변경 공고(제2026-616호) 붙임 '제3자 부당개입 주의 안내문'에서, 중진공 정책자금의 신청 제한은 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)에서, 창업지원사업의 대필 처벌 안내와 신고처는 2026년 초기창업패키지(일반형) 모집공고(제2026-38호)에서, 기관별 신고처·포상금·적발 실적은 정책브리핑 중소벤처기업부 카드뉴스(2026.11.9, 11.19)에서, 법 개정 진행 상황은 법제처 국민참여입법센터에서 2026년 12월 29일 확인했습니다. 이날 본회의 처리 기록은 없었습니다. 소상공인 보호 및 지원에 관한 법률 개정안(대안, 제2223725호)의 진행 상황도 같은 곳에서 확인했습니다. 개별 계약이 위법인지는 이 글로 판단할 수 없으니 기관이나 법률 전문가에게 확인하세요.",
    sources: [
      { label: "중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)", url: KOSME_NOTICE_URL },
      {
        label: "중소벤처기업부, 2026년 소상공인 정책자금 융자사업 공고(변경)(제2026-616호) 붙임 '제3자 부당개입 주의 안내문'",
        url: SEMAS_NOTICE_URL,
      },
      { label: "K-Startup, 2026년도 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호)", url: EARLY_NOTICE_URL },
      { label: "정책브리핑, 정책자금 불법 브로커, 차단부터 예방까지!(중소벤처기업부, 2026.11.9)", url: BROKER_TF_URL },
      { label: "정책브리핑, 제3자 부당개입, 의심된다면 신고해주세요(중소벤처기업부, 2026.11.19)", url: REPORT_CARD_URL },
      { label: "법제처 국민참여입법센터, 중소기업진흥에 관한 법률 일부개정법률안(대안)(제2223730호) 국회 진행상황", url: BILL_URL },
      { label: "소상공인시장진흥공단, 2027년 소상공인 정책자금 융자사업 공고", url: SEMAS_2027_NOTICE_URL },
      {
        label: "법제처 국민참여입법센터, 소상공인 보호 및 지원에 관한 법률 일부개정법률안(대안)(제2223725호) 국회 진행상황",
        url: SMALL_BIZ_BILL_URL,
      },
    ],
  },
  image: "/docshunt-assets/blog-covers/00136-policy-fund-broker-consulting-fee-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00136-policy-fund-broker-consulting-fee-hero.jpg",
  paragraphs: [
    "정책자금 컨설팅이 브로커인지는 수수료를 받느냐보다 무엇의 대가로 받느냐로 가려집니다. 정부 공고의 제3자 부당개입 주의 안내문은 보험 결합 대행, 허위 서류 대필, 자격 미달 기업 대출 약속, 기관 사칭, 인맥 청탁, 선지급금 미반환 여섯 가지를 부당개입으로 봅니다.",
    "정부 지원사업은 본인 신청이 원칙입니다. 브로커가 허위 서류로 신청하면 선정 뒤에도 지원이 취소될 수 있고, 중진공 정책자금은 최근 3년 내 부당개입 신청 기업의 융자를 제한합니다.",
    "2026년 1~10월 4개 정책금융기관은 동일 IP 중복 신청 9117건을 적발하고 부당개입 의심 760건(3226억 원)을 차단했습니다.",
    "의심 사례는 중진공(1811-3655), 소진공(1533-0100), 기보, 신보중앙회 신고센터에 알릴 수 있고 포상금은 건당 최대 200만 원 이내입니다. 부당개입 처벌과 보수 한도를 담은 법 개정안 두 건은 2026년 12월 8일 법제사법위원회를 통과했습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>사업자등록을 마치면 "정책자금 받아 드립니다"라는 연락이 곧장 옵니다.</p>
  <p>정책자금 컨설팅이 불법 브로커인지는 <strong>수수료 유무보다 무엇의 대가로 받느냐</strong>로 가려집니다.</p>
  <p>정부가 공고에 붙인 <a href="${SEMAS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">제3자 부당개입 주의 안내문</a>은 여섯 가지 행위를 부당개입으로 꼽습니다. 허위 서류 대필, 보험 결합 대행, 선지급금 미반환이 대표적입니다.</p>
  <p>브로커가 낸 서류라도 <strong>본인 신청 원칙</strong>에 따라 불이익은 신청한 대표에게 돌아갑니다. 계약서에 서명하기 전에 여섯 가지 유형과 먼저 대조해 보세요.</p>

  <h2>공고 안내문이 꼽은 부당개입 6가지</h2>
  <p>중소벤처기업부 공고 제2026-616호 붙임 안내문 기준이며, 2027년 공고에도 같은 안내문이 붙습니다. 오른쪽 문장은 상담에서 자주 나오는 표현을 예로 들었습니다.</p>
  <table>
    <thead>
      <tr>
        <th>유형</th>
        <th>안내문이 설명한 행위</th>
        <th>상담에서 들리는 표현(예시)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>부당 보험영업</td>
        <td>보험 모집과 정책자금 신청 대행을 묶어 가입시킴</td>
        <td>"이 보험만 드시면 자금 신청은 무료로 해 드려요."</td>
      </tr>
      <tr>
        <td>대출 심사 허위 대응</td>
        <td>재무제표 조작·사업계획 과대포장 대필 후 수수료 요구</td>
        <td>"매출 숫자는 심사 통과선에 맞춰 잡아 드립니다."</td>
      </tr>
      <tr>
        <td>허위 대출 약속</td>
        <td>자격이 안 되는 기업에 지원을 약속하며 대가 요구</td>
        <td>"제외 업종이어도 방법이 있으니 착수금부터 주세요."</td>
      </tr>
      <tr>
        <td>정부기관 등 사칭</td>
        <td>공무원·공공기관 직원 명함 임의 사용 또는 직원 사칭</td>
        <td>"공단 협력 컨설턴트입니다"라며 기관 로고 명함을 내밂</td>
      </tr>
      <tr>
        <td>부정청탁</td>
        <td>기관 직원 인맥으로 지원을 받아 주겠다며 착수금 요구</td>
        <td>"지역본부 심사역을 잘 아니 서류만 넣으시면 됩니다."</td>
      </tr>
      <tr>
        <td>계약 불이행</td>
        <td>성공 조건부로 수수료를 먼저 받고 미선정 시 미반환</td>
        <td>"성공 보수제인데 진행비 30%만 먼저 입금해 주세요."</td>
      </tr>
    </tbody>
  </table>
  <p>정책브리핑 카드뉴스는 <a href="${REPORT_CARD_URL}" target="_blank" rel="noopener noreferrer">대출 실행을 조건으로 대출금의 일정 비율을 수수료로 받는 행위는 대부업법 위반 등으로 처벌받을 수 있다</a>고 덧붙였습니다.</p>
  <p>계약서에 "대출금의 ○%"가 적혀 있다면 서명 전에 멈추세요.</p>

  <h2>계약 전에 물어볼 세 가지</h2>
  <p>안내문은 컨설팅이라는 이름 자체를 막지 않습니다. 계약 전 세 가지만 물어보면 부당개입 여부를 꽤 빨리 가려낼 수 있습니다.</p>
  <ol>
    <li><strong>누가 쓰고, 누구 컴퓨터에서 제출하나요?</strong> 본인 신청이 원칙입니다. 2026년 1~10월 4개 정책금융기관은 <a href="${BROKER_TF_URL}" target="_blank" rel="noopener noreferrer">동일 IP 중복 신청 9117건</a>을 적발했습니다.</li>
    <li><strong>수수료는 언제 내고, 실패하면 돌려받나요?</strong> 대출금 비율 요구 여부, 선지급 여부, 미선정 시 환불 조항을 계약서 문장으로 확인합니다.</li>
    <li><strong>보험이나 다른 상품 가입이 조건인가요?</strong> 보험 가입과 신청 대행이 묶여 있다면 부당 보험영업 유형입니다.</li>
  </ol>
  <p>답이 모호하거나 "다들 이렇게 한다"는 말이 돌아오면 기관 콜센터에 먼저 물어보세요.</p>
  <p>중소벤처기업진흥공단은 1811-3655, 소상공인시장진흥공단은 1533-0100입니다.</p>

  <h2>브로커가 낸 서류도 신청자 이름으로 남습니다</h2>
  <p>기관은 신청 단계부터 걸러내고 있습니다. 2026년 1~10월 4개 정책금융기관은 부당개입 의심 760건(3226억 원)을 차단하고, 신고 723건 중 14건을 수사의뢰했습니다.</p>

  <h3>중진공·소상공인 정책자금의 융자 제한</h3>
  <p><a href="${KOSME_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2027년도 중소기업 정책자금 융자계획 공고(제2026-686호)</a>는 최근 3년 이내 제3자 부당 개입 등 허위·부정 신청 기업을 융자 제한 대상으로 둡니다.</p>
  <p>신청 내용을 허위로 적은 기업은 확인일부터 1년간 신청할 수 없습니다.</p>
  <p><a href="${SEMAS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 소상공인 정책자금 공고(제2026-616호)</a>와 2026년 12월 29일 발표된 2027년 공고에도 허위·부정 신청 제한 조항이 있습니다.</p>
  <p>제3자가 허위 서류로 신청하면 선정 뒤에도 지원이 취소될 수 있습니다.</p>

  <h3>초기창업패키지 같은 창업지원사업</h3>
  <p><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지 공고(제2026-38호)</a>는 사업계획서를 남이 대신 써서 내면 작성자와 신청자 모두 사기나 업무방해죄 등으로 처벌될 수 있다고 명시했습니다.</p>

  <h2>이미 계약했거나 돈을 냈다면</h2>
  <p>부당개입이 의심되면 신청 기관의 신고센터에 알리면 됩니다. 아래 연락처는 <a href="${REPORT_CARD_URL}" target="_blank" rel="noopener noreferrer">정책브리핑 카드뉴스(2026.11.19)</a>와 2027년 공고 기준입니다.</p>

  <h3>정책금융기관 4곳과 창업진흥원 신고처</h3>
  <p>중소벤처기업진흥공단은 kosmes.or.kr, 1811-3655, 전국 34개 지역본부·지부 방문으로 받습니다.</p>
  <p>소상공인시장진흥공단은 ols.semas.or.kr, 1533-0100, 전국 12개 지역본부와 80개 소상공인지원센터 방문(2027년 공고 기준)으로 접수합니다.</p>
  <p>기술보증기금은 kibo.or.kr 및 051-606-7551·7563·7568입니다.</p>
  <p>신용보증재단중앙회는 koreg.or.kr, 044-270-4203~4210(지역신보 대표번호·전국 17개 지역신보 방문)으로 받습니다.</p>
  <p>네 기관은 심사 후 <strong>건당 최대 200만 원 이내</strong> 포상금을 줍니다. 창업지원사업은 창업진흥원(kised.or.kr) 고객광장의 '제3자 부당개입 신고'에 알립니다.</p>
  <p>공고 안내문은 자진신고 면책제도도 운영한다고 밝혔습니다. 면책 범위는 기관·시기마다 다르니 계약서, 입금 내역, 문자 기록을 챙겨 신고할 때 직접 확인하세요.</p>

  <div class="dh-note">
    <p><strong>법 개정은 국회 법제사법위원회 의결(2026년 12월 8일)까지 확인했습니다</strong></p>
    <p>현행법에는 정책자금 부당개입 유형과 제재를 정한 조항이 없어 공고 제한과 대부업법, 신고센터로 대응하고 있습니다.</p>
    <p><a href="${BILL_URL}" target="_blank" rel="noopener noreferrer">「중소기업진흥에 관한 법률」 개정안(대안, 제2223730호)</a>은 2026년 12월 8일 법제사법위원회를 일부 수정 통과했고, 12월 29일 기준 본회의 처리 기록은 없었습니다.</p>
    <p>개정안은 거짓 서류 작성·제출 기업에도 5년 이하 징역이나 5천만 원 이하 벌금을 두고 자문·대행 보수 한도를 정하며, 공포 후 6개월 뒤 시행됩니다(법사위 최종 수정 문구 미확인).</p>
    <p>소상공인 정책자금을 다루는 「소상공인 보호 및 지원에 관한 법률」 개정안(대안, 제2223725호)도 같은 날 법사위를 통과했습니다.</p>
  </div>

  <h2>직접 신청할 때 가장 오래 걸리는 곳</h2>
  <p>브로커를 찾게 되는 건 대개 사업계획 칸이 막막해서입니다.</p>
  <p>숫자를 부풀리는 대신 이미 있는 매출, 계약, 고객 반응을 근거로 적어야 심사 질문에도 대표 본인이 답할 수 있습니다.</p>
  <p>컨설팅 견적을 따져 보고 싶다면 <a href="/blog_detail/80">사업계획서 컨설팅 비용, 견적서에서 볼 것</a>을, 자금 종류와 조건은 <a href="/blog_detail/startup-loan-conditions">창업자금 대출 조건</a> 글을 함께 보세요.</p>

  <div class="dh-cta">
    <p>사업계획 문단을 혼자 쓰기 어렵다면 독스헌트에 회사 정보와 공고를 넣어 초안을 먼저 받아 보세요. 초안은 대표 본인 계정에서 만들고 고치기 때문에, 제출하는 문장을 끝까지 본인이 확인할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=policy-fund-broker-consulting-fee&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${KOSME_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년도 중소기업 정책자금 융자계획 공고(제2026-686호) (2026.12.29 확인)</a></li>
      <li><a href="${SEMAS_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 소상공인 정책자금 융자사업 공고(변경)(제2026-616호) 붙임 '제3자 부당개입 주의 안내문' (2026.12.29 확인)</a></li>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년도 초기창업패키지(일반형) 창업기업 모집공고(제2026-38호) (2026.12.29 확인)</a></li>
      <li><a href="${BROKER_TF_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 정책자금 불법 브로커, 차단부터 예방까지!(중소벤처기업부, 2026.11.9) (2026.12.29 확인)</a></li>
      <li><a href="${REPORT_CARD_URL}" target="_blank" rel="noopener noreferrer">정책브리핑, 제3자 부당개입, 의심된다면 신고해주세요(중소벤처기업부, 2026.11.19) (2026.12.29 확인)</a></li>
      <li><a href="${BILL_URL}" target="_blank" rel="noopener noreferrer">법제처 국민참여입법센터, 중소기업진흥에 관한 법률 일부개정법률안(대안)(제2223730호) 국회 진행상황 (2026.12.29 확인)</a></li>
      <li><a href="${SEMAS_2027_NOTICE_URL}" target="_blank" rel="noopener noreferrer">소상공인시장진흥공단, 2027년 소상공인 정책자금 융자사업 공고 (2026.12.29 공고, 2026.12.29 확인)</a></li>
      <li><a href="${SMALL_BIZ_BILL_URL}" target="_blank" rel="noopener noreferrer">법제처 국민참여입법센터, 소상공인 보호 및 지원에 관한 법률 일부개정법률안(대안)(제2223725호) 국회 진행상황 (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
