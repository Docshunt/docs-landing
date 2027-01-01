import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const FIRST_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066642&cbIdx=310&parentSeq=1066642";
const FIRST_NOTICE_PDF_URL =
  "https://mss.go.kr/common/board/Download.do?bcIdx=1066642&cbIdx=310&streFileNm=b1db7f65-7bee-461b-861a-168c81873553.pdf";
const MODOO2_RECRUIT_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148970279";
const MODOO2_ROUND1_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156785521";
const MSS_NOTICE_LIST_URL = "https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=310";
const ROUND2_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1070586&cbIdx=310";
const INTEGRATED_2027_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073556";

export const post04 = {
  page: 1,
  index: 4,
  slug: "1778551083864x517902503675335550",
  sourceUrl: "https://docshunt.ai/blog_detail/1778551083864x517902503675335550",
  title: "모두의 창업 신청방법, 다음 모집 전에 익혀 둘 접수 5단계",
  titleLines: ["모두의 창업 신청방법,", "다음 모집 전에 익혀 둘", "접수 5단계"],
  titleLineBreaks: "always",
  description:
    "[지난 공고] 2026년 모두의 창업 모집은 모두 끝났고, 다음 모집공고는 2027년 2월 또는 3월 예정입니다. 모두의 창업 신청방법을 1기 공고 기준으로 회원가입부터 접수 확인까지 5단계로 정리하고 2차에서 바뀐 점을 더했습니다.",
  seo: {
    mainKeyword: "모두의 창업 신청방법",
    supportKeywords: ["모두의 창업 신청", "모두의창업 신청하는방법", "모두의 창업 도전신청서", "모두의 창업 운영기관 선택"],
    searchIntent:
      "다음 모두의 창업 모집에 신청하려는 예비창업자가 플랫폼 가입부터 트랙 선택, 도전신청서 작성, 운영기관 선택, 최종 제출 확인까지 신청 절차와 2차에서 바뀐 점을 미리 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.05.12",
  modifiedDate: "2027.01.01",
  verification: {
    date: "2026.12.30",
    note: "신청 절차(플랫폼 회원가입과 본인인증, 트랙 하나 선택, '도전하기'에서 도전신청서 직접 입력, 이미지·숏폼 선택 제출, 운영기관 선택, 알림톡과 홈페이지 접수 확인, 마감 전 수정 재제출)와 트랙별 신청 자격은 2026년 11월 23일 중소벤처기업부 「모두의 창업 프로젝트」 통합 모집공고(제2026-208호) 첨부 PDF 원문으로 확인했습니다. 2차 모집 기간과 바뀐 점은 2026년 8월 19일 정책브리핑 기사로, 2차 신청 인원과 1라운드 선발 결과는 2026년 10월 16일 중소벤처기업부 보도자료로 확인했습니다. 2차의 예비창업자 80% 내외 선정 비율은 2차 통합 모집공고(제2026-511호) 2쪽, 두 트랙의 기창업자 업력 기준은 3쪽과 6쪽, 이미지 10장 이내는 9쪽에서 확인했습니다. 2026년 12월 30일 중소벤처기업부 사업공고 목록에 새 모두의 창업 참여자 모집공고는 없었습니다. 다음 모집공고 예정 시기(2027년 2월 또는 3월)는 2027년 창업지원사업 통합공고(제2026-693호) 5쪽에서 같은 날 확인했습니다. 1기 작성 화면의 단계 이름은 2026년 5월 이 글을 처음 쓸 때 기록한 화면 기준이며, 다음 모집에서는 바뀔 수 있습니다. 이 글은 2026년 5월 12일 1기 신청 안내로 처음 쓰고 11월 23일 다음 모집 준비용 신청 절차 가이드로 다시 썼으며, 12월 30일에는 다음 모집 시기를 고치고 2차 로컬 트랙 자격과 이미지 장수를 더했습니다.",
    sources: [
      { label: "중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고(제2026-208호)", url: FIRST_NOTICE_URL },
      { label: "중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고 첨부 PDF", url: FIRST_NOTICE_PDF_URL },
      { label: "대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집", url: MODOO2_RECRUIT_URL },
      { label: "중소벤처기업부, 2차 '모두의 창업' 1라운드 진출자 선발", url: MODOO2_ROUND1_URL },
      { label: "중소벤처기업부, 사업공고 목록", url: MSS_NOTICE_LIST_URL },
      { label: "중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호)", url: ROUND2_NOTICE_URL },
      { label: "중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호)", url: INTEGRATED_2027_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00004-modoo-startup-application-five-steps-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00004-modoo-startup-application-five-steps-hero.jpg",
  paragraphs: [
    "2026년 모두의 창업 모집은 1기(5월 15일), 사회혁신 소셜벤처 리그(8월 19일), 2차(9월 17일)까지 모두 끝났습니다. 2027년 창업지원사업 통합공고 기준 다음 참여자 모집공고는 2027년 2월 또는 3월 예정입니다.",
    "모두의 창업 신청방법은 1기 공고 기준 5단계였습니다. 플랫폼(modoo.or.kr) 가입, 트랙 하나 선택, '도전하기'에서 도전신청서 직접 입력, 운영기관 선택, 본인인증 후 최종 제출과 알림톡·홈페이지 확인 순입니다.",
    "신청서 외 별도 서류는 없었고 이미지와 30~60초 숏폼 URL은 선택이었습니다. 마감 전까지 수정 재제출할 수 있었지만 마감 후에는 수정·삭제가 막혔습니다.",
    "2차에서는 선발 규모가 1만 명으로 늘고 이종창업 기창업자 업력 기준이 7년 이내(전체 80% 내외 예비창업자)로 넓어졌습니다. 역량·준비 과정 문항, 재도전자 개선 항목, 멘토 3명 다면 심사와 AI 생성률·표절률 검증도 들어왔습니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <div class="dh-note">
    <p><strong>지난 공고 안내</strong><br>2026년 모두의 창업 모집은 모두 끝났습니다. 1기 통합 모집은 5월 15일 16시, 사회혁신 소셜벤처 리그는 8월 19일 18시, 2차 모집은 9월 17일 16시에 마감했습니다.</p>
    <p><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 창업지원사업 통합공고</a>에 따르면 다음 참여자 모집공고는 2027년 2월 또는 3월 예정이며 접수 기간은 미정입니다. 회차별 일정은 <a href="/blog_detail/modoo-startup-deadline-track-check">모두의 창업 마감일 정리</a>에서 확인하세요.</p>
  </div>

  <p><strong>모두의 창업 신청방법</strong>은 2026년 1기 공고 기준 다섯 단계였습니다(<a href="${FIRST_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 통합 모집공고</a>).</p>
  <p>모두의 창업 플랫폼(modoo.or.kr) 가입, 트랙 선택, 도전신청서 직접 입력, 운영기관 선택, 본인인증 후 제출과 접수 확인 순서입니다.</p>
  <p>사업계획서 파일을 올리지 않고 신청서 외 별도 서류도 없었습니다. 1기 작성 화면도 '도전하기' 이후 분야 선택, 아이디어 작성, 멘토 기관 선택, 내용 확인 및 제출 순으로 이어졌습니다.</p>

  <h2>1단계: 가입하고 본인인증부터 확인하기</h2>
  <p>신청은 모두의 창업 플랫폼에서만 받았습니다. 우편이나 방문 접수는 없었고 간편로그인으로 가입할 수 있었습니다.</p>
  <p>다만 <strong>본인인증까지 거쳐 최종 제출해야 신청이 완료</strong>됩니다(<a href="${FIRST_NOTICE_PDF_URL}" target="_blank" rel="noopener noreferrer">공고문 PDF</a>).</p>
  <p>공고가 뜨면 바로 가입해 본인 명의 휴대폰 인증이 되는지 확인해 두세요. 마감 당일에 인증에서 막히면 고칠 시간이 없습니다.</p>

  <h2>2단계: 트랙은 하나만 고르고 자격 맞추기</h2>
  <p>도전자는 일반·기술 트랙과 로컬 트랙 중 하나만 골라 신청할 수 있었습니다.</p>

  <h3>일반·기술 트랙(창업진흥원)</h3>
  <p>아이디어와 기술로 불편을 줄이고 새 가치를 만드는 창업이 대상입니다. 1기 선발 규모는 4,000명이었습니다.</p>
  <p>1기 기준 예비창업자, 또는 창업 3년 이내 대표 중 다른 업종으로 창업하려는(이종창업) 사람이 신청할 수 있었습니다. 기존 사업과 같은 업종은 제외됐습니다.</p>

  <h3>로컬 트랙(소상공인시장진흥공단)</h3>
  <p>지역 자원을 바탕으로 새 가치를 만드는 로컬 창업이 대상이며 1기 선발 규모는 1,000명이었습니다.</p>
  <p>1기에는 공고일부터 선정일까지 본인 명의 사업자등록이 없는 예비창업자만 받았습니다. 2차에서는 업력 7년 이내 이종창업 기창업자도 로컬 트랙에 신청할 수 있게 넓어졌습니다(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>).</p>
  <p>예비창업패키지처럼 예비창업자 대상 사업화 지원을 수행 중인 사람은 제외 대상이었습니다. 로컬 트랙은 음식점업·주점업·종합소매업 등 일부 업종도 원칙적으로 제외했으니 예외 문구를 먼저 확인하세요.</p>
  <p>중복 신청 기준은 <a href="/blog_detail/modoo-startup-one-track-one-idea-rule">모두의 창업 중복신청 글</a>에 따로 정리해 두었습니다.</p>

  <h2>3단계: 도전신청서를 화면에 직접 입력하기</h2>
  <p>도전신청서는 파일 업로드 없이 '도전하기' 화면에 직접 입력해 냈습니다. 자격 확인 서류는 라운드 진출자에게만 따로 안내했습니다.</p>
  <p>1기 기준 아이디어 이해를 돕는 이미지 5장 이내(jpg·png·gif)와 30~60초 숏폼 URL은 선택 첨부였습니다.</p>
  <p>웹 입력칸에 바로 쓰지 말고 문서 파일에 먼저 써 둔 뒤 옮기세요. 접속이 끊겨도 안전하고, 마감 전 수정 재제출 때도 비교하기 쉽습니다.</p>
  <p>문항별 작성 요령은 <a href="/blog_detail/modoo-startup-challenge-application-one-page">도전 신청서 작성 글</a>에서 확인하세요.</p>

  <h2>4단계: 운영기관은 보육과 멘토를 보고 고르기</h2>
  <p>도전신청서를 쓴 뒤에는 심사와 보육을 맡을 운영기관을 고릅니다. 1기 공고는 기관별 보육·선발 계획과 멘토 구성을 확인하라고 안내했고, 플랫폼 AI 챗봇도 추천을 도왔습니다.</p>
  <p>일반·기술 트랙 1라운드 진출자는 <strong>운영기관별 접수 규모에 비례해 정한 인원</strong>만큼 뽑았습니다.</p>
  <p>경쟁률을 피해 고르기보다 내 분야를 잘 아는 멘토가 있고 보육받으러 다닐 수 있는 지역의 기관을 고르는 편이 낫습니다. 접수 뒤 기관 변경 여부는 <a href="/blog_detail/modoo-startup-operating-organization-change">모두의 창업 운영기관 변경 글</a>을 참고하세요.</p>

  <h2>5단계: 알림톡을 받아야 접수가 끝납니다</h2>
  <p>제출 버튼을 누른 뒤 <strong>접수 결과 알림톡을 받아야 최종 접수 완료</strong>입니다. 알림톡 수신 뒤 홈페이지에서도 결과를 확인하세요.</p>
  <p>마감은 16시 정각이었고 그 뒤로는 새 신청을 받지 않았습니다. 마감 전까지는 고쳐 다시 낼 수 있지만, 모집이 끝나면 수정과 삭제가 모두 막혔습니다.</p>
  <p>공고가 권한 대로 마감 2~3일 전쯤 먼저 제출해 알림톡까지 받아 두고, 남은 기간에 답변을 다듬어 다시 내는 편이 안전합니다.</p>

  <h2>2차 모집에서 바뀐 점</h2>
  <p>2차 모집은 2026년 8월 20일 9시부터 9월 17일 16시까지 같은 플랫폼에서 진행됐습니다(<a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">정책브리핑 2차 모집 안내</a>).</p>
  <table>
    <thead>
      <tr>
        <th>항목</th>
        <th>1기</th>
        <th>2차</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>선발 규모</td>
        <td>5,000명(일반·기술 4,000 / 로컬 1,000)</td>
        <td>1만 명(일반·기술 8,000 / 로컬 2,000)</td>
      </tr>
      <tr>
        <td>이종창업 기창업자</td>
        <td>업력 3년 이내(일반·기술 트랙 한정, 로컬은 예비창업자만)</td>
        <td>업력 7년 이내, 단 전체 선발의 80% 내외는 예비창업자(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>)</td>
      </tr>
      <tr>
        <td>도전신청서</td>
        <td>아이디어 중심 문항</td>
        <td>역량·창업 준비 과정 문항 추가, 재도전자 개선·보완 항목 신설</td>
      </tr>
      <tr>
        <td>이미지(선택)</td>
        <td>5장 이내</td>
        <td>10장 이내(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>)</td>
      </tr>
      <tr>
        <td>심사</td>
        <td>운영기관 책임멘토 서면 평가</td>
        <td>멘토 3명 다면 심사, AI 생성률·표절률 검증 도입</td>
      </tr>
      <tr>
        <td>보육기관</td>
        <td>-</td>
        <td>170여 개로 확대</td>
      </tr>
    </tbody>
  </table>
  <p>1기에는 6만 3천여 명이 도전했고, 2차에는 9만 3천여 명이 신청해 9.3대 1의 경쟁률을 기록한 뒤 10월에 1만 명이 선발됐습니다(<a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료</a>).</p>
  <p>AI 생성률 검증이 들어온 만큼 생성형 AI 문장을 그대로 붙여 넣지 말고, 내 경험과 확인한 사실로 직접 고쳐 쓴 답변을 준비하세요.</p>

  <h2>다음 모집 전에 미리 해 둘 일</h2>
  <ul>
    <li>본인 명의 사업자등록 여부와 개업일·업종 코드를 먼저 메모해 두기</li>
    <li>아이디어가 지역 자원 기반인지, 기술·서비스 기반인지 한 문장으로 적어 트랙 정하기</li>
    <li>아이디어 한 줄, 고객의 불편, 해결 방식, 첫 실행 계획, 준비 과정을 문서에 초안으로 써 두기</li>
    <li>다닐 수 있는 지역에서 내 분야를 보육하는 운영기관 후보 두세 곳 추려 두기</li>
    <li><a href="${MSS_NOTICE_LIST_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 사업공고</a>와 모두의 창업 플랫폼 공지 확인하기</li>
  </ul>
  <p>다음 회차의 화면 이름과 세부 문항은 새 공고문에 따라 바뀔 수 있으니 공고가 뜨면 원문을 다시 확인하세요.</p>

  <div class="dh-cta">
    <p class="dh-cta-lead">다음 모집이 열리기 전에, 신청서 초안부터 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=1778551083864x517902503675335550&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${FIRST_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고(제2026-208호) (2026.3.26, 2026.11.23 확인)</a></li>
      <li><a href="${FIRST_NOTICE_PDF_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 「모두의 창업 프로젝트」 통합 모집공고 첨부 PDF (2026.11.23 확인)</a></li>
      <li><a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집 (2026.8.19, 2026.12.30 확인)</a></li>
      <li><a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2차 '모두의 창업' 1라운드 진출자 선발 (2026.10.16, 2026.12.30 확인)</a></li>
      <li><a href="${MSS_NOTICE_LIST_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 사업공고 목록 (2026.12.30 확인)</a></li>
      <li><a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 모두의 창업 2차 통합 모집공고(제2026-511호) 2~3쪽, 6쪽, 9쪽 (2026.12.30 확인)</a></li>
      <li><a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2027년 중앙부처 및 지방정부 창업지원사업 통합공고(제2026-693호) 5쪽 (2026.12.24, 2026.12.30 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
