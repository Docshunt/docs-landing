import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const EARLY_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065015&cbIdx=310";
const PRE_STARTUP_NOTICE_URL = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1066579&cbIdx=310";

export const post23 = {
  page: 3,
  index: 3,
  slug: "1763715641699x648859363769319400",
  sourceUrl: "https://docshunt.ai/blog_detail/1763715641699x648859363769319400",
  title: "사업계획서 문서 자동화, 양식마다 다시 쓰는 일은 어디까지 줄일 수 있을까요?",
  description:
    "지원사업마다 첨부 양식이 달라 같은 내용을 다시 옮겨 적는 일이 반복됩니다. 예비·초기 창업자가 양식이 바뀌어도 그대로 쓸 사업 기본 자료를 만들고, 사업계획서 문서 자동화로 줄일 수 있는 일과 직접 해야 할 일을 나누는 법을 정리했습니다.",
  seo: {
    mainKeyword: "사업계획서 문서 자동화",
    supportKeywords: ["반복 문서 작업", "사업계획서 재활용", "한글 HWPX 양식"],
    searchIntent: "여러 지원사업 양식에 사업계획서를 반복해서 옮겨 적는 시간을 줄이는 방법을 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2025.11.21",
  modifiedDate: "2026.11.20",
  verification: {
    date: "2026.11.20",
    note: "첨부 양식 규정은 2026년 초기창업패키지(일반형) 공고(제2026-38호) 첨부 공고문에서, 대리 작성과 표절 관련 제재는 2026년 예비창업패키지 수정 공고(제2026-207호) 첨부 공고문에서 확인했습니다. 두 공고 모두 2026년 접수가 끝났습니다. 독스헌트 기능 설명은 독스헌트 랜딩·요금제 페이지에 적힌 내용만 사용했습니다. 본문의 자료 예시는 설명을 위한 가상 예시입니다.",
    sources: [
      { label: "중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고", url: EARLY_NOTICE_URL },
      { label: "중소벤처기업부, 2026년 예비창업패키지 예비창업자 수정 모집공고(2차)", url: PRE_STARTUP_NOTICE_URL },
    ],
  },
  image: "/docshunt-assets/blog-covers/00023-business-plan-document-automation-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00023-business-plan-document-automation-hero.jpg",
  paragraphs: [
    "지원사업을 여러 곳에 준비하면 아이템 소개, 고객, 팀 경력처럼 같은 내용을 공고마다 다른 양식에 다시 옮겨 적게 됩니다. 2026년 초기창업패키지는 모집공고에 첨부된 양식이 아니면 평가에서 제외했기 때문에, 예전 파일을 그대로 낼 수도 없습니다.",
    "반복을 줄이려면 양식과 상관없이 쓰는 사업 기본 자료를 따로 만들어 두세요. 아이템 한 줄 정의, 첫 고객, 확인한 근거, 숫자와 출처, 팀 경력, 진행 현황을 날짜와 함께 한 파일에 모아둡니다.",
    "공고마다 바뀌는 것은 문항 순서와 분량, 평가항목의 강조점, 사업비 계획, 요구 증빙입니다. 문서 자동화는 기본 자료를 새 양식 구조로 옮기는 일을 줄여주지만, 이 부분의 판단은 창업자가 해야 합니다.",
    "예비창업패키지 공고는 사업계획서를 타인이 대신 작성해 제출하면 관련자 모두 처벌될 수 있다고 적었습니다. 자동화 도구는 내 자료를 정리하는 데 쓰고, 내용은 창업자 본인의 것이어야 합니다.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>지원사업을 두세 곳만 준비해도 아이템 소개, 고객, 팀 경력처럼 같은 내용을 양식마다 다시 옮겨 적게 됩니다.</strong> 목차 순서가 다르고 표 칸 크기가 다르니 복사해 붙여도 매번 손이 갑니다.</p>
  <p>예전 사업계획서 파일을 그대로 내는 방법도 통하지 않습니다. <a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 초기창업패키지(일반형) 공고</a>는 "모집공고에 첨부된 사업계획서 양식 활용(그 외 양식 제출 시 평가대상에서 제외)"이라고 적었습니다. 2026년 접수는 끝났지만, 공고마다 첨부 양식이 기준이라는 점은 다음 모집에서도 공고문으로 먼저 확인할 부분입니다.</p>
  <p>그래서 줄여야 할 것은 쓰는 일 전체가 아니라 같은 내용을 다시 옮기는 일입니다.</p>

  <h2>공고가 바뀌어도 그대로인 것과 바뀌는 것</h2>
  <table>
    <thead>
      <tr>
        <th>구분</th>
        <th>내용</th>
        <th>준비 방법</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>거의 그대로</strong></td>
        <td>아이템 한 줄 정의, 첫 고객, 확인한 고객 근거, 팀 경력, 시제품·진행 현황</td>
        <td>사업 기본 자료 한 파일에 모아두고 공고마다 꺼내 씁니다.</td>
      </tr>
      <tr>
        <td><strong>공고마다 바뀜</strong></td>
        <td>문항 순서와 분량, 평가항목의 강조점, 사업비 계획(비목·금액), 요구 증빙</td>
        <td>공고문과 첨부 양식을 읽고 그때 새로 판단합니다.</td>
      </tr>
    </tbody>
  </table>
  <p>예를 들어 2026년 초기창업패키지와 예비창업패키지는 평가항목 이름이 같았지만, 성장전략에서 초기는 수익모델과 차별성을, 예비는 시장진입 전략을 앞에 두었습니다. 같은 기본 자료라도 어느 내용을 앞세울지는 공고를 보고 정해야 합니다.</p>

  <h2>사업 기본 자료는 이렇게 만들어 두세요</h2>
  <p>양식과 상관없이 쓰는 파일 하나를 만들고, 항목마다 마지막으로 확인한 날짜를 붙여두세요. 아래는 설명을 위한 가상 예시입니다.</p>
  <div class="dh-note">
    <p><strong>사업 기본 자료 (가상 예시)</strong><br>
    아이템 한 줄: 1인 미용실용 예약·노쇼 관리 서비스<br>
    첫 고객: 직원 없이 혼자 운영하는 동네 미용실 원장<br>
    확인한 근거: 원장 8명 인터뷰 메모(2026.10), 예약 화면 시안 테스트 결과<br>
    숫자와 출처: 대상 미용실 수(출처·기준 연도), 월 이용료 가정(가정임을 표시)<br>
    팀: 대표 디자인 경력, 개발 담당 채용 계획<br>
    진행 현황: 노코드 시안 완성, 결제 기능 미개발</p>
  </div>
  <p>숫자 옆에 출처와 기준 연도를, 가정에는 "가정"이라고 적어두면 다른 공고에 옮길 때 다시 찾을 일이 줄어듭니다. 날짜가 오래된 항목은 옮기기 전에 새로 확인하세요.</p>

  <h2>문서 자동화가 줄여주는 일과 직접 해야 할 일</h2>
  <p>문서 자동화 도구가 잘하는 일은 이미 있는 자료를 새 양식의 문항 순서와 표 구조에 맞춰 옮기는 일입니다. 한글 양식의 칸을 맞추고, 같은 내용을 분량에 맞게 줄이거나 늘리는 작업도 여기에 들어갑니다.</p>
  <p>반대로 아래는 도구가 대신할 수 없습니다.</p>
  <ul>
    <li>고객을 만나 확인한 근거 자체</li>
    <li>이번 공고에서 어떤 내용을 앞세울지에 대한 판단</li>
    <li>사업비를 어떤 비목에 얼마나 쓸지에 대한 결정</li>
    <li>초안에 들어간 숫자와 사실이 맞는지 마지막 확인</li>
  </ul>
  <p><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 수정 공고</a>는 사업계획서를 타인이 대신 작성해 제출하면 작성자와 신청자 등 관련자 전원이 사기 또는 업무방해죄 등으로 처벌될 수 있다고 적었습니다. 다른 사람의 계획서를 모방·표절하거나 도용한 경우의 제재도 함께 적혀 있습니다. 자동화는 내 자료를 정리하는 데 쓰고, 계획서의 내용은 창업자 본인이 확인하고 책임질 수 있어야 합니다.</p>

  <h2>파일 형식도 미리 확인하세요</h2>
  <p>2026년 초기창업패키지 공고문은 중소벤처기업부 게시판에 한글(HWPX) 파일로 올라왔습니다. 받은 양식이 한글 파일이라면 쓰는 편집 도구에서 열리는지 먼저 확인하세요. HWP라서 편집 도구에서 열리지 않는다면 <a href="/how_to_convert_hwpx">HWP를 HWPX로 변환하는 방법</a>을 참고하세요.</p>

  <div class="dh-cta">
    <p>사업 기본 자료를 만들었다면 독스헌트에서 공고문과 양식을 올려 문항별 초안으로 옮겨 보세요. 정리한 아이템·고객 정보는 사업 메모리에 남아 다음 공고에서도 다시 쓸 수 있고, Pro 이상 플랜에서는 한글(HWPX) 파일로 내보낼 수 있습니다.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=business-plan-document-automation&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트로 양식 맞춤 초안 만들기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${EARLY_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 초기창업패키지(일반형) 창업기업 모집공고</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">중소벤처기업부, 2026년 예비창업패키지 예비창업자 수정 모집공고(2차)</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
