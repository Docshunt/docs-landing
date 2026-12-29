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
  modifiedDate: "2026.12.29",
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
    "지원사업 공고의 창업 3년 이내, 7년 이내는 사업을 개시한 날부터 셉니다. 개인사업자는 사업자등록증에 적힌 개업일, 법인은 법인등기부의 설립등기일이 기준입니다.",
    "사업자등록 신청일이나 첫 매출일이 아니라 사업자등록증의 개업연월일을 봅니다. 2026년 초기창업패키지는 모집공고일이 1월 23일이어서 개업일이 2023년 1월 23일부터 2026년 1월 22일 사이인 기업만 신청할 수 있었습니다.",
    "개인사업자로 시작해 본인이 대표인 법인에 사업 전부를 포괄양수도로 넘기면 법인은 개인사업자의 창업 지위를 이어받습니다. 업력도 개인사업자 개업일부터 이어서 계산됩니다.",
    "기존 개인사업을 유지한 채 같은 업종 법인을 세우고 그 법인 지분을 50% 넘게 가지면 새 법인은 창업기업으로 보지 않습니다. 업종이 같은지는 한국표준산업분류 세세분류 5자리 코드로 판단합니다.",
    "폐업 후 같은 업종으로 다시 시작하는 경우, 현행 시행령은 폐업일부터 1년 이상 지나면 창업으로 봅니다. 2026년 1월 공고들은 당시 기준인 3년(부도·파산 2년)을 적었으니 다음 공고의 문구를 확인해야 합니다.",
    "초기창업패키지는 서류평가 통과자에게 창업기업확인서를 요구했고 발급에 약 3주가 걸린다고 안내했습니다. 업력이 애매하면 공고 전에 미리 신청해 두는 편이 안전합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p>지원사업 공고에 적힌 <strong>창업 3년 이내·7년 이내</strong>는 사업을 시작한 날부터 셉니다. 개인사업자는 <strong>사업자등록증에 적힌 개업일</strong>, 법인은 <strong>법인등기부의 설립등기일</strong>이 그 날입니다(<a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">「중소기업창업 지원법 시행령」 제3조</a>).</p>
  <p>헷갈리는 건 그다음입니다. 개인사업자로 시작했다가 법인을 세웠거나, 사업자를 두 개 갖고 있거나, 예전에 폐업한 적이 있으면 업력이 이어지기도 하고 아예 창업기업으로 인정되지 않기도 합니다. 공고를 보기 전에 내 회사의 업력 시작일부터 정해 두세요.</p>

  <h2>업력은 어느 날짜를 보나요?</h2>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>업력 시작일</th>
        <th>확인 서류</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>개인사업자</td>
        <td>사업자등록증의 <strong>개업연월일</strong></td>
        <td>사업자등록증, 사업자등록증명</td>
      </tr>
      <tr>
        <td>법인</td>
        <td><strong>법인설립등기일</strong></td>
        <td>법인등기사항 전부증명서</td>
      </tr>
    </tbody>
  </table>
  <p>첫 매출이 들어온 날이나 법인의 사업자등록증이 나온 날이 아닙니다. 개인사업자는 사업자등록증의 '개업연월일' 칸, 법인은 등기부의 설립 연월일을 보면 됩니다. 지금 서류를 꺼내 그 날짜부터 적어 두세요.</p>
  <p>법에서 말하는 창업기업은 사업을 개시한 날부터 7년이 지나지 않은 기업이고, 3년이 지나지 않으면 초기창업기업입니다. 법인과 개인사업자 모두 포함됩니다(<a href="${STARTUP_ACT_URL}" target="_blank" rel="noopener noreferrer">「중소기업창업 지원법」 제2조</a>). 단, 정부가 고시한 신산업 분야는 10년 이내까지 받는 사업도 있습니다(같은 법 제25조 제4항). <a href="${LEAP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 창업도약패키지</a>가 그랬습니다.</p>

  <h2>'3년 이내'는 며칠까지인가요?</h2>
  <p>기준이 되는 날은 공고마다 다릅니다. <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형) 공고</a>는 모집공고일 기준 창업 3년 이내를 자격으로 두고, 신청 가능한 업력을 날짜로 못 박았습니다.</p>
  <ul>
    <li>모집공고일: 2026년 1월 23일</li>
    <li>신청 가능 업력: <strong>2023년 1월 23일 ~ 2026년 1월 22일</strong>에 개업(설립등기)한 기업</li>
  </ul>
  <p>그러니까 개업일이 2023년 1월 20일인 개인사업자는 접수 기간(2월 13일까지) 안이어도 신청할 수 없었고, 2026년 1월 23일 이후에 사업자를 낸 사람도 대상이 아니었습니다. 같은 3년 이내라도 기준일을 마감일로 잡는 공고가 있으니 '신청 자격' 칸의 기준일 문구를 꼭 찾아 읽으세요.</p>
  <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 통합공고</a>에 1월 공고 예정으로 실린 두 사업도 업력으로 나뉩니다. 3년 이내면 <a href="/guides/early-startup-package">초기창업패키지</a>, 3년 초과 7년 이내면 <a href="/guides/startup-leap-package">창업도약패키지</a>가 대상입니다.</p>

  <h2>개인사업자에서 법인으로 바꾸면 업력이 처음부터 시작되나요?</h2>
  <p>어떻게 바꿨는지에 따라 다릅니다.</p>
  <ul>
    <li><strong>포괄양수도로 넘긴 경우: 업력이 이어집니다.</strong> 창업기업인 개인사업자가 본인이 대표인 새 법인에 기존 사업의 권리와 의무를 모두 넘기면, 그 법인은 기존 창업기업의 지위를 이어받습니다(<a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령 제2조 제3항</a>). 초기창업패키지 공고는 대표자 동일, 같은 업종, 개인사업자 폐업 완료, 권리·의무 전부 양도를 조건으로 들었습니다. 이 경우 업력은 개인사업자 개업일부터 계산됩니다.</li>
    <li><strong>개인사업을 유지한 채 같은 업종 법인을 세운 경우: 새 법인은 창업기업이 아닙니다.</strong> 대표가 단독으로 또는 친족과 합해 의결권 있는 주식의 50%를 넘게 갖거나 최대주주인 법인을 세워 같은 종류의 사업을 하면 창업으로 보지 않습니다(시행령 제2조 제1항 제2호 나목).</li>
    <li><strong>다른 업종 법인을 세운 경우:</strong> 새 법인은 설립등기일부터 업력을 셉니다.</li>
  </ul>
  <p>그래서 "법인을 새로 세우면 업력이 리셋돼 초기창업 사업에 다시 낼 수 있다"는 말은 대부분 맞지 않습니다. 같은 일을 하는 법인이면 개인사업자 이력이 따라옵니다.</p>

  <h2>사업자가 두 개면 어느 쪽 업력으로 보나요?</h2>
  <p>지원사업에 신청하는 사업자를 기준으로 보되, 그보다 먼저 연 사업자가 있으면 둘의 관계를 따집니다. 초기창업패키지 공고도 사업자등록증을 여러 개 가진 경우 첨부한 '창업 여부 기준표'로 자격을 판단한다고 적었습니다.</p>
  <ul>
    <li>기존 개인사업을 유지하면서 개인사업자를 하나 더 낸 경우, 새 사업자는 창업으로 보지 않습니다(시행령 제2조 제1항 제2호 가목).</li>
    <li>다만 새로 낸 쪽이 다른 업종이고, 창업 후 7년 안에 기존 사업을 폐업하면 <strong>기존 사업을 폐업한 날부터</strong> 창업한 것으로 봅니다(시행령 제2조 제2항 제1호). 2026년 1월 1일 전에 이미 폐업했다면 2026년 1월 1일부터입니다. 단, 7년은 폐업한 날이 아니라 새 사업을 시작한 날부터 셉니다(<a href="${DECREE_PRESS_URL}" target="_blank" rel="noopener noreferrer">중기부 보도자료</a>).</li>
    <li>이미 법인의 과점주주(혼자 또는 가족 등과 합해 지분 50%를 넘게 갖고 경영을 지배하는 주주)인 사람이 새 법인에서도 과점주주가 되면, 업종이 달라도 새 법인은 창업으로 보지 않습니다(시행령 제2조 제1항 제5호). 단, 새 법인을 세운 지 7년 안에 기존 법인을 해산하거나 그 법인의 과점주주에서 벗어나면 그날부터 창업한 것으로 봅니다(같은 조 제2항 제3호).</li>
    <li>본점과 지점이 있으면 본점 사업자로만 신청할 수 있다고 공고에 적혀 있었습니다.</li>
  </ul>
  <p>업종이 같은지 다른지는 사업자등록증의 업태·종목 이름이 아니라 <strong>한국표준산업분류 세세분류(5자리 코드)</strong>로 판단합니다. 다섯 자리가 모두 같으면 같은 업종입니다(시행령 제2조 제4항). 업종 이름이 비슷해도 코드가 다르면 다른 업종이고, 이름이 달라도 코드가 같으면 같은 업종입니다. 내 사업이 어느 코드에 해당하는지 애매하면 공고 운영기관이나 중소벤처기업부 1357에 확인하세요.</p>

  <h2>폐업했다가 다시 창업하면 언제부터 창업기업인가요?</h2>
  <p>개인사업자가 폐업한 뒤 <strong>다른 업종</strong>으로 새로 시작하면 처음부터 창업입니다. 문제는 <strong>같은 업종</strong>으로 다시 시작할 때입니다.</p>
  <table>
    <thead>
      <tr>
        <th>기준 시점</th>
        <th>같은 업종 재창업이 창업으로 인정되는 때</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2026년 1월 공고에 인용된 시행령(2026.1.1. 시행)</td>
        <td>폐업일부터 3년 이상(부도·파산은 2년)</td>
      </tr>
      <tr>
        <td>현행 시행령(2026.9.1. 시행)</td>
        <td><strong>폐업일부터 1년 이상</strong></td>
      </tr>
    </tbody>
  </table>
  <p>현행 <a href="${STARTUP_DECREE_URL}" target="_blank" rel="noopener noreferrer">시행령 제2조 제1항 제3호</a>에는 '폐업한 날부터 1년 이상 지난 후'로 적혀 있습니다. 2026년 1월에 나온 초기창업패키지 공고와 예비창업패키지 공고는 당시 기준인 3년(부도·파산 2년)을 적었습니다. 2027년 공고가 바뀐 기준을 따르는지는 공고문의 폐업 이력 조항으로 확인하세요. 2026년 9월 1일 전에 이미 같은 업종으로 다시 시작한 기업에도 바뀐 기준을 적용합니다. 폐업하고 1년 이상 지나 시작했다면 2026년 9월 1일부터 그 사업을 시작한 지 7년이 되는 날까지 창업기업으로 봅니다(시행령 부칙 제2조). 성실경영실패자로 인정받고 재기 역량 판정을 통과한 경우에는 폐업 후 기간과 관계없이 같은 업종 재창업도 창업으로 봅니다(같은 호 나목).</p>
  <p>예비창업자 사업은 폐업 시점도 따로 봅니다. <a href="${PRE_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고</a>는 공고일 기준 최근 1개월 안에 폐업한 사람은 업종과 관계없이 신청할 수 없게 했습니다.</p>

  <h2>예비창업자는 어떻게 판단하나요?</h2>
  <p>법은 예비창업자를 '창업을 하려는 개인 등'으로만 정의하고, 구체적인 선은 공고가 긋습니다. <a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 모두의 창업 2차 공고</a>는 공고일(2026년 8월 20일)에 신청자 이름으로 된 개인·법인 사업자등록이 없는 사람을 예비창업자로 봤습니다. 2026년 예비창업패키지는 기준일(2026년 1월 22일)에 본인 명의 사업자등록증이 없고 법인의 대표권도 없는 사람을 예비창업자로 봤습니다.</p>
  <ul>
    <li>예비창업패키지는 법인등기부에 대표이사, 공동·각자대표, 대표권 있는 사내이사로 올라 있으면 신청할 수 없었습니다.</li>
    <li>직원 없이 부동산임대업만 하는 개인사업자는 두 공고 모두 예외 조건을 갖추면 신청할 수 있었습니다.</li>
  </ul>
  <p>2027년 통합공고에 중소벤처기업부의 예비창업패키지는 없습니다. 사업자등록 전이라면 2월 또는 3월에 공고될 예정인 <a href="/blog_detail/modoo-startup-3-2027-changes">모두의 창업</a>을 먼저 보세요. 예비창업자 사업을 노린다면 공고가 나오기 전에 사업자를 먼저 내지 않는 편이 안전합니다.</p>

  <h2>창업기업확인서는 미리 받아 두세요</h2>
  <p>2026년 초기창업패키지는 서류평가를 통과한 기업에 창업기업확인서 등 업력 증빙을 요구했고, <strong>발급에 약 3주</strong>가 걸리니 미리 준비하라고 안내했습니다. 서류 결과 발표 뒤에 신청하면 제출 기한을 넘길 수 있습니다.</p>
  <p>창업기업확인서는 중소벤처기업부 창업기업 확인 시스템에서 자가진단 후 신청합니다. 법인 전환이나 사업자 여러 개처럼 업력이 애매한 경우라면 이 확인 결과가 곧 답이 됩니다. 2026년 초기창업패키지 공고는 1월 23일에 나왔습니다. 확인서에 적힌 창업 기준 충족일도 모집공고일보다 늦지 않아야 했습니다. 연초 공고 전에 받아 두면 서류를 제때 낼 수 있습니다. 단, 이 확인서는 창업 7년 이내인 창업기업인지 확인하는 서류입니다. 3년 이내를 받는 사업은 공고일마다 업력을 다시 세어야 합니다.</p>

  <h2>신청 전에 적어 둘 세 가지</h2>
  <ol>
    <li><strong>업력 시작일:</strong> 개업연월일 또는 법인설립등기일. 포괄양수도 법인이면 개인사업자 개업일.</li>
    <li><strong>이전 사업자 이력:</strong> 지금 유지 중이거나 폐업한 사업자의 업종 코드와 폐업일.</li>
    <li><strong>공고의 기준일:</strong> 공고일 기준인지 마감일 기준인지, 그 날짜에서 3년·7년을 거꾸로 센 날.</li>
  </ol>
  <p>이 세 줄을 사업계획서 파일 첫 장에 메모해 두면 공고가 바뀔 때마다 자격을 다시 따지는 시간이 줄어듭니다.</p>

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
