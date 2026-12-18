import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingSection } from "../../design-system/molecules";
import styles from "./home-landing.module.css";

const documents = {
  docshunt: "독스헌트",
  "library-alert": "작은도서관 알림 서비스",
  "repair-platform": "동네 수선 중개 플랫폼",
  "soil-sensor": "토양 센서",
} as const;

type Page = readonly [keyof typeof documents, number];

const rows: readonly { label: string; pages: readonly Page[] }[] = [
  {
    label: "첫째 줄",
    pages: [
      ["docshunt", 9],
      ["library-alert", 11],
      ["soil-sensor", 14],
      ["docshunt", 15],
      ["repair-platform", 5],
      ["soil-sensor", 9],
      ["docshunt", 11],
      ["library-alert", 16],
      ["repair-platform", 15],
      ["docshunt", 6],
      ["soil-sensor", 17],
      ["library-alert", 5],
      ["docshunt", 13],
      ["repair-platform", 12],
    ],
  },
  {
    label: "둘째 줄",
    pages: [
      ["soil-sensor", 13],
      ["docshunt", 16],
      ["repair-platform", 9],
      ["library-alert", 14],
      ["docshunt", 14],
      ["soil-sensor", 11],
      ["library-alert", 6],
      ["docshunt", 8],
      ["repair-platform", 16],
      ["soil-sensor", 19],
      ["docshunt", 3],
      ["library-alert", 3],
      ["repair-platform", 14],
      ["docshunt", 19],
    ],
  },
];

export function HomeResultSection() {
  return (
    <LandingSection className={`draft-story-section draft-result-section ${styles.result}`} labelledBy="draft-result-title">
      <div className="draft-result-preview">
        <LandingCopy
          titleId="draft-result-title"
          title={
            <>
              표와 그래프까지 갖춘
              <LandingBreak />
              사업계획서가 완성됩니다
            </>
          }
        >
          <LandingText>
            문항별 본문부터 일정표·예산표까지.
            <LandingBreak />
            초안을 검토하고 보완해 제출을 준비하세요.
          </LandingText>
          <a className={styles.sampleLink} href="/sample">
            사업계획서 작성 예시 보기
          </a>
        </LandingCopy>
        <div className={styles.pages}>
          {rows.map(({ label, pages }) => (
            <div
              className={styles.pagesViewport}
              key={label}
              role="region"
              aria-label={`독스헌트로 만든 사업계획서 예시 ${label}, ${pages.length}쪽`}
              tabIndex={0}
            >
              <div className={styles.pagesTrack}>
                {[false, true].map((copy) => (
                  <div className={styles.pagesGroup} key={String(copy)} aria-hidden={copy || undefined}>
                    {pages.map(([document, page]) => (
                      <img
                        key={`${document}-${page}`}
                        src={`/docshunt-assets/document-viewer-pages/business-plan-examples/${document}-page-${String(page).padStart(2, "0")}.webp`}
                        alt={copy ? "" : `독스헌트로 만든 ${documents[document]} 사업계획서 ${page}쪽`}
                        width="800"
                        height="1131"
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </LandingSection>
  );
}
