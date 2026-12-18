import { PageDocument } from "@/components/site/layout/page-document";
import { JsonLd } from "@/components/json-ld";
import { PAYMENT_POLICY_DESCRIPTION, PAYMENT_POLICY_TITLE, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";

export const metadata = buildPageMetadata({
  title: PAYMENT_POLICY_TITLE,
  description: PAYMENT_POLICY_DESCRIPTION,
  path: "/payment_policy",
});

export function PaymentPolicyPageTemplate() {
  return (
    <PageDocument>
      <JsonLd
        data={webPageJsonLd({
          name: PAYMENT_POLICY_TITLE,
          description: PAYMENT_POLICY_DESCRIPTION,
          path: "/payment_policy",
        })}
      />
      <article className="legal-document">
        <header className="legal-title">
          <h1>재화의 주문 및 결제</h1>
          <p>시행일 2026.12.18.</p>
        </header>
        <section>
          <h2>제11조 (대금결제)</h2>
          <ol>
            <li>회원이 유료서비스에 대해 결제함으로써 이용약관에 따라 유료서비스 이용계약이 성립합니다.</li>
            <li>회원은 신용카드, 직불카드 등의 결제수단을 이용하여 결제할 수 있습니다.</li>
            <li>구독형 서비스의 경우 회원이 등록한 결제수단을 통하여 매월 또는 6개월마다 자동으로 결제됩니다.</li>
            <li>
              6개월 단위 구독형 서비스(마스터플랜)의 경우 6개월 이용 금액을 한 번에 결제하며, 구독을 유지하는 동안 최초 결제 가격으로
              갱신됩니다.
            </li>
            <li>회원은 구독형 서비스의 다음 결제일 전까지 마이페이지 또는 고객센터를 통해 자동결제를 중단할 수 있습니다.</li>
            <li>결제 실패 시 회사는 7일 이내에 재결제를 시도하며, 재결제가 실패할 경우 서비스 이용이 일시 중단될 수 있습니다.</li>
          </ol>
        </section>
        <section>
          <h2>제12조 (청약철회 등)</h2>
          <ol>
            <li>회원은 유료 서비스를 전혀 사용하지 않았을 경우 결제일로부터 7일 이내에 청약철회를 할 수 있습니다.</li>
            <li>
              다음 경우에는 청약철회가 제한됩니다.
              <ol>
                <li>회원이 이미 서비스를 사용한 경우</li>
                <li>디지털콘텐츠의 제공이 개시된 경우</li>
              </ol>
            </li>
            <li>
              본 조항에서 정한 요건을 충족하는 청약철회와 회사의 고의 또는 과실을 이유로 한 환불 의무, 기타 관계 법령에 따라 청약철회 또는
              중도해지가 인정되는 경우를 제외하고, 회원의 단순변심이나 관련 내용 미숙지, 결제부주의로 인해 청약을 철회할 경우 이용하지 않은
              기간에 대한 환불은 불가합니다.
            </li>
          </ol>
        </section>
      </article>
    </PageDocument>
  );
}
