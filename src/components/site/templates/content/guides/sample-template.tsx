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
            반복 업무를 줄이는 서비스는 DocsHunt AI, 공급자와 이용자를 연결하는 플랫폼은 Airbnc 사업계획서 예시부터 보세요. 두 영문 PDF를
            비교하고 문제 인식, 실현 가능성, 성장 전략, 팀 구성에 넣을 내용을 확인할 수 있습니다.
          </p>
          <p className="sample-intro">
            PDF의 수치와 목표는 예시입니다. 내 계획서에는 직접 확인한 실적과 출처를 확인한 시장 자료를 쓰고, 예상치는 산정 근거와 함께
            적으세요.
          </p>
          <div className="sample-grid">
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
          <SampleWritingGuide />
        </div>
      </div>
    </PageDocument>
  );
}
