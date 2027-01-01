import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const STARTUP_ACT_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95";
const STARTUP_DECREE_URL =
  "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85%EC%B0%BD%EC%97%85%EC%A7%80%EC%9B%90%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9";
const EARLY_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const PRE_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";
const DECREE_PRESS_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=86&bcIdx=1064087&parentSeq=1064087";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";
const MODOO_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";
const LEAP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176065";

export const post107 = {
  page: 1,
  index: 1,
  slug: "startup-business-age-criteria",
  sourceUrl: "https://docshunt.ai/blog_detail/startup-business-age-criteria",
  title: "창업 업력 기준, 개업일부터 세나요? 법인 전환·재창업 계산법",
  titleLines: ["창업 업력 기준,", "개업일부터 세나요?", "법인 전환·재창업 계산법"],
  titleLineBreaks: "always",
  description:
    "창업 업력 기준은 개인사업자는 사업자등록증의 개업일, 법인은 설립등기일입니다. 법인 전환, 사업자 두 개, 폐업 후 재창업일 때 3년·7년 이내를 어떻게 세는지 법령과 공고문으로 정리했습니다.",
  seo: {
    mainKeyword: "창업 업력 기준",
    supportKeywords: ["업력 계산", "창업기업 확인서", "창업 3년 이내 기준"],
    searchIntent:
      "지원사업 신청 자격의 창업 3년·7년 이내 업력을 어느 날부터 세는지, 개인사업자 법인 전환과 폐업 후 재창업이면 어떻게 계산되는지 확인하고 싶다",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.11.23",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.29",
    note: "창업·창업기업·초기창업기업·예비창업자의 정의, 사업 개시일, 창업으로 보지 않는 경우와 그 예외, 같은 종류의 사업 판단 기준과 부칙은 2026년 12월 29일 국가법령정보센터의 「중소기업창업 지원법」(2026.7.1. 시행)과 같은 법 시행령(2026.9.1. 시행) 원문으로 확인했습니다. 업력 계산 예시, 창업 여부 기준표, 창업기업확인서 발급 기간은 2026년 초기창업패키지(일반형) 모집공고 첨부 공고문에서, 예비창업자 기준일과 폐업 이력 조건은 2026년 예비창업패키지 수정 공고(2차) 첨부 공고문에서 확인했습니다. 모두의 창업 예비창업자 기준은 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)에서, 신산업 분야 10년 기준은 2026년 창업도약패키지(일반형) 공고(제2026-39호)에서 확인했습니다. 네 공고는 모두 접수가 끝난 지난 공고입니다. 초기창업패키지와 창업도약패키지의 2027년 공고 예정 월과 대상 업력은 2027년 창업지원사업 통합공고(제2026-693호)에서 확인했습니다. 개인 상황의 최종 판단은 해당 공고의 운영기관이나 중소벤처기업부 1357에 확인해야 합니다.",
    sources: [
      { label: "국가법령정보센터, 중소기업창업 지원법", url: STARTUP_ACT_URL },
      { label: "국가법령정보센터, 중소기업창업 지원법 시행령", url: STARTUP_DECREE_URL },
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)", url: PRE_NOTICE_URL },
      { label: "중소벤처기업부, 창업 인정 기준 완화를 위한 「중소기업창업 지원법 시행령」 개정안 국무회의 의결", url: DECREE_PRESS_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: MODOO_NOTICE_URL },
      { label: "K-Startup, 2026년 창업도약패키지(일반형) 창업기업 모집공고(제2026-39호)", url: LEAP_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00107-startup-business-age-criteria-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00107-startup-business-age-criteria-hero.jpg",
  paragraphs: [
    "창업 업력 기준은 개인사업자는 사업자등록증의 개업연월일, 법인은 법인등기부의 설립등기일입니다. 첫 매출일이나 법인 사업자등록증이 나온 날이 아닙니다.",
    "기준일은 공고마다 다릅니다. 2026년 초기창업패키지는 모집공고일(1월 23일) 기준 3년 이내로 2023년 1월 23일~2026년 1월 22일 개업 기업만 받았습니다.",
    "개인사업자에서 본인이 대표인 법인으로 포괄양수도하면 개인사업자 개업일부터 업력이 이어집니다. 기존 개인사업을 유지한 채 같은 업종 법인을 세우면 새 법인은 창업기업이 아닙니다.",
    "폐업 후 같은 업종 재창업은 현행 시행령(2026.9.1 시행)상 폐업일부터 1년 이상 지나면 창업으로 인정합니다. 업종이 같은지는 한국표준산업분류 세세분류 5자리 코드로 판단합니다.",
    "창업기업확인서는 발급에 약 3주가 걸리므로 업력이 애매하다면 공고 전에 미리 받아 두는 편이 안전합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>지원사업 공고의 <strong>창업 3년 이내·7년 이내</strong>는 사업을 개시한 날부터 셉니다.</p>
  <p>개인사업자는 <strong>사업자등록증(또는 사업자등록증명)의 개업연월일</strong>, 법인은 <strong>법인등기사항 전부증명서의 설립등기일</strong>이 기준입니다(<a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">「중소기업창업 지원법 시행령」 제3조</a>).</p>
  <p>첫 매출이 들어온 날이나 법인 사업자등록증이 나온 날이 아닙니다. 공고를 보기 전에 서류를 꺼내 이 날짜부터 적어 두세요.</p>

  <h2>3년·7년·10년, 그리고 기준일 확인법</h2>
  <p>법상 창업기업은 사업 개시일부터 7년 이내, 초기창업기업은 3년 이내이며 개인과 법인 모두 포함됩니다(<a href="${STARTUP_ACT_URL}" target="_blank" rel="noopener noreferrer">「중소기업창업 지원법」 제2조</a>).</p>
  <p>정부 고시 신산업 분야는 10년 이내까지 받는 사업도 있습니다(제25조 제4항). <a href="${LEAP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 창업도약패키지</a>가 대표적입니다.</p>
  <p>업력을 거꾸로 세는 기준일은 공고마다 다릅니다. <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형)</a>는 모집공고일(2026년 1월 23일)을 기준으로 잡았습니다.</p>
  <p>그래서 <strong>2023년 1월 23일~2026년 1월 22일</strong>에 개업·설립등기한 기업만 신청할 수 있었습니다.</p>
  <p>접수 마감일(2월 13일)이 기준이 아니었기 때문에 2023년 1월 20일 개업 기업이나 2026년 1월 23일 이후 창업자는 대상이 아니었습니다.</p>
  <p>마감일을 기준일로 쓰는 공고도 있으니 '신청 자격'의 기준일 문구를 꼭 확인하세요.</p>
  <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 1월 공고 예정으로 실린 두 사업도 업력으로 나뉩니다. 3년 이내는 <a href="/guides/early-startup-package">초기창업패키지</a>, 3년 초과 7년 이내는 <a href="/guides/startup-leap-package">창업도약패키지</a>입니다.</p>

  <h2>개인사업자에서 법인으로 바꿨을 때</h2>
  <p>"법인을 새로 세우면 업력이 초기화된다"는 말은 대부분 맞지 않습니다. 전환 방식에 따라 셋으로 갈립니다.</p>

  <h3>포괄양수도로 넘긴 경우: 업력이 이어집니다</h3>
  <p>창업기업인 개인사업자가 본인이 대표인 새 법인에 권리와 의무를 모두 넘기면 창업 지위를 이어받습니다(<a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령 제2조 제3항</a>).</p>
  <p>초기창업패키지 공고는 대표자 동일, 같은 업종, 개인사업자 폐업 완료, 권리·의무 전부 양도를 요건으로 들었습니다.</p>
  <p>이때 업력은 개인사업자 개업일부터 계속 셉니다.</p>

  <h3>개인사업을 유지한 채 같은 업종 법인을 세운 경우</h3>
  <p>대표가 단독 또는 친족과 합해 의결권 주식 50% 초과를 갖거나 최대주주인 법인으로 같은 사업을 하면 창업으로 보지 않습니다(시행령 제2조 제1항 제2호 나목).</p>

  <h3>다른 업종 법인을 세운 경우</h3>
  <p>새 법인의 설립등기일부터 셉니다. 다만 이미 다른 법인의 과점주주라면 창업으로 인정되지 않을 수 있습니다.</p>

  <h2>사업자가 두 개라면 어떻게 보나요?</h2>
  <p>신청하는 사업자를 기준으로 보되, 먼저 연 사업자와의 관계를 따집니다. 본점과 지점이 있으면 본점 사업자로만 신청합니다.</p>
  <p>기존 개인사업을 유지하면서 개인사업자를 하나 더 내면 새 사업자는 창업이 아닙니다(제2조 제1항 제2호 가목).</p>
  <p>다만 새 사업이 다른 업종이고 7년 안에 기존 사업을 폐업하면, <strong>기존 사업을 폐업한 날부터</strong> 창업으로 봅니다(제2조 제2항 제1호).</p>
  <p>2026년 1월 1일 전 폐업이면 2026년 1월 1일부터이며, 7년 기산점은 새 사업 시작일입니다(<a href="${DECREE_PRESS_URL}" target="_blank" rel="noopener noreferrer">중기부 보도자료</a>).</p>
  <p>이미 법인 과점주주(단독 또는 가족 등 합산 지분 50% 초과·경영 지배)가 새 법인에서도 과점주주가 되면 업종이 달라도 창업이 아닙니다(제2조 제1항 제5호).</p>
  <p>이때도 7년 안에 기존 법인을 해산하거나 기존·새 법인의 과점주주에서 벗어나면 그날부터 창업으로 봅니다(제2조 제2항 제3호).</p>
  <p>새 법인 주식을 설립 당시 다른 주주에게 넘겨 과점주주에서 벗어난 경우도 같으며, 2026년 1월 1일 전 사유는 2026년 1월 1일부터 적용합니다.</p>
  <p>업종 일치 여부는 업태·종목명이 아니라 <strong>한국표준산업분류 세세분류 5자리 코드</strong>로 판단합니다(제2조 제4항).</p>
  <p>2020년 10월 7일 이전 개시 사업이나 2022년 6월 28일 이전 설립 법인은 옛 기준 경과조치가 있을 수 있으니 공고의 '창업 여부 기준표'나 중기부 1357에서 확인하세요.</p>

  <h2>폐업 후 재창업과 예비창업자 기준</h2>
  <p>폐업 후 <strong>다른 업종</strong>으로 다시 시작하면 처음부터 창업입니다.</p>
  <p><strong>같은 업종</strong> 재창업은 현행 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령(2026.9.1 시행, 제2조 제1항 제3호)</a>에서 <strong>폐업일부터 1년 이상</strong> 지나면 창업으로 인정합니다.</p>
  <p>2026년 1월 초기창업패키지와 2월 예비창업패키지 공고는 개정 전 기준인 3년(부도·파산 2년)을 인용했습니다.</p>
  <p>2026년 9월 1일 전 같은 업종으로 재창업했더라도 폐업 후 1년 이상 지나 시작했다면, 2026년 9월 1일부터 사업 개시 7년 되는 날까지 창업기업으로 봅니다(부칙 제2조).</p>
  <p>성실경영실패자로 인정받고 재기 역량 판정을 통과하면 기간과 관계없이 같은 업종 재창업도 창업입니다(같은 호 나목).</p>
  <p>반대로 <a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고</a>는 공고일 기준 최근 1개월 내 폐업·해산·청산 이력이 있으면 업종과 무관하게 신청을 막았습니다.</p>

  <h3>예비창업자는 공고의 기준일을 봅니다</h3>
  <p><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 모두의 창업 2차 공고</a>는 공고일(2026년 8월 20일) 기준 신청자 명의 개인·법인 사업자등록이 없는 사람을 예비창업자로 봤습니다.</p>
  <p>2026년 예비창업패키지는 기준일(2026년 1월 22일)에 본인 명의 사업자등록증이 없고, 법인 대표권(대표이사·공동·각자대표·대표권 있는 사내이사)이 없어야 했습니다.</p>
  <p>친족 합산 의결권 주식 50% 초과 과점주주도 신청할 수 없었습니다. 직원 없이 부동산임대업만 하는 개인사업자는 두 공고 모두 예외 조건을 갖추면 신청할 수 있었습니다.</p>
  <p>2027년 통합공고에는 중기부 예비창업패키지가 없습니다. 사업자등록 전이라면 2~3월 공고 예정인 <a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업</a>을 먼저 확인하세요.</p>

  <h2>창업기업확인서는 공고 3주 전에 신청하세요</h2>
  <p>초기창업패키지는 서류 통과 기업에 창업기업확인서를 요구했고, <strong>발급에 약 3주</strong>가 걸린다고 안내했습니다.</p>
  <p>중소벤처기업부 창업기업 확인 시스템에서 자가진단 후 신청하며, 법인 전환이나 복수 사업자처럼 애매한 경우 가장 확실한 근거가 됩니다.</p>
  <p>최종 자격은 공고 운영기관이 다시 판단합니다. 확인서의 창업 기준 충족일은 모집공고일보다 늦지 않아야 합니다.</p>
  <p>또 이 서류는 창업 7년 이내 확인용이므로, 3년 이내 사업은 공고일마다 업력을 따로 세어야 합니다.</p>
  <p>신청 전에는 사업계획서 첫 장에 업력 시작일, 기존·폐업 사업자의 5자리 업종 코드와 폐업일, 공고 기준일에서 3년·7년을 거꾸로 센 날짜 세 줄을 적어 두세요.</p>

  <div class="dh-cta">
    <p>업력이 맞는 공고를 찾았다면 다음은 사업계획서입니다. 독스헌트에 기업 정보와 공고문을 넣으면 신청 자격과 평가 항목에 맞춰 사업계획서 초안을 정리할 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=startup-business-age-criteria&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 준비하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${STARTUP_ACT_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 (2026.7.1. 시행, 2026.12.29 확인)</a></li>
      <li><a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">국가법령정보센터, 중소기업창업 지원법 시행령 (2026.9.1. 시행, 2026.12.29 확인)</a></li>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고 (2026.12.29 확인)</a></li>
      <li><a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차) (2026.12.29 확인)</a></li>
      <li><a href="${DECREE_PRESS_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 창업 인정 기준 완화를 위한 「중소기업창업 지원법 시행령」 개정안 국무회의 의결 (2025.12.16, 2026.12.29 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) (2026.12.29 확인)</a></li>
      <li><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호) (2026.12.29 확인)</a></li>
      <li><a href="${LEAP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 창업도약패키지(일반형) 창업기업 모집공고(제2026-39호) (2026.12.29 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
