import { PageDocument } from "@/components/site/layout/page-document";
import { JsonLd } from "@/components/json-ld";
import { PrivacyPolicyVersionSelect, type PrivacyPolicyVersion } from "@/components/privacy-policy-version-select";
import { PRIVACY_POLICY_DESCRIPTION, PRIVACY_POLICY_TITLE, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";

export const metadata = buildPageMetadata({
  title: PRIVACY_POLICY_TITLE,
  description: PRIVACY_POLICY_DESCRIPTION,
  path: "/privacy_policy",
});

function resolvePrivacyPolicyVersion(raw?: string): PrivacyPolicyVersion {
  if (raw === "20250801" || raw === "20260318") {
    return raw;
  }
  return "20261218";
}

function LegacyPrivacyPolicyBody({ is20260318 }: { is20260318: boolean }) {
  return (
    <>
      <section>
        <h2>제1조 (개인정보의 처리목적)</h2>
        <p>회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다:</p>
        <ul>
          <li>회원가입 및 서비스 제공: 본인 인증, 회원 관리, 서비스 부정이용 방지</li>
          <li>
            독스헌트AI 서비스 제공:{" "}
            {is20260318 ? "AI 기반 문서 생성 및 첨삭, 맞춤형 정부 지원사업 및 정책 자금 추천" : "AI 기반 문서 생성, 첨삭, 개인화 서비스"}
          </li>
          <li>결제 처리: 유료 서비스 이용 시 결제 및 정산</li>
          <li>고객 지원: 문의 응답, 기술 지원, 공지사항 전달</li>
        </ul>
      </section>

      <section>
        <h2>제2조 (개인정보의 처리 및 보유기간)</h2>
        <p>회사는 다음과 같은 기간 동안 개인정보를 보유합니다:</p>
        <ul>
          <li>회원 정보: 회원 탈퇴 시까지</li>
          <li>서비스 이용 기록: 3개월</li>
          <li>결제 정보: 5년 (전자상거래법에 따라)</li>
          <li>업로드 문서 및 생성 데이터: 회원 탈퇴 시까지 (언제든지 삭제 가능)</li>
        </ul>
        <p>관련 법령에 따라 일정 기간 보관이 필요한 경우에는 해당 기간 동안 안전하게 보관 후 파기합니다.</p>
      </section>

      <section>
        <h2>제3조 (개인정보의 수집항목 및 수집방법)</h2>
        <h3>1. 회원가입 시 수집하는 정보</h3>
        <ul>
          <li>
            필수항목:{" "}
            {is20260318
              ? "이메일 주소, 비밀번호, 휴대폰 번호(본인인증 및 알림 서비스용), 사업자등록번호(개인사업자의 경우 개인정보로 취급)"
              : "이메일 주소, 비밀번호"}
          </li>
          <li>선택항목: {is20260318 ? "닉네임, 회사명, 대표자명" : "닉네임, 회사명"}</li>
        </ul>
        <h3>2. 서비스 이용 중 수집하는 정보</h3>
        <ul>
          <li>자동 수집: IP주소, 쿠키, 접속 기록{is20260318 ? ", 서비스 이용 로그" : ""}</li>
          <li>사용자 업로드: 문서 및 파일</li>
          <li>서비스 생성: AI가 생성한 문서 및 콘텐츠</li>
          <li>결제 시: 결제 정보 (결제 대행업체를 통해 처리)</li>
        </ul>
        <h3>3. 문서 데이터 처리</h3>
        <p>업로드하신 문서는 AI 서비스 제공을 위해서만 사용되며:</p>
        <ul>
          <li>안전하게 암호화되어 저장됩니다</li>
          <li>언제든지 삭제하실 수 있습니다</li>
          <li>다른 사용자와 공유되지 않습니다</li>
        </ul>
      </section>

      <section>
        <h2>제4조 (데이터 보호 정책)</h2>
        <p>회사는 모든 사용자의 데이터를 완전히 보호합니다:</p>
        <h3>1. 데이터 보호 원칙</h3>
        <ul>
          <li>모든 사용자의 데이터는 AI 모델 학습에 사용되지 않습니다</li>
          <li>업로드된 문서 및 생성된 콘텐츠는 서비스 제공 목적으로만 사용됩니다</li>
          <li>사용자의 명시적 동의 없이는 데이터에 접근하지 않습니다</li>
        </ul>
        <h3>2. 고객 지원을 위한 예외적 접근</h3>
        <ul>
          <li>사용자가 기술 지원을 요청하고 데이터 접근에 동의한 경우에만 제한적으로 접근합니다</li>
          <li>접근 범위는 문제 해결에 필요한 최소한으로 제한됩니다</li>
        </ul>
        <h3>3. 데이터 삭제 권한</h3>
        <ul>
          <li>사용자는 언제든지 본인의 데이터를 삭제할 수 있습니다</li>
          <li>회원 탈퇴 시 모든 데이터가 완전히 삭제됩니다</li>
        </ul>
      </section>

      <section>
        <h2>제5조 (개인정보의 제3자 제공)</h2>
        <p>회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만, 다음의 경우에는 예외입니다:</p>
        <ul>
          <li>사용자가 동의한 경우</li>
          <li>법령에 의해 요구되는 경우</li>
          <li>결제 처리를 위한 경우 (결제 대행업체)</li>
          <li>서비스 제공을 위한 경우 (클라우드 인프라)</li>
          {is20260318 ? <li>외부 전문기관을 통한 기업 정보 조회 및 연동을 위해 사업자등록번호 등을 제공하는 경우</li> : null}
        </ul>
      </section>

      <section>
        <h2>제6조 (개인정보 처리 위탁)</h2>
        <p>서비스 제공을 위해 다음 업체에 개인정보 처리를 위탁합니다:</p>
        <ul>
          <li>Microsoft Azure: 서버 호스팅 및 데이터베이스 관리</li>
          <li>Paddle: 결제 처리</li>
          <li>OpenAI: AI 서비스 제공</li>
          <li>Google (Gemini): AI 서비스 제공</li>
          {is20260318 ? <li>제휴된 외부 전문기관: 기업 정보 조회 및 연동 서비스 제공</li> : null}
        </ul>
        <p>모든 위탁업체는 개인정보 보호에 관한 법적 의무를 준수하며, 위탁업무 범위를 초과하여 개인정보를 처리하지 않습니다.</p>
      </section>

      <section>
        <h2>제7조 (개인정보의 안전성 확보조치)</h2>
        <p>회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다:</p>
        <ul>
          <li>데이터 암호화: 개인정보를 암호화하여 저장</li>
          <li>접근 권한 관리: 필요한 직원에게만 접근 권한 부여</li>
          <li>정기 보안 점검: 시스템 보안 상태 점검</li>
          <li>직원 교육: 개인정보 보호 관련 정기 교육 실시</li>
        </ul>
      </section>

      <section>
        <h2>제8조 (정보주체의 권리·의무 및 행사방법)</h2>
        <p>언제든지 다음과 같은 권리를 행사할 수 있습니다:</p>
        <ul>
          <li>개인정보 열람: 본인의 개인정보 처리 현황을 확인할 수 있습니다</li>
          <li>개인정보 수정·삭제: 잘못된 정보의 수정이나 삭제를 요청할 수 있습니다</li>
          <li>처리 정지: 개인정보 처리 정지를 요청할 수 있습니다</li>
          <li>회원 탈퇴: 언제든지 서비스에서 탈퇴할 수 있습니다</li>
        </ul>
        {is20260318 ? (
          <p>
            연락 방법: 웹사이트 내 &apos;채널톡&apos; 실시간 상담을 이용하시거나, 고객지원 메일(
            <a href="mailto:support@docshunt.ai">support@docshunt.ai</a>)로 문의해 주시기 바랍니다.
          </p>
        ) : (
          <p>
            연락 방법: 웹사이트 내 설정에서 직접 수정하거나 <a href="mailto:support@docshunt.ai">support@docshunt.ai</a>로 문의하세요.
          </p>
        )}
      </section>

      <section>
        <h2>제9조 (개인정보의 파기)</h2>
        <p>회원 탈퇴 시 또는 보유 기간이 만료된 개인정보는 즉시 파기합니다.</p>
        <ul>
          <li>전자적 파일: 복구 불가능한 방법으로 완전 삭제</li>
          <li>백업 데이터: 모든 백업에서도 완전 삭제</li>
          <li>법령 보관 의무: 법령에 따라 보관해야 하는 정보는 별도 보관 후 기간 만료 시 파기</li>
        </ul>
      </section>

      <section>
        <h2>제10조 (개인정보 보호책임자)</h2>
        <p>개인정보 보호에 관한 업무를 총괄하는 개인정보 보호책임자는 다음과 같습니다:</p>
        <ul>
          <li>이름: 김성우</li>
          <li>직책: 대표이사</li>
          <li>
            연락처: <a href="mailto:support@docshunt.ai">support@docshunt.ai</a>
          </li>
        </ul>
        <p>개인정보 보호와 관련된 문의사항이 있으시면 언제든지 연락 주시기 바랍니다.</p>
        <h3>▶ 기타 개인정보 침해 신고 기관</h3>
        <ul>
          <li>개인정보침해신고센터: privacy.kisa.or.kr / 국번없이 118</li>
          <li>개인정보 분쟁조정위원회: www.kopico.go.kr / 국번없이 1833-6972</li>
        </ul>
      </section>

      <section>
        <h2>제11조 (개인정보 처리방침 변경)</h2>
        <p>이 개인정보 처리방침은 {is20260318 ? "2026년 3월 18일" : "2025년 8월 1일"}부터 시행됩니다.</p>
        <p>변경이 있을 경우 웹사이트 공지사항을 통해 7일 전에 안내드리며, 중요한 변경사항은 30일 전에 미리 알려드립니다.</p>
        <ul>
          <li>웹사이트 공지: 독스헌트AI 웹사이트 공지사항</li>
          <li>이메일 알림: 등록된 이메일로 개별 안내</li>
        </ul>
      </section>
    </>
  );
}

function CurrentPrivacyPolicyBody() {
  return (
    <>
      <section>
        <h2>제1조 (개인정보의 처리목적)</h2>
        <p>① 회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.</p>
        <ol>
          <li>서비스 제공: 회원 가입 및 관리, AI 기반 문서 생성 및 첨삭, 맞춤형 정부 지원사업 및 정책 자금 추천</li>
          <li>결제 처리: 유료 서비스 이용 시 결제 및 정산</li>
          <li>고객 지원: 문의 응대, 기술 지원, 서비스 관련 고지 및 알림 발송</li>
        </ol>
        <p>
          ② 수집된 개인정보는 명시된 목적 외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라
          별도 동의와 같은 필요한 조치를 이행합니다.
        </p>
      </section>

      <section>
        <h2>제2조 (개인정보 수집 항목)</h2>
        <p>① 회사는 서비스의 운영을 위하여 다음과 같은 정보를 수집합니다.</p>

        <h3>1. 이용자의 동의를 받아 처리하는 개인정보 항목</h3>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>수집 시점</th>
                <th>구분</th>
                <th>개인정보 항목</th>
                <th>수집 목적</th>
                <th>법적 근거</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>회원가입 시 (이메일)</td>
                <td>필수</td>
                <td>이메일 주소, 비밀번호</td>
                <td>회원 식별 및 로그인 인증</td>
                <td>「개인정보 보호법」 제15조제1항제1호(&apos;동의&apos;)</td>
              </tr>
              <tr>
                <td>회원가입 시 (구글 로그인)</td>
                <td>필수</td>
                <td>이메일 주소, 이름, 프로필 이미지</td>
                <td>소셜 로그인 연동 및 회원 식별</td>
                <td>「개인정보 보호법」 제15조제1항제1호(&apos;동의&apos;)</td>
              </tr>
              <tr>
                <td>서비스 이용 시 (기업 프로필·추천 온보딩)</td>
                <td>필수</td>
                <td>사업자등록번호, 대표자 성별, 대표자 생년월일</td>
                <td>사업자 자격 확인, 성별·연령 조건 기반 맞춤형 지원사업 추천 및 신청 자격 대조</td>
                <td>「개인정보 보호법」 제15조제1항제1호(&apos;동의&apos;)</td>
              </tr>
              <tr>
                <td>서비스 이용 시 (기업 프로필·알림 설정)</td>
                <td>선택</td>
                <td>휴대전화번호, 대표자명, 기업 연락처</td>
                <td>본인확인, 기업 정보 작성 지원 및 서비스 관련 고지·알림 발송</td>
                <td>「개인정보 보호법」 제15조제1항제1호(&apos;동의&apos;)</td>
              </tr>
              <tr>
                <td>서비스 이용 시 (이용자 입력)</td>
                <td>필수</td>
                <td>업로드 문서·파일 및 해당 문서에 포함된 개인정보</td>
                <td>AI 문서 생성·첨삭 서비스 제공</td>
                <td>「개인정보 보호법」 제15조제1항제1호(&apos;동의&apos;)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2. 이용자의 동의 없이 처리하는 개인정보 항목</h3>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>수집 시점</th>
                <th>구분</th>
                <th>개인정보 항목</th>
                <th>수집 목적</th>
                <th>법적 근거</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>유료 서비스 결제 시</td>
                <td>필수</td>
                <td>결제 승인 정보, 거래 내역, 청구지 정보</td>
                <td>요금 결제·정산 및 환불 처리</td>
                <td>「개인정보 보호법」 제15조제1항제4호(계약 체결·이행)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          ② 이용자는 개인정보의 수집 및 이용에 대한 동의를 거부할 권리가 있으며, 필수 항목에 관한 동의 거부 시에는 서비스 이용이 제한될 수
          있습니다. 선택 항목에 관한 동의 거부 시에는 서비스 이용에 제한이 없습니다.
        </p>
      </section>

      <section>
        <h2>제3조 (개인정보의 처리 및 보유기간)</h2>
        <p>
          ① 회사는 법령에 따른 개인정보 보유·이용기간 또는 이용자로부터 개인정보를 수집할 때 동의받은 보유·이용기간 내에서 개인정보를
          처리·보유합니다.
        </p>
        <p>② 각각의 개인정보 처리 및 보유 기간은 다음과 같습니다.</p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>구분</th>
                <th>보유 기간</th>
                <th>근거</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>회원 정보 (이메일, 비밀번호, 이름, 휴대전화번호, 대표자 성별·생년월일, 사업자등록번호 등)</td>
                <td>회원 탈퇴 시까지</td>
                <td>이용약관 및 정보주체 동의</td>
              </tr>
              <tr>
                <td>서비스 이용 기록 (접속 로그, 접속 IP)</td>
                <td>3개월</td>
                <td>「통신비밀보호법」 제15조의2, 같은 법 시행령 제41조</td>
              </tr>
              <tr>
                <td>계약 또는 청약철회 등에 관한 기록</td>
                <td>5년</td>
                <td>「전자상거래법」 제6조, 같은 법 시행령 제6조</td>
              </tr>
              <tr>
                <td>대금결제 및 재화 공급에 관한 기록</td>
                <td>5년</td>
                <td>「전자상거래법」 제6조</td>
              </tr>
              <tr>
                <td>소비자 불만 또는 분쟁처리에 관한 기록</td>
                <td>3년</td>
                <td>「전자상거래법」 제6조</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          ③ 관련 법령에 따라 일정 기간 보관이 필요한 개인정보는 다른 개인정보와 분리하여 별도의 데이터베이스에 저장·관리하고, 해당 기간이
          만료된 때에는 지체 없이 파기합니다.
        </p>
      </section>

      <section>
        <h2>제4조 (개인정보의 파기 절차 및 방법에 관한 사항)</h2>
        <p>① 회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.</p>
        <p>② 개인정보 파기의 절차 및 방법은 다음과 같습니다.</p>
        <ul>
          <li>파기절차: 개인정보 보호책임자의 책임 하에 내부방침 절차에 따라 개인정보를 파기합니다.</li>
          <li>
            파기방법: 전자적 파일 형태로 기록·저장된 개인정보는 기록을 재생할 수 없도록 데이터베이스 상 완전 삭제의 방식으로 영구
            파기됩니다.
          </li>
        </ul>
      </section>

      <section>
        <h2>제5조 (개인정보의 제3자 제공)</h2>
        <p>
          회사는 이용자의 개인정보를 개인정보의 처리 목적에서 명시한 범위 내에서만 처리하며, 이용자의 동의, 법률의 특별한 규정 등 「개인정보
          보호법」 제17조 및 제18조에 해당하는 경우(외부 전문기관을 통한 기업 정보 조회·연동 시 이용자 동의를 받아 사업자등록번호 등을
          제공하는 경우 포함)에만 개인정보를 제3자에게 제공하고, 그 외에는 이용자의 개인정보를 제3자에게 제공하지 않습니다.
        </p>
      </section>

      <section>
        <h2>제6조 (개인정보 처리업무의 위탁)</h2>
        <p>① 회사는 원활한 서비스 제공을 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다.</p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>수탁자</th>
                <th>위탁하는 업무의 내용</th>
                <th>위탁 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Microsoft Corporation (Microsoft Azure)</td>
                <td>서버 호스팅, 데이터베이스 운영 및 데이터 보관</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>주식회사 토스페이먼츠</td>
                <td>유료 서비스 결제·정산 및 환불 처리</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>Paddle.com Market Limited</td>
                <td>기존 해외 결제 구독자의 결제·정산 및 환불 처리</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>OpenAI, L.L.C.</td>
                <td>AI 모델 API를 통한 문서 생성·첨삭 처리</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>Google LLC</td>
                <td>
                  AI 모델(Gemini) API를 통한 문서 생성·첨삭 처리, 서비스 인증·알림 이메일 발송(Google Workspace), 서비스 이용 통계
                  분석(Google Analytics 4·Google Tag Manager)
                </td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>OpenRouter, Inc.</td>
                <td>AI 모델 API 중개를 통한 문서 생성·첨삭 처리</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>Tavily Inc.</td>
                <td>AI 문서 작성 과정의 웹 검색 및 근거 자료 조회</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>PostHog, Inc.</td>
                <td>제품 사용성 및 이용 행태 분석</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>Functional Software, Inc. (Sentry)</td>
                <td>서비스 오류 추적 및 안정성 모니터링</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>주식회사 채널코퍼레이션 (채널톡)</td>
                <td>고객 상담 및 문의 응대</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
              <tr>
                <td>제휴된 외부 전문기관</td>
                <td>기업 정보 조회 및 연동 서비스 제공</td>
                <td>회원 탈퇴 시 또는 위탁계약 종료 시까지</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>② 위탁업무의 내용이나 수탁자가 변경될 경우에는 지체 없이 이 개인정보 처리방침을 통하여 공개합니다.</p>
      </section>

      <section>
        <h2>제7조 (개인정보의 국외 이전)</h2>
        <p>회사는 서비스 제공을 위하여 다음과 같이 개인정보를 국외로 이전합니다.</p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>이전 받는 자 (국가 / 연락처)</th>
                <th>관련 근거</th>
                <th>이전하는 개인정보 항목</th>
                <th>이전 시기 및 방법</th>
                <th>이용 목적</th>
                <th>보유 및 이용기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  OpenAI, L.L.C.
                  <br />
                  (미국 / privacy@openai.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>이용자가 입력한 프롬프트 및 업로드 문서의 내용</td>
                <td>서비스 이용 시점에 네트워크를 통한 전송</td>
                <td>AI 문서 생성·첨삭 API 처리</td>
                <td>API 처리 및 부정사용 방지 목적 보관기간 경과 후 지체 없이 파기 (최대 30일 이내)</td>
              </tr>
              <tr>
                <td>
                  Google LLC
                  <br />
                  (미국 / googlekrsupport@google.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>
                  이용자가 입력한 프롬프트 및 업로드 문서의 내용, 이메일 주소, 쿠키 식별자, IP주소, 기기·브라우저 정보, 페이지 이동 및
                  이벤트 로그
                </td>
                <td>서비스 이용 시점에 네트워크를 통한 전송</td>
                <td>AI 모델(Gemini) API 처리, 이메일 발송, 서비스 이용 통계 및 이용 행태 분석</td>
                <td>위탁업무 수행 완료 시마다 지체 없이 파기 (통계·행태정보는 수집 후 3개월 이내)</td>
              </tr>
              <tr>
                <td>
                  OpenRouter, Inc.
                  <br />
                  (미국 / privacy@openrouter.ai)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>이용자가 입력한 프롬프트 및 업로드 문서의 내용</td>
                <td>서비스 이용 시점에 네트워크를 통한 전송</td>
                <td>AI 모델 API 중개를 통한 문서 생성·첨삭 처리</td>
                <td>위탁업무 수행 완료 시마다 지체 없이 파기</td>
              </tr>
              <tr>
                <td>
                  Tavily Inc.
                  <br />
                  (미국 / privacy@tavily.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>AI 문서 작성 과정에서 생성된 검색 질의</td>
                <td>서비스 이용 시점에 네트워크를 통한 전송</td>
                <td>웹 검색 및 근거 자료 조회</td>
                <td>위탁업무 수행 완료 시마다 지체 없이 파기</td>
              </tr>
              <tr>
                <td>
                  PostHog, Inc.
                  <br />
                  (미국 / privacy@posthog.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>브라우저 식별 쿠키, 계정 식별자(account.id), 회원 유형·요금제·가입방식, 이벤트 로그</td>
                <td>서비스 이용 시점에 네트워크를 통한 전송</td>
                <td>제품 사용성 분석 및 서비스 개선</td>
                <td>수집 후 3개월 이내</td>
              </tr>
              <tr>
                <td>
                  Functional Software, Inc. (Sentry)
                  <br />
                  (미국 / privacy@sentry.io)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>계정 식별자(account_id), 오류 발생 시점의 브라우저·기기 정보 및 비식별화된 기술 로그</td>
                <td>오류 발생 시점에 네트워크를 통한 전송</td>
                <td>서비스 오류 추적 및 안정성 모니터링</td>
                <td>오류 분석 목적 달성 시 또는 최대 90일 이내 파기</td>
              </tr>
              <tr>
                <td>
                  Meta Platforms, Inc.
                  <br />
                  (미국 / datarequests@fb.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>쿠키 식별자, IP주소, 기기·브라우저 정보, 페이지 조회 및 전환 이벤트 로그</td>
                <td>웹 접속 및 이용 시점에 네트워크를 통한 전송</td>
                <td>광고 성과 측정 및 행태정보 분석 (Meta Pixel)</td>
                <td>수집 후 3개월 이내</td>
              </tr>
              <tr>
                <td>
                  Paddle.com Market Limited
                  <br />
                  (영국 / help@paddle.com)
                </td>
                <td>「개인정보 보호법」 제28조의8제1항제3호 (처리위탁·보관)</td>
                <td>이메일 주소, 결제 승인 정보, 거래 내역, 청구지 정보 (기존 Paddle 구독자에 한함)</td>
                <td>결제·정산 처리 시점에 네트워크를 통한 전송</td>
                <td>기존 해외 결제 구독자의 결제·정산 및 환불 처리</td>
                <td>회원 탈퇴 시 또는 관계 법령상 보관기간 만료 시까지</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>제8조 (개인정보의 안전성 확보조치)</h2>
        <p>회사는 「개인정보 보호법」 제29조 및 같은 법 시행령 제30조에 따라 다음과 같은 안전성 확보조치를 하고 있습니다.</p>
        <ol>
          <li>관리적 조치: 내부 관리계획 수립·시행, 정기적 직원 교육</li>
          <li>
            기술적 조치: 개인정보처리시스템에 대한 접근 권한의 관리, 개인정보의 암호화, 접속 기록의 보관 및 점검, 보안프로그램 설치 및 갱신,
            개인정보처리시스템의 취약점 점검 및 보완
          </li>
          <li>물리적 조치: 전산실, 자료보관실 등의 접근통제</li>
        </ol>
      </section>

      <section>
        <h2>제9조 (개인정보 자동 수집 장치의 설치·운영 및 그 거부에 관한 사항)</h2>
        <p>
          회사는 이용자에게 개별적인 서비스와 편의를 제공하고, 서비스 개선을 위한 통계 분석을 위하여 쿠키(cookie)를 사용합니다. 쿠키란
          웹사이트를 운영하는 서버가 이용자의 브라우저에 보내는 소량의 정보로서 이용자의 컴퓨터 또는 모바일 기기에 저장됩니다.
        </p>

        <h3>(1) 쿠키 사용 목적</h3>
        <p>
          ① 회사는 이용자에게 개별적인 서비스와 편의를 제공하기 위해 이용정보를 저장하고 수시로 불러오는 &apos;쿠키(cookie)&apos;를
          사용합니다.
        </p>
        <p>
          ② 쿠키는 웹사이트 운영에 이용되는 서버(http)가 정보주체의 브라우저에 보내는 소량의 정보로서, 정보주체의 컴퓨터 또는 모바일에
          저장되며, 웹사이트 접속 시 이용자의 브라우저에서 서버로 자동 전송됩니다.
        </p>
        <p>
          ③ 이용자는 쿠키 설치에 대한 선택권을 가지고 있습니다. 웹 브라우저의 설정을 통해 쿠키 설정을 거부할 수 있으며, 웹 브라우저 종류에
          따라 쿠키 차단 설정 방식은 다를 수 있습니다.
        </p>
        <ul>
          <li>
            웹 브라우저별 쿠키 옵션 설정 방법
            <ul>
              <li>
                Chrome 웹 브라우저 (
                <a href="https://support.google.com/chrome/answer/95647?hl=ko" target="_blank" rel="noopener noreferrer">
                  보기
                </a>
                )
              </li>
              <li>
                Edge 웹 브라우저 (
                <a href="https://support.microsoft.com/ko-kr/microsoft-edge" target="_blank" rel="noopener noreferrer">
                  보기
                </a>
                )
              </li>
              <li>
                Safari 웹 브라우저 (
                <a href="https://support.apple.com/ko-kr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">
                  보기
                </a>
                )
              </li>
            </ul>
          </li>
          <li>
            모바일 브라우저에서 쿠키 옵션 설정 방법
            <ul>
              <li>크롬(Chrome): 모바일 브라우저 설정 &gt; 개인정보 보호 및 보안 &gt; 인터넷 사용 기록 삭제</li>
              <li>사파리(Safari): 모바일 기기 설정 &gt; 사파리(Safari) &gt; 고급 &gt; 모든 쿠키 차단</li>
              <li>삼성 인터넷: 모바일 브라우저 설정 &gt; 인터넷 사용 기록 &gt; 인터넷 사용 기록 삭제</li>
            </ul>
          </li>
        </ul>

        <h3>(2) 웹로그 분석</h3>
        <p>
          ① 회사는 웹로그 분석 도구(Google Analytics, PostHog)를 사용하여 이용자의 서비스 이용 정보(이동, 클릭, 전환 등)를 분석할 수
          있습니다.
        </p>
        <p>② 웹로그 분석을 중단하고 싶으신 경우, 아래 페이지의 안내에 따라 차단할 수 있습니다.</p>
        <ul>
          <li>
            Google Analytics 차단 브라우저 부가 기능 (
            <a href="https://tools.google.com/dlpage/gaoptout?hl=ko" target="_blank" rel="noopener noreferrer">
              보기
            </a>
            )
          </li>
          <li>
            PostHog 차단 방법 (
            <a href="https://posthog.com/docs/privacy" target="_blank" rel="noopener noreferrer">
              보기
            </a>
            )
          </li>
        </ul>
      </section>

      <section>
        <h2>제10조 (제3자가 수집하는 행태정보에 관한 사항)</h2>
        <p>
          ① 회사는 이용자가 서비스를 이용하는 경우, 제품 사용성 분석 및 서비스 개선을 위해 제3자 쿠키 등 자동 수집 장치를 통해 제3자가
          행태정보를 수집해 가도록 허용하고 있습니다.
        </p>
        <p>② 회사의 서비스로부터 제3자가 수집해 가는 행태정보는 다음과 같습니다.</p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>수집 장치</th>
                <th>수집 항목</th>
                <th>수집 방법</th>
                <th>수집 목적</th>
                <th>보유·이용기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Google Analytics (Google LLC)</td>
                <td>쿠키 식별자, IP주소, 기기·브라우저 정보, 페이지 조회·이동 경로, 클릭 등 이벤트</td>
                <td>웹 접속 및 이용 시 자동수집</td>
                <td>서비스 이용 통계 분석 및 서비스 개선</td>
                <td>수집일로부터 3개월 후 파기</td>
              </tr>
              <tr>
                <td>PostHog (PostHog, Inc.)</td>
                <td>브라우저 식별 쿠키, 계정 식별자, 회원 유형·요금제·가입방식, 페이지 조회·클릭 등 이벤트</td>
                <td>웹 접속 및 이용 시 자동수집</td>
                <td>제품 사용성 분석 및 서비스 개선</td>
                <td>수집일로부터 3개월 후 파기</td>
              </tr>
              <tr>
                <td>Meta Pixel (Meta Platforms, Inc.)</td>
                <td>쿠키 식별자, IP주소, 기기·브라우저 정보, 페이지 조회 및 전환 이벤트</td>
                <td>웹 접속 및 이용 시 자동수집</td>
                <td>광고 성과 측정 및 맞춤형 서비스 개선</td>
                <td>수집일로부터 3개월 후 파기</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          ③ 이용자는 웹 브라우저 설정을 통해 제3자가 수집해 가는 행태정보의 수집을 허용하거나 거부할 수 있습니다. 다만 행태정보 수집을
          거부할 경우 맞춤형 서비스에서 제외될 수 있습니다.
        </p>
        <ol>
          <li>
            크롬(Chrome)
            <ul>
              <li>
                제3자 쿠키를 차단하는 방법: 크롬 오른쪽 상단 ⋮ 클릭 &gt; [설정] &gt; 좌측 [개인정보 보호 및 보안] &gt; [서드파티 쿠키]에서
                차단 여부 선택
              </li>
              <li>
                세션 종료 후 쿠키 및 사이트 데이터를 삭제하는 방법: 크롬 오른쪽 상단 ⋮ 클릭 &gt; [새 시크릿 창] 이용 (모든 시크릿 창을
                닫으면 방문 기록, 임시 쿠키 및 사이트 데이터, 양식 입력 정보가 기기에서 삭제됨)
              </li>
            </ul>
          </li>
          <li>
            엣지(Edge)
            <ul>
              <li>
                제3자 쿠키를 차단하는 방법: 엣지 오른쪽 상단 … 클릭 &gt; [설정] &gt; 좌측 [개인정보, 검색 및 서비스] &gt; [추적 방지]에서
                추적 방지 여부 및 수준 선택 (또는 좌측 [쿠키 및 사이트 권한] &gt; [쿠키 및 사이트 데이터 관리 및 삭제]에서 &apos;타사 쿠키
                차단&apos; 선택)
              </li>
              <li>
                세션 종료 후 쿠키 및 사이트 데이터를 삭제하는 방법: 엣지 오른쪽 상단 … 클릭 &gt; [새 InPrivate 창] 이용 (모든 InPrivate 창을
                닫으면 방문 기록, 임시 쿠키 및 사이트 데이터, 양식 입력 정보가 기기에서 삭제됨)
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <section>
        <h2>제11조 (이용자 및 법정대리인의 권리·의무 및 행사방법)</h2>
        <p>
          ① 이용자는 회사에 대해 언제든지 개인정보 열람·수정·삭제·처리정지 및 동의 철회 등을 요구(이하 &quot;권리 행사&quot;라 함)할 수
          있습니다.
        </p>
        <p>※ 회사는 원칙적으로 만 14세 미만 아동의 개인정보를 수집, 이용하지 않습니다.</p>
        <p>
          ② 권리 행사는 회사에 대해 「개인정보 보호법 시행령」 제41조제1항에 따라 전자우편, 웹사이트 내 &apos;상담 채널(채널톡)&apos; 등을
          통하여 하실 수 있으며, 회사는 이에 대해 지체 없이 조치하겠습니다.
        </p>
        <ul>
          <li>
            이용자는 홈페이지 &apos;기업 프로필&apos;에서 개인정보를 직접 조회·수정·삭제하거나 상담 채널(채널톡)을 통해 처리정지·동의
            철회·열람을 요청할 수 있습니다.
          </li>
        </ul>
        <p>③ 권리 행사는 이용자의 법정대리인이나 위임을 받은 자 등 대리인을 통하여 하실 수도 있습니다.</p>
        <p>
          ④ 이용자가 개인정보 열람 및 처리 정지를 요구할 권리는 「개인정보 보호법」 제35조제4항 및 제37조제2항에 의하여 제한될 수 있습니다.
        </p>
        <p>⑤ 다른 법령에서 그 개인정보가 수집 대상으로 명시되어 있는 경우에는 해당 개인정보의 삭제를 요구할 수 없습니다.</p>
        <p>⑥ 회사는 권리 행사를 한 자가 본인이거나 정당한 대리인인지를 확인합니다.</p>
        <p>
          ⑦ 이용자는 권리 행사를 아래의 부서에 할 수 있습니다. 회사는 이용자로부터 권리 행사를 청구받은 날로부터 10일(전송요구의 경우 지체
          없이) 이내 회신하겠습니다.
        </p>
        <h3>▶ 개인정보 권리 행사 접수·처리 담당자</h3>
        <ul>
          <li>담당자: 김성우</li>
          <li>
            연락처: <a href="mailto:support@docshunt.ai">support@docshunt.ai</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>제12조 (개인정보 보호책임자)</h2>
        <p>
          ① 회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 이용자의 불만처리 및 피해구제 등을 위하여 아래와
          같이 개인정보 보호책임자를 지정하고 있습니다.
        </p>
        <h3>▶ 개인정보 보호책임자</h3>
        <ul>
          <li>성명: 김성우</li>
          <li>직책: 대표이사</li>
          <li>
            연락처: <a href="mailto:support@docshunt.ai">support@docshunt.ai</a>
          </li>
        </ul>
        <p>
          ② 이용자는 회사의 서비스를 이용하시면서 발생한 모든 개인정보보호 관련 문의, 피해구제 등에 관한 사항을 개인정보 보호책임자에게
          문의할 수 있습니다.
        </p>
      </section>

      <section>
        <h2>제13조 (권익침해 구제방법)</h2>
        <p>
          이용자는 개인정보침해로 인한 구제를 받기 위하여 개인정보 분쟁조정위원회, 한국인터넷진흥원 개인정보 침해 신고센터 등에 분쟁해결이나
          상담 등을 신청할 수 있습니다. 이 밖에 기타 개인정보침해의 신고, 상담에 대하여는 아래의 기관에 문의하시기 바랍니다.
        </p>
        <ol>
          <li>개인정보 분쟁조정위원회: (국번없이) 1833-6972 (www.kopico.go.kr)</li>
          <li>개인정보침해 신고센터: (국번없이) 118 (privacy.kisa.or.kr)</li>
          <li>경찰청: (국번없이) 182 (ecrm.police.go.kr)</li>
        </ol>
      </section>

      <section>
        <h2>제14조 (개인정보 처리방침의 변경)</h2>
        <p>① 이 개인정보 처리방침은 2026년 12월 18일부터 시행됩니다.</p>
        <p>② 변경이 있을 경우 웹사이트 공지사항을 통해 7일 전에 안내드리며, 중요 변경사항은 30일 전에 미리 알려드립니다.</p>
        <ul>
          <li>웹사이트 공지: 독스헌트AI 웹사이트 공지사항</li>
          <li>이메일 알림: 등록된 이메일로 개별 안내</li>
        </ul>
      </section>
    </>
  );
}

export async function PrivacyPolicyPageTemplate({ searchParams }: { searchParams: Promise<{ version?: string }> }) {
  const version = resolvePrivacyPolicyVersion((await searchParams).version);

  return (
    <PageDocument>
      <JsonLd
        data={webPageJsonLd({
          name: PRIVACY_POLICY_TITLE,
          description: PRIVACY_POLICY_DESCRIPTION,
          path: "/privacy_policy",
        })}
      />
      <article className="legal-document">
        <header className="legal-title">
          <h1>독스헌트AI 개인정보 처리방침</h1>
          <PrivacyPolicyVersionSelect version={version} />
        </header>

        <p>
          주식회사 사페레아우데(영문명: SAPERE AUDE Inc., 이하 &quot;회사&quot;라 함)는 「개인정보보호법」 제30조에 따라 정보주체의
          개인정보를 보호하고, 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보 처리방침을
          수립·공개합니다.
        </p>

        {version === "20261218" ? <CurrentPrivacyPolicyBody /> : <LegacyPrivacyPolicyBody is20260318={version === "20260318"} />}
      </article>
    </PageDocument>
  );
}
