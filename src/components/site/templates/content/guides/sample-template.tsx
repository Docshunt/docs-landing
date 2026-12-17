import { JsonLd } from "@/components/json-ld";
import { PageDocument } from "@/components/site/layout/page-document";
import { SampleWritingGuide } from "@/components/site/organisms/sample/sample-writing-guide";
import { sampleBusinessPlans } from "@/data/sample-business-plans";
import { SAMPLE_DESCRIPTION, SAMPLE_TITLE, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";

const samplePage = {
  title: SAMPLE_TITLE,
  description: SAMPLE_DESCRIPTION,
  path: "/sample",
};

export const metadata = buildPageMetadata(samplePage);

export function SamplePageTemplate() {
  return (
    <PageDocument>
      <JsonLd data={webPageJsonLd({ name: samplePage.title, description: samplePage.description, path: samplePage.path })} />
      <div className="sample-page sample-main">
        <div className="sample-section">
          <h1>사업계획서 예시</h1>
          <p className="sample-intro">
            숙소 공유 서비스 Airbnc의 영문 사업계획서를 한국어로 요약했습니다. 여행자와 집주인의 고민이 예약 기능과 수수료 매출로 어떻게
            이어지는지 살펴보세요.
          </p>
          <SampleWritingGuide />
          <div className="sample-grid" id="sample-pdfs">
            {Object.values(sampleBusinessPlans).map((sample) => (
              <article className="sample-card" key={sample.href}>
                <h2>{sample.title}</h2>
                <p>
                  <strong>{sample.focus}</strong>
                </p>
                <p>{sample.description}</p>
                <a href={sample.href} target="_blank" rel="noopener noreferrer">
                  {sample.title} PDF 열기 (새 탭)
                </a>
                <p>영문 · {sample.pages}쪽</p>
              </article>
            ))}
          </div>
          <p className="sample-intro">두 PDF는 작성 예시입니다. 문서 속 가격과 기능은 현재 판매 중인 상품과 다를 수 있습니다.</p>
        </div>
      </div>
    </PageDocument>
  );
}
