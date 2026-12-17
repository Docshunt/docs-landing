import { APP_URL } from "@/seo/metadata";

import type { BlogPost } from "./types";

const OPENAI_DATA_CONTROLS_URL = "https://help.openai.com/en/articles/7730893-temporary-chat";
const OPENAI_RETENTION_URL = "https://help.openai.com/en/articles/8983778-chat-and-file-retention-policies-in-chatgpt";
const GEMINI_PRIVACY_URL = "https://support.google.com/gemini/answer/13594961?hl=ko";
const PIPC_GENAI_CHECK_URL = "https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS212&mCode=C040030000&nttId=12257";
const PRE_STARTUP_NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176458";

export const post74 = {
  page: 1,
  index: 1,
  slug: "business-plan-ai-file-privacy-checklist",
  sourceUrl: "https://docshunt.ai/blog_detail/business-plan-ai-file-privacy-checklist",
  title: "사업계획서 AI 개인정보, 임시 채팅도 바로 지워지지 않습니다",
  titleLines: ["사업계획서 AI 개인정보,", "임시 채팅도 바로", "지워지지 않습니다"],
  titleLineBreaks: "always",
  description:
    "사업계획서 AI 개인정보 정리는 원본 대신 사본에서 시작합니다. 예비창업패키지 양식이 가리라는 정보와 고객·거래처 정보를 먼저 빼고, ChatGPT와 Gemini의 학습 끄기·임시 채팅·삭제가 실제로 지우는 범위를 공식 안내로 비교했습니다.",
  seo: {
    mainKeyword: "사업계획서 AI 개인정보",
    supportKeywords: ["사업계획서 AI", "챗GPT 임시채팅", "챗GPT 기록 삭제", "AI 개인정보"],
    searchIntent:
      "사업계획서를 ChatGPT나 Gemini 같은 생성형 AI에 올리기 전에 무엇을 지워야 하고, 학습 끄기·임시 채팅·삭제가 실제로 무엇을 막는지 알고 싶다.",
  },
  author: "독스헌트 마케팅팀",
  date: "2026.08.11",
  modifiedDate: "2026.12.17",
  verification: {
    date: "2026.12.17",
    note: "OpenAI의 Data controls·채팅과 파일 보존 안내, Google Gemini 앱 개인 정보 보호 허브(2026년 12월 14일 업데이트), 개인정보보호위원회 카드뉴스(2026년 7월 9일), 2026년 예비창업패키지 수정 공고(제2026-207호) [별첨 1] 사업계획서 양식을 2026년 12월 17일 확인했습니다. 본문은 개인용 계정의 공개 안내 기준이며 회사·학교 계정은 조직 계약과 관리자 설정이 따로 적용됩니다. 팀 구성 문단은 독스헌트가 만든 가상 예시입니다.",
    sources: [
      { label: "OpenAI, Data controls in ChatGPT", url: OPENAI_DATA_CONTROLS_URL },
      { label: "OpenAI, Chat and file retention in ChatGPT", url: OPENAI_RETENTION_URL },
      { label: "Google, Gemini 앱 개인 정보 보호 허브", url: GEMINI_PRIVACY_URL },
      { label: "개인정보보호위원회, AI는 똑똑하게, 개인정보는 안전하게!(2026.7.9)", url: PIPC_GENAI_CHECK_URL },
      {
        label: "K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) [별첨 1] 사업계획서 양식",
        url: PRE_STARTUP_NOTICE_URL,
      },
    ],
  },
  image: "/docshunt-assets/blog-covers/00074-business-plan-ai-privacy-temporary-chat-list.jpg",
  heroImage: "/docshunt-assets/blog-covers/00074-business-plan-ai-privacy-temporary-chat-hero.jpg",
  paragraphs: [
    "사업계획서를 AI에 올리기 전에는 원본 대신 사본을 만들고, 그 사본에서 이름·생년월일·학교·직장명과 고객·거래처 정보를 빼야 합니다. 학습 끄기나 임시 채팅은 이 작업을 대신하지 못합니다.",
    "2026년 예비창업패키지 사업계획서 양식은 대표자·직원의 성명, 성별, 생년월일, 대학교(원)명과 소재지, 직장명처럼 개인을 유추할 수 있는 정보를 빼거나 ○, * 로 가리라고 지시합니다. 제출본을 이 기준으로 먼저 정리하면 AI에 보낼 사본도 함께 준비됩니다.",
    "ChatGPT 임시 채팅은 안전 목적으로 최대 30일 보관될 수 있고, 삭제한 대화는 30일 안에 영구 삭제가 예약됩니다. Gemini는 임시 채팅과 기록을 끈 상태의 채팅을 계정에 약 2개월 보관하고, 검토를 거친 채팅은 삭제해도 최대 3년 보관된다고 안내합니다.",
    "답변에 좋아요·싫어요 같은 의견을 보내면 학습을 꺼 둔 상태에서도 그 대화가 학습이나 사람 검토에 쓰일 수 있습니다. 회사나 학교 계정이라면 개인 설정보다 조직의 규정을 먼저 확인하세요.",
  ],
  contentHtml: `<div class="dh-seo-post">
  <p><strong>사업계획서를 AI에 올리기 전에는 원본 대신 사본을 만들고, 그 사본에서 이름·생년월일·학교·직장명과 고객·거래처 정보를 먼저 빼야 합니다.</strong> 학습 끄기나 임시 채팅을 켜도 이 작업을 건너뛸 수는 없습니다. 임시 채팅도 서비스에 따라 30일에서 약 2개월까지 남기 때문입니다.</p>
  <p>다행히 지원사업 사업계획서는 이 정리를 어차피 한 번 해야 합니다. 예비창업패키지 양식부터 개인정보를 가리라고 요구하니, 제출본을 정리하는 김에 AI용 사본까지 만들면 됩니다.</p>

  <h2>예비창업패키지 양식이 이미 가리라고 한 정보</h2>
  <p><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">2026년 예비창업패키지 [별첨 1] 사업계획서 양식</a>은 대표자·직원의 성명, 성별, 생년월일, 대학교(원)명과 소재지, 직장명처럼 개인을 알아볼 수 있는 정보를 빼거나 ‘○’, ‘*’로 가리라고 적어 두었습니다. 학력은 학·석·박사와 학과·전공까지만, 경력은 직업과 주요 수행업무까지만 쓰도록 했습니다.</p>
  <p>AI에 보낼 사본은 여기에 몇 가지를 더 빼면 됩니다. 아래 표의 가운데 칸은 양식 지시이고, 오른쪽 칸은 독스헌트가 AI 사본 기준으로 덧붙인 것입니다.</p>
  <table>
    <thead>
      <tr>
        <th>정보</th>
        <th>제출본(양식 지시)</th>
        <th>AI에 보낼 사본</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>대표자·팀원</strong></td>
        <td>성명, 성별, 생년월일, 학교명, 직장명을 빼거나 가림</td>
        <td>같은 기준으로 가리고 ‘대표’, ‘팀원 A’처럼 부름</td>
      </tr>
      <tr>
        <td><strong>고객·인터뷰 대상</strong></td>
        <td>양식에 따로 지시 없음</td>
        <td>이름·연락처·상호를 빼고 ‘고객 A’로 바꿈</td>
      </tr>
      <tr>
        <td><strong>거래처·계약</strong></td>
        <td>양식에 따로 지시 없음</td>
        <td>업체명과 단가 대신 ‘협력사 B’, 금액 범위로 줄임</td>
      </tr>
      <tr>
        <td><strong>계정·서명</strong></td>
        <td>양식에 따로 지시 없음</td>
        <td>비밀번호, API 키, 내부 링크, 서명 이미지는 아예 넣지 않음</td>
      </tr>
    </tbody>
  </table>

  <h2>가상 예시: 팀 구성 문단을 가려 보면</h2>
  <p>아래는 독스헌트가 만든 가상 문단입니다. 이름과 학교, 회사를 지워도 AI가 ‘역할과 경험이 사업에 맞는지’를 검토하는 데 필요한 내용은 그대로 남습니다.</p>
  <div class="dh-note">
    <p><strong>가리기 전</strong><br>대표 홍길동(1991년생, ○○대학교 경영학과)은 △△커머스 물류팀에서 7년간 반품 처리를 맡았고, 거래처 □□택배와 건당 2,300원에 계약했습니다.</p>
    <p><strong>가린 뒤</strong><br>대표: 경영학 학사, 온라인 쇼핑몰 물류 운영 7년(반품 처리 담당). 협력 택배사와 건당 2천 원대 단가로 계약한 경험이 있습니다.</p>
  </div>
  <p>나이를 알 수 있는 출생 연도, 회사를 특정할 수 있는 팀 이름도 함께 지웠습니다. 양식이 말한 ‘유추 가능한 정보’까지 빼야 제출본과 AI 사본 모두에서 안전합니다.</p>

  <h2>파일에서 글자를 실제로 빼는 순서</h2>
  <p>PDF 위에 검은 상자를 덮어도 아래 글자가 복사되거나 검색될 수 있습니다. 한글·워드 파일에는 메모, 변경 내용 추적, 문서 정보(작성자)가, 엑셀에는 숨긴 시트가 남기도 합니다.</p>
  <ol>
    <li>원본은 그대로 두고 ‘AI 검토용’ 사본을 새로 만듭니다.</li>
    <li>AI에 물을 질문을 한 줄로 정하고, 그 질문에 필요한 문단과 표만 남깁니다. ‘문제 인식 3개 문단의 근거가 이어지는지’처럼 좁힐수록 지울 것도 줄어듭니다.</li>
    <li>위 표 기준으로 이름과 업체명을 찾아 바꾸기로 한꺼번에 바꿉니다. 한 문서 안에서는 같은 사람에게 같은 가명을 씁니다.</li>
    <li>메모, 변경 내용 추적, 숨긴 시트, 문서 정보를 지운 뒤 새 파일로 저장합니다.</li>
    <li>저장한 파일에서 지운 이름을 다시 검색해 하나도 나오지 않는지 확인합니다.</li>
  </ol>

  <h2>ChatGPT와 Gemini에서 설정별로 남는 기간</h2>
  <p>‘학습에 쓰지 않음’과 ‘저장하지 않음’은 다른 말입니다. 2026년 12월 17일에 두 회사의 개인 계정 안내를 확인해 정리했습니다.</p>
  <table>
    <thead>
      <tr>
        <th>설정</th>
        <th>ChatGPT</th>
        <th>Gemini</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>학습 끄기</strong></td>
        <td>새 대화는 학습에 쓰지 않지만 기록은 그대로 남음</td>
        <td>의견을 보내지 않으면 학습에 쓰지 않지만, 검토를 거쳐 서비스 개선·보호에 쓰일 수 있음</td>
      </tr>
      <tr>
        <td><strong>임시 채팅</strong></td>
        <td>기록에 안 보이고 학습에 쓰지 않지만 안전 목적으로 최대 30일 보관될 수 있음</td>
        <td>학습에 쓰지 않지만 기록을 끈 채팅과 함께 계정에 약 2개월 보관</td>
      </tr>
      <tr>
        <td><strong>대화 삭제</strong></td>
        <td>바로 안 보이고 30일 안에 영구 삭제 예약. 라이브러리에 저장된 파일은 따로 지워야 할 수 있음</td>
        <td>사람 검토를 거친 채팅은 삭제해도 계정과 분리된 채 최대 3년 보관</td>
      </tr>
      <tr>
        <td><strong>좋아요·싫어요</strong></td>
        <td>학습을 꺼도 그 대화 전체가 학습에 쓰일 수 있음</td>
        <td>첨부파일을 포함해 사람 검토를 거치고 최대 3년 보관</td>
      </tr>
    </tbody>
  </table>
  <p>근거는 <a href="${OPENAI_DATA_CONTROLS_URL}" target="_blank" rel="noopener noreferrer">OpenAI의 Data controls 안내</a>, <a href="${OPENAI_RETENTION_URL}" target="_blank" rel="noopener noreferrer">ChatGPT 채팅·파일 보존 안내</a>, <a href="${GEMINI_PRIVACY_URL}" target="_blank" rel="noopener noreferrer">Gemini 앱 개인 정보 보호 허브</a>입니다. Gemini 안내는 사람 검토자에게 보이기 원하지 않는 기밀 정보는 입력하지 말라고 적고 있습니다. 두 서비스 모두 안내를 자주 고치니, 올리기 직전에 내 계정의 설정 화면을 다시 보세요.</p>
  <p>표에서 보듯 어떤 설정도 ‘올린 즉시 사라짐’을 약속하지 않습니다. 그래서 설정보다 사본 정리가 먼저입니다. 정리를 마친 사본이라면 임시 채팅을 쓰고, 답변에 좋아요·싫어요를 누르지 않는 것까지가 개인 계정에서 할 수 있는 일입니다.</p>

  <h2>회사 계정이거나 남의 정보가 섞여 있다면</h2>
  <p>회사·학교 계정은 조직의 계약과 관리자 설정, 보관 정책이 개인 계정 안내보다 우선합니다. 업무 자료를 개인 계정으로 옮겨서 올리는 것도 규정을 피하는 방법이 되지 않습니다.</p>
  <p><a href="${PIPC_GENAI_CHECK_URL}" target="_blank" rel="noopener noreferrer">개인정보보호위원회의 생성형 AI 이용 안내</a>(2026년 7월)도 같은 순서를 권합니다. 학습 활용 여부와 제한 설정, 대화 기록 저장·삭제와 보관 정책, 개인정보·제3자 정보가 들어 있는지를 확인하고, 업무 자료는 기관 지침과 승인된 서비스로 다루라는 내용입니다.</p>
  <p>공동창업자의 이력, 인터뷰한 고객의 답변처럼 내 정보가 아닌 내용은 특히 조심하세요. 고객 인터뷰를 녹음했다면 동의받은 목적에 AI 검토가 들어가 있었는지도 함께 확인해야 합니다. 판단이 서지 않으면 실제 답변 대신 요약한 문장만 보내는 편이 낫습니다.</p>

  <h2>올려도 되는지 헷갈릴 때</h2>
  <p><strong>공고문이나 빈 양식은 그대로 올려도 되나요?</strong><br>공개된 공고문과 빈 양식에는 내 개인정보가 없으니 올려도 됩니다. 다만 내가 내용을 채운 양식은 위 기준으로 정리한 사본이어야 합니다.</p>
  <p><strong>매출 숫자도 지워야 하나요?</strong><br>숫자 구조를 검토받으려면 남겨도 됩니다. 다만 거래처별 단가처럼 계약상 비밀인 숫자는 범위나 비율로 바꾸세요. AI가 만든 숫자를 사업계획서에 쓸 때 확인할 점은 <a href="/blog_detail/business-plan-ai-source-number-verification">출처 없는 숫자 점검 글</a>에 정리했습니다.</p>
  <p><strong>이미 원본을 올렸다면요?</strong><br>그 대화와 라이브러리·프로젝트에 남은 파일을 지우고, 그다음부터 사본으로 다시 시작하세요. 위 표처럼 삭제 뒤에도 일정 기간 남을 수 있다는 점은 알고 있어야 합니다.</p>

  <div class="dh-cta">
    <p>개인정보를 뺀 사본이 준비됐다면, 공고 항목별로 필요한 근거만 골라 독스헌트에서 사업계획서 초안을 정리해 보세요.</p>
    <a class="dh-cta-button" href="${APP_URL}/f/template?utm_source=blog&amp;utm_medium=owned&amp;utm_campaign=business-plan-ai-file-privacy-checklist&amp;utm_content=blog_cta" target="_blank" rel="noopener noreferrer">독스헌트에서 사업계획서 초안 정리하기</a>
  </div>

  <section class="dh-sources">
    <h2>참고자료</h2>
    <ul>
      <li><a href="${OPENAI_DATA_CONTROLS_URL}" target="_blank" rel="noopener noreferrer">OpenAI, Data controls in ChatGPT</a></li>
      <li><a href="${OPENAI_RETENTION_URL}" target="_blank" rel="noopener noreferrer">OpenAI, Chat and file retention in ChatGPT</a></li>
      <li><a href="${GEMINI_PRIVACY_URL}" target="_blank" rel="noopener noreferrer">Google, Gemini 앱 개인 정보 보호 허브</a></li>
      <li><a href="${PIPC_GENAI_CHECK_URL}" target="_blank" rel="noopener noreferrer">개인정보보호위원회, AI는 똑똑하게, 개인정보는 안전하게!(2026.7.9)</a></li>
      <li><a href="${PRE_STARTUP_NOTICE_URL}" target="_blank" rel="noopener noreferrer">K-Startup, 2026년 예비창업패키지 예비창업자 모집 수정 공고(2차)(제2026-207호) [별첨 1] 사업계획서 양식</a></li>
    </ul>
  </section>
</div>`,
} satisfies BlogPost;
