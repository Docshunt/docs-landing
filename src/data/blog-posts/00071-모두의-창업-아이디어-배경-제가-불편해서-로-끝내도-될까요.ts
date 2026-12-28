import { FORM_DRAFT_NOTE, MODOO_APPLICATION_FORM_URL } from "@/data/app-forms";

import type { BlogPost } from "./types";

const MODOO2_RECRUIT_URL = "https://www.korea.kr/news/policyNewsView.do?newsId=148970279";
const MODOO2_ROUND1_URL = "https://www.korea.kr/briefing/pressReleaseView.do?newsId=156785521";

const MODOO_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066642&cbIdx=310&parentSeq=1066642";
const YASU_APPLICATION_URL = "https://www.yasu.ac.kr/kor/CMS/Board/Board.do?board_seq=241546&mCode=MN133&mgr_seq=6&mode=view";

export const post71 = {
  page: 1,
  index: 1,
  slug: "modoo-startup-idea-background-story",
  sourceUrl: "https://docshunt.ai/blog_detail/modoo-startup-idea-background-story",
  title: "모두의 창업 아이디어 배경, ‘제가 불편해서’로 끝내도 될까요?",
  titleLines: ["모두의 창업", "아이디어 배경,", "‘제가 불편해서’ 다음은?"],
  description:
    "모두의 창업 아이디어 배경은 도전신청서에서 문제를 발견한 장면, 반복을 확인한 근거, 다음 질문을 차례로 잇는 항목입니다. 실제 경험이 없을 때도 관찰과 기록을 꾸며내지 않고 쓰는 방법을 정리했습니다.",
  seo: {
    mainKeyword: "모두의 창업 아이디어 배경",
    supportKeywords: ["아이디어를 떠올린 배경 이야기", "모두의 창업 도전신청서", "창업 아이디어 문제인식"],
    searchIntent: "모두의 창업 도전신청서의 아이디어 배경 질문에 실제 경험과 문제 근거를 어떻게 써야 하는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.09",
  modifiedDate: "2026.11.23",
  verification: {
    date: "2026.11.23",
    note: "2026년 모두의 창업 1기 통합 모집공고의 온라인 도전신청서 방식과 용인예술과학대학교 창업교육센터가 안내한 당시 작성 항목을 확인했습니다. 1기 접수는 종료됐으며 차기 모집에서는 실제 입력 질문과 글자 수를 다시 확인해야 합니다. 2026년 11월 23일 정책브리핑의 2차 모집 안내(2026.8.19)와 1라운드 진출자 선발 보도자료(2026.10.16)로 2차 진행 상황을 추가했습니다.",
    sources: [
      { label: "중소벤처기업부, 모두의 창업 프로젝트 1기 통합 모집공고", url: MODOO_NOTICE_URL },
      { label: "용인예술과학대학교 창업교육센터, 모두의 창업 작성 항목 안내", url: YASU_APPLICATION_URL },
      { label: "대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집", url: MODOO2_RECRUIT_URL },
      { label: "대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발", url: MODOO2_ROUND1_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00071-modoo-startup-idea-background-story-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00071-modoo-startup-idea-background-story-hero.jpg",
  paragraphs: [
    "모두의 창업 아이디어 배경을 ‘제가 불편해서 생각했습니다’로 끝내면 문제를 발견한 장면과 다른 사람에게도 같은 일이 반복되는지 드러나지 않습니다.",
    "2026년 1기 도전신청서 안내 당시에는 아이디어 소개와 별도로 아이디어를 떠올린 배경 이야기가 포함돼 있었습니다. 배경 문항에서는 제품 설명을 반복하기보다 문제를 처음 발견하고 확인한 과정을 적는 편이 자연스럽습니다.",
    "직접 겪지 않은 경험을 꾸미지 말고 관찰, 인터뷰, 주문·문의 기록처럼 실제로 확인한 출발점을 밝히세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>“제가 불편해서 이 아이디어를 떠올렸습니다.”</strong> 시작 문장으로는 괜찮지만 여기서 끝나면 왜 사업으로 풀어야 하는 문제가 됐는지 알기 어렵습니다. 어떤 장면에서 불편을 봤고, 다른 사람에게도 반복되는지 무엇으로 확인했는지가 이어져야 합니다.</p>
  <div class="dh-note"><p><strong>2026년 11월 업데이트</strong><br>이 글은 2026년 1기 공고와 FAQ를 기준으로 썼습니다. 이후 2차 모두의 창업은 2026년 8월 20일부터 9월 17일까지 <a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">모집</a>했고, 10월 15일 <a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">1라운드 진출자 1만 명</a>(일반·기술 8천 명, 로컬 2천 명)을 선발했습니다. 2차 진출자라면 2차 공고와 운영기관 안내를 최종 기준으로 확인하세요.</p></div>
  <p><a href="${YASU_APPLICATION_URL}" target="_blank" rel="noopener noreferrer">용인예술과학대학교 창업교육센터의 2026년 모두의 창업 작성 항목 안내</a>에는 아이디어 한 줄 소개와 별도로 <strong>‘아이디어를 떠올린 배경 이야기’</strong>가 포함돼 있었습니다. 배경 문항에서는 제품 기능을 반복하기보다 문제를 발견한 출발점과 확인 과정을 적는 편이 자연스럽습니다.</p>

  <h2>불편했다는 감정 뒤에 장면이 필요합니다</h2>
  <div class="dh-note">
    <p><strong>고치기 전</strong><br>기존 예약 서비스가 불편해서 더 편리한 앱을 만들고 싶었습니다.</p>
  </div>
  <p>무엇이 불편했는지, 누구에게 언제 생기는지, 현재는 어떻게 버티는지가 없습니다. “더 편리한 앱”도 해결책의 방향만 말할 뿐 문제를 보여주지 못합니다.</p>
  <p>불편을 느낀 순간을 시간·장소·행동으로 다시 적어보세요. “화면이 복잡했다”처럼 평가만 남기지 말고, 예약을 취소할 때 어떤 도구를 오가며 무슨 작업을 반복했는지 구체적으로 적어보세요.</p>

  <h2>한 장면에서 반복 문제로 넘어가세요</h2>
  <p>아래는 구조를 설명하기 위한 가상 예시입니다. 실제 신청서에는 본인이 직접 겪거나 확인한 일만 써야 합니다.</p>
  <div class="dh-note">
    <p><strong>고친 뒤 가상 예시</strong></p>
    <p>가족이 운영하는 1인 미용실에서 예약 취소가 생길 때마다 종이 장부와 메신저 대화를 함께 고치는 모습을 봤습니다. 일주일 동안 취소와 시간 변경이 생긴 순간을 기록해보니 같은 고객 정보가 두 곳에서 다르게 남는 일이 반복됐습니다. 이후 인근 매장 운영자에게 현재 방식을 물어보고, 작은 매장이 별도 관리 도구를 쓰지 않는 이유부터 확인하기로 했습니다.</p>
  </div>
  <p>이 문장에는 관찰한 장면, 반복을 확인한 기록, 아직 모르는 점을 확인할 다음 행동이 나뉘어 있습니다. 앱 기능을 길게 설명하지 않아도 왜 질문을 시작했는지 이해할 수 있습니다.</p>

  <h2>배경 이야기와 고객 문제 문항을 섞지 마세요</h2>
  <p>2026년 당시 작성 항목 안내에는 배경 이야기 뒤에 “아이디어가 누구의 어떤 문제를 해결하는지”를 설명하는 문항도 따로 있었습니다. 두 답변을 같은 내용으로 채우면 제한된 분량을 반복하게 됩니다.</p>
  <ul>
    <li><strong>배경 이야기:</strong> 문제를 처음 발견한 장면과 확인 과정</li>
    <li><strong>고객 문제:</strong> 누가, 어떤 상황에서, 얼마나 자주 겪는지</li>
    <li><strong>실현 계획:</strong> 무엇을 만들어 어떤 순서로 시험할지</li>
  </ul>
  <p>배경에서는 시간의 흐름을 보여주고, 고객 문제에서는 대상과 현재 대안을 좁혀보세요. 실현 계획은 그다음에 나와야 제품 설명이 앞 문장을 덮지 않습니다.</p>

  <h2>직접 겪지 않았다면 꾸며내지 마세요</h2>
  <p>창업자의 극적인 개인 경험이 반드시 필요한 것은 아닙니다. 고객 상담에서 반복해서 들은 질문, 주문 취소 기록, 현장 관찰, 공개 민원처럼 실제로 확인한 출발점이 있다면 그것을 밝혀 쓰면 됩니다.</p>
  <p>“제가 직접 겪었습니다”라고 바꾸거나 가상의 인터뷰 숫자를 사실처럼 적으면 이후 문항의 근거까지 흔들립니다. 관찰한 사실, 그 사실에 대한 해석, 앞으로 확인할 계획을 문장 안에서 구분하세요.</p>

  <h2>새 모집에서는 질문을 다시 확인하세요</h2>
  <p><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 1기 통합 모집공고</a>는 모두의 창업 플랫폼에서 도전신청서를 직접 입력하는 방식이었고, 해당 접수는 종료됐습니다. 다음 모집의 질문, 글자 수, 선택 자료는 달라질 수 있으므로 실제 작성 화면과 새 공고를 최종 기준으로 확인해야 합니다.</p>
  <p><strong class="dh-emphasis">관찰한 장면, 반복을 확인한 기록, 다음에 물어볼 질문이 한 단락 안에서 순서대로 이어져야 합니다.</strong></p>

  <div class="dh-cta">
    <p class="dh-cta-lead">쓸 내용을 정했다면, AI로 신청서 초안을 써 보세요.</p>
    <a class="dh-cta-button" href="${MODOO_APPLICATION_FORM_URL}&amp;utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=modoo-startup-idea-background-story&amp;utm_content=blog_form_cta" target="_blank" rel="noopener noreferrer">지난 공고 양식으로 신청서 써 보기</a>
    <p class="guide-cta-note">${FORM_DRAFT_NOTE}</p>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${MODOO_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 모두의 창업 프로젝트 1기 통합 모집공고</a></li>
      <li><a href="${YASU_APPLICATION_URL}" target="_blank" rel="noopener noreferrer">용인예술과학대학교 창업교육센터, 모두의 창업 작성 항목 안내</a></li>
      <li><a href="${MODOO2_RECRUIT_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 아이디어 있으면 누구나 도전…내달 17일까지 '모두의 창업' 2차 모집 (2026.11.23 확인)</a></li>
      <li><a href="${MODOO2_ROUND1_URL}" target="_blank" rel="noopener noreferrer">대한민국 정책브리핑, 2차 '모두의 창업' 1라운드 진출자 선발 (2026.11.23 확인)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
