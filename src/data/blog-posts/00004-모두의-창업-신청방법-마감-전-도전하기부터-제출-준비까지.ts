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
  modifiedDate: "2026.12.30",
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
    "2026년 모두의 창업 모집은 1기(5월 15일 마감), 사회혁신 소셜벤처 리그(8월 19일 마감), 2차(9월 17일 마감)까지 모두 끝났습니다. 2027년 창업지원사업 통합공고에 따르면 다음 참여자 모집공고는 2027년 2월 또는 3월에 나올 예정입니다.",
    "모두의 창업 신청방법은 1기 공고 기준으로 다섯 단계였습니다. 모두의 창업 플랫폼에 회원가입하고, 트랙 하나를 고르고, '도전하기'에서 도전신청서를 직접 입력하고, 운영기관을 고른 뒤, 본인인증을 거쳐 최종 제출하고 알림톡과 홈페이지로 접수를 확인합니다.",
    "신청서 외 별도 제출 서류는 없었고, 이미지 5장 이내와 30~60초 숏폼 URL은 선택이었습니다. 제출한 신청서는 마감 전까지 고쳐 다시 낼 수 있었지만, 모집이 끝나면 수정과 삭제가 막혔습니다.",
    "운영기관별 1라운드 선발 인원은 그 기관에 접수된 규모에 비례해 정해졌습니다. 기관은 가까운 곳보다 보육·선발 계획과 멘토 구성을 보고 고르는 편이 낫습니다.",
    "2차에서는 선발 규모가 1만 명으로 늘고, 다른 업종으로 창업하려는(이종창업) 기창업자의 업력 기준이 7년 이내로 넓어졌으며, 도전신청서에 역량·준비 과정 문항과 재도전자 개선·보완 항목이 생겼습니다. 멘토 3명 다면 심사와 AI 생성률·표절률 검증도 들어왔습니다.",
    "다음 모집 전에는 플랫폼 가입과 본인인증 수단을 미리 확인하고, 트랙과 신청 자격을 정하고, 도전신청서 답변을 직접 써 둔 초안과 운영기관 후보 두세 곳을 준비해 두세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <div class="dh-note"><p><strong>지난 공고 안내</strong><br>2026년 모두의 창업 모집은 모두 끝났습니다. 1기 통합 모집은 5월 15일 16시, 사회혁신 소셜벤처 리그는 8월 19일 18시, 2차 모집은 9월 17일 16시에 마감했습니다. <a href="${INTEGRATED_2027_URL}" target="_blank" rel="noopener noreferrer">2027년 창업지원사업 통합공고</a>에 따르면 다음 참여자 모집공고는 2027년 2월 또는 3월 예정이고, 접수 기간은 아직 나오지 않았습니다. 회차별 일정은 <a href="/blog_detail/modoo-startup-deadline-track-check">모두의 창업 마감일 정리</a>에서 볼 수 있습니다.</p></div>

  <p><strong>모두의 창업 신청방법</strong>은 2026년 1기 공고 기준으로 다섯 단계였습니다. 모두의 창업 플랫폼(modoo.or.kr)에 가입하고, 트랙 하나를 고르고, 도전신청서를 화면에 직접 입력하고, 운영기관을 고른 뒤, 본인인증으로 최종 제출하고 접수 결과를 확인합니다(<a href="${FIRST_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 통합 모집공고</a>). 사업계획서 파일을 올리는 방식이 아니고, 신청서 외 제출 서류도 없었습니다.</p>
  <p>절차 자체는 짧습니다. 막히는 곳은 트랙과 운영기관을 정하는 단계, 그리고 마감 당일 접속입니다. 아래는 다음 모집을 준비하는 예비창업자가 미리 알아 둘 순서와, 2차 모집에서 실제로 바뀐 점입니다.</p>

  <h2>접수 5단계 한눈에 보기</h2>
  <table>
    <thead>
      <tr>
        <th>단계</th>
        <th>할 일</th>
        <th>1기 공고에 적힌 조건</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1. 가입</td>
        <td>모두의 창업 플랫폼 회원가입</td>
        <td>간편로그인으로 가입, 최종 제출 때 본인인증</td>
      </tr>
      <tr>
        <td>2. 트랙 선택</td>
        <td>일반·기술 또는 로컬 중 하나</td>
        <td>지원 자격과 아이디어 성격에 맞는 트랙 하나만 신청</td>
      </tr>
      <tr>
        <td>3. 도전신청서</td>
        <td>'도전하기'에서 답변 직접 입력</td>
        <td>별도 서류 없음, 이미지 5장 이내·숏폼 30~60초 URL은 선택</td>
      </tr>
      <tr>
        <td>4. 운영기관 선택</td>
        <td>심사·보육을 맡을 기관 고르기</td>
        <td>기관별 보육·선발 계획과 멘토 구성을 보고 선택</td>
      </tr>
      <tr>
        <td>5. 제출과 확인</td>
        <td>본인인증 후 제출, 알림톡과 홈페이지 확인</td>
        <td>알림톡을 받아야 최종 접수, 마감 전까지 수정 재제출 가능</td>
      </tr>
    </tbody>
  </table>
  <p>1기 당시 작성 화면도 같은 흐름이었습니다. 로그인 후 '도전하기'를 누르면 분야 선택, 아이디어 작성, 멘토 기관 선택, 내용 확인 및 제출 순서로 넘어갔습니다. 화면 이름과 문항은 회차마다 바뀔 수 있으니 다음 공고의 안내를 기준으로 보세요.</p>

  <h2>1단계: 가입하고 본인인증 수단을 확인해 두기</h2>
  <p>신청은 모두의 창업 플랫폼에서만 받았습니다. 우편이나 방문 접수는 없었고, 회원가입은 간편로그인으로 할 수 있었습니다. 다만 <strong>본인인증까지 거쳐 최종 제출한 사람만 신청이 완료</strong>된다고 공고 첫머리에 적혀 있었습니다(<a href="${FIRST_NOTICE_PDF_URL}" target="_blank" rel="noopener noreferrer">공고문 PDF</a>).</p>
  <p>가입은 공고가 뜨자마자 해 두고, 본인 명의 휴대폰 인증이 되는지도 그때 확인해 두세요. 마감일에 처음 가입하다가 인증에서 막히면 고칠 시간이 없습니다.</p>

  <h2>2단계: 트랙은 하나만, 자격부터 맞추기</h2>
  <p>1기는 두 트랙으로 나눠 받았고, 도전자는 하나만 골라야 했습니다.</p>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>일반·기술 트랙</th>
        <th>로컬 트랙</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>전담기관</td>
        <td>창업진흥원</td>
        <td>소상공인시장진흥공단</td>
      </tr>
      <tr>
        <td>무엇을 보나</td>
        <td>아이디어·기술을 활용해 불편을 해소하고 새 가치를 만드는 창업</td>
        <td>지역 자원을 바탕으로 새 가치를 만드는 로컬 창업</td>
      </tr>
      <tr>
        <td>1기 신청 자격</td>
        <td>예비창업자, 또는 창업 3년 이내 대표 중 다른 업종으로 창업하려는(이종창업) 사람</td>
        <td>예비창업자만(공고일부터 선정일까지 본인 명의 사업자등록이 없어야 함)</td>
      </tr>
      <tr>
        <td>1기 선발 규모</td>
        <td>4,000명</td>
        <td>1,000명</td>
      </tr>
    </tbody>
  </table>
  <p>이미 사업자등록이 있으면 로컬 트랙은 1기 기준으로 신청할 수 없었습니다. 2차에서는 업력 7년 이내이고 다른 업종으로 창업하려는 기창업자도 로컬 트랙에 신청할 수 있었습니다(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>). 1기 일반·기술 트랙도 기존 사업과 같은 업종이면 대상이 아니었습니다. 예비창업패키지처럼 예비창업자 대상 사업화 지원을 수행 중인 사람도 신청 제외 대상이었습니다. 로컬 트랙은 음식점업, 주점업, 종합소매업 등 일부 업종 창업을 원칙적으로 제외했으니, 아이템이 여기에 걸리면 공고의 예외 문구를 먼저 읽어 보세요.</p>
  <p>두 트랙에 모두 낼 수 있는지 헷갈린다면 <a href="/blog_detail/modoo-startup-one-track-one-idea-rule">모두의 창업 중복신청 글</a>을 참고하세요.</p>

  <h2>3단계: 도전신청서는 화면에 직접 쓰기</h2>
  <p>도전신청서는 파일로 올리지 않고 '도전하기' 화면에 직접 입력해 제출했습니다. 공고에는 "신청서 외 별도 제출 서류 없음"이라고 적혀 있었고, 자격 확인 서류는 라운드 진출자에게만 따로 안내했습니다.</p>
  <ul>
    <li><strong>이미지:</strong> 아이디어 이해를 돕는 그림 5장 이내, jpg·png·gif 형식. 선택 사항.</li>
    <li><strong>숏폼:</strong> 30~60초 내외 영상을 URL로 첨부. 선택 사항.</li>
  </ul>
  <p>입력칸에 바로 쓰기보다 메모장이나 문서 파일에 답변을 먼저 써 두고 옮기는 편이 안전합니다. 접속이 끊겨도 내용이 남고, 마감 전에 고쳐 다시 낼 때도 비교하기 쉽습니다. 문항별로 무엇을 쓰면 되는지는 <a href="/blog_detail/modoo-startup-challenge-application-one-page">도전 신청서 작성 글</a>에 정리해 두었습니다.</p>

  <h2>4단계: 운영기관은 '어디서 보육받을지'로 고르기</h2>
  <p>도전신청서를 쓴 뒤에는 심사와 보육을 맡을 운영기관을 고릅니다. 1기 공고는 기관별 보육·선발 계획과 멘토 구성을 확인한 뒤 선택하라고 안내했고, 플랫폼의 AI 챗봇이 지역과 아이디어 정보를 바탕으로 기관 선택 가이드를 줬습니다.</p>
  <p>알아 둘 점이 하나 있습니다. 일반·기술 트랙의 1라운드 진출자는 <strong>운영기관별 접수 규모에 비례해 정한 인원</strong>만큼 뽑았습니다. 기관마다 신청자 수에 맞춰 자리가 나뉘었다는 뜻입니다. 그러니 경쟁률을 피해 기관을 고르기보다, 내 아이디어 분야를 잘 아는 멘토가 있고 보육받으러 다닐 수 있는 지역의 기관인지를 먼저 보세요. 선정되면 그 기관에서 멘토링을 받게 됩니다.</p>
  <p>접수 뒤 기관을 바꿀 수 있는지는 <a href="/blog_detail/modoo-startup-operating-organization-change">모두의 창업 운영기관 변경 글</a>에서 다뤘습니다.</p>

  <h2>5단계: 알림톡을 받아야 접수가 끝난 것</h2>
  <p>제출 버튼을 눌렀다고 끝이 아니었습니다. 1기 공고의 유의 사항은 이렇게 정리됩니다.</p>
  <ol>
    <li>온라인으로 제출한 뒤 <strong>접수 결과 알림톡을 받아야 최종 접수 완료</strong>입니다. 알림톡을 받은 뒤 홈페이지에서도 접수 결과를 확인하라고 했습니다.</li>
    <li>이미 낸 도전신청서는 <strong>마감 전까지 고쳐 다시 제출</strong>할 수 있었습니다.</li>
    <li>마감은 16시 정각이었고, 그 뒤로는 새 신청을 받지 않았습니다. 마감일에는 접속이 몰릴 수 있어 2~3일 전에 내라고 권했습니다.</li>
    <li>모집이 끝나면 낸 내용은 <strong>수정도 삭제도 할 수 없었습니다.</strong></li>
  </ol>
  <p>그래서 마감 사흘 전쯤 한 번 제출해 알림톡까지 받아 두고, 남은 기간에 답변을 다듬어 다시 내는 순서가 가장 덜 위험합니다.</p>

  <h2>2차 모집에서 바뀐 점</h2>
  <p>2차 모두의 창업은 2026년 8월 20일 9시부터 9월 17일 16시까지 같은 플랫폼에서 받았습니다. 접수 방식은 이어졌고, 자격과 신청서·심사 방식이 달라졌습니다(<a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">정책브리핑 2차 모집 안내</a>).</p>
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
        <td>다른 업종으로 창업하려는 기창업자</td>
        <td>업력 3년 이내</td>
        <td>업력 7년 이내, 단 전체 선발의 80% 내외는 예비창업자(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>)</td>
      </tr>
      <tr>
        <td>도전신청서</td>
        <td>아이디어 중심 문항</td>
        <td>역량과 창업 준비 과정을 쓰는 문항 추가, 재도전자는 개선·보완 사항 항목 신설</td>
      </tr>
      <tr>
        <td>이미지(선택)</td>
        <td>5장 이내</td>
        <td>10장 이내(<a href="${ROUND2_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2차 모집공고</a>)</td>
      </tr>
      <tr>
        <td>심사</td>
        <td>운영기관 책임멘토가 서면 평가</td>
        <td>멘토 3명이 함께 보는 다면 심사, AI 생성률·표절률 검증 도입</td>
      </tr>
      <tr>
        <td>보육기관</td>
        <td>-</td>
        <td>170여 개로 확대</td>
      </tr>
    </tbody>
  </table>
  <p>2차에는 9만 3천여 명이 신청해 9.3대 1의 경쟁률을 기록했고, 10월에 1라운드 진출자 1만 명이 뽑혔습니다(<a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 보도자료</a>). 정책브리핑 2차 모집 안내에 따르면 1기에는 6만 3천여 명이 도전했습니다. 다음 모집이 2차 방식을 이어갈지는 새 공고가 나와야 알 수 있습니다.</p>
  <p>AI 생성률 검증이 들어온 만큼, 생성형 AI로 뽑은 문장을 그대로 붙여 넣기보다 내 경험과 확인한 사실로 직접 고쳐 쓴 답변을 준비해 두세요.</p>

  <h2>다음 모집 공고가 뜨기 전에 해 둘 일</h2>
  <ul>
    <li><strong>자격 메모:</strong> 지금 내 명의 사업자등록이 있는지, 있다면 개업일과 업종 코드. 사업자가 있으면 업력과 업종 조건을 먼저 확인합니다.</li>
    <li><strong>트랙 결정:</strong> 아이디어가 지역 자원에 기대는지, 기술·서비스 구조에 기대는지 한 문장으로 적어 보기.</li>
    <li><strong>답변 초안:</strong> 아이디어 한 줄, 문제를 겪는 사람과 상황, 해결 방식, 첫 실행 계획, 내가 해 온 준비를 문서 파일로 먼저 써 두기.</li>
    <li><strong>운영기관 후보:</strong> 다닐 수 있는 지역에서 내 분야를 보육하는 기관 두세 곳.</li>
    <li><strong>확인 경로:</strong> <a href="${MSS_NOTICE_LIST_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부 사업공고</a>와 모두의 창업 플랫폼 공지.</li>
  </ul>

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
