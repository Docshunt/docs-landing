import { PageDocument } from "@/components/site/layout/page-document";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { HwpxAppCta } from "@/components/site/molecules/hwpx-guide/hwpx-app-cta";
import { HWPX_GUIDE_DESCRIPTION, HWPX_GUIDE_TITLE, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";

export const metadata = buildPageMetadata({
  title: HWPX_GUIDE_TITLE,
  description: HWPX_GUIDE_DESCRIPTION,
  path: "/how_to_convert_hwpx",
});

export function HwpxGuidePageTemplate() {
  return (
    <PageDocument>
      <JsonLd
        data={webPageJsonLd({
          name: HWPX_GUIDE_TITLE,
          description: HWPX_GUIDE_DESCRIPTION,
          path: "/how_to_convert_hwpx",
        })}
      />
      <article className="legal-document">
        <header className="legal-title">
          <h1>HWP를 HWPX로 변환하는 방법</h1>
          <p>
            한컴오피스 한글에서 HWP 파일을 열고 [파일] → [다른 이름으로 저장하기]에서 ‘한글 표준 문서(.hwpx)’를 선택하세요. 원본은 따로
            보관하세요.
          </p>
          <p>
            <Link href="#docshunt-formats">독스헌트에 올리거나 내려받을 때 지원하는 형식</Link>
          </p>
          <p>
            <Link href="/">독스헌트 홈으로 돌아가기</Link>
          </p>
        </header>
        <section>
          <h2>1. 한글 프로그램(한컴 오피스) 사용</h2>
          <ol>
            <li>한컴오피스에서 .hwp 파일 열기.</li>
            <li>상단 메뉴에서 [파일] &gt; [다른 이름으로 저장하기]를 클릭.</li>
            <li>&apos;파일 형식&apos;을 ‘한글 표준 문서(.hwpx)’로 선택하고 저장.</li>
            <li>저장한 HWPX 파일을 다시 열어 표와 쪽 번호 확인.</li>
          </ol>
          <HwpxAppCta
            text="지원사업 양식을 변환하고 있었다면, 독스헌트에 그 공고의 양식이 이미 있는지 먼저 확인해 보세요."
            label="내 공고 양식 찾아보기"
            content="hwpx_after_steps"
          />
        </section>
        <section>
          <h2>2. 온라인 변환 사이트 이용</h2>
          <p>
            개인정보나 사업 기밀이 담긴 문서는 외부 사이트에 올리지 마세요. 공개 양식은{" "}
            <a href="https://www.polarisofficetools.com/hwp/convert/hwpx" target="_blank" rel="noreferrer">
              폴라리스 오피스 온라인 변환 도구(새 탭)
            </a>
            로 변환할 수 있습니다.
          </p>
        </section>
        <section>
          <h2>3. 변환 전에 확인할 점</h2>
          <ul>
            <li>변환 전 원본 .hwp 파일을 별도로 보관하세요.</li>
            <li>표, 글꼴, 이미지, 머리말과 쪽 번호가 변환 후에도 유지되는지 확인하세요.</li>
            <li>제출처가 요구하는 확장자를 확인하세요. 파일 이름의 .hwp만 .hwpx로 바꾸면 문서 형식은 그대로입니다.</li>
          </ul>
        </section>
        <section id="docshunt-formats" style={{ scrollMarginTop: 80 }}>
          <h2>독스헌트에서 사업계획서를 쓸 때도 변환해야 하나요?</h2>
          <p>
            양식을 먼저 변환할 필요는 없습니다. Pro 이상에서는 HWP와 HWPX 양식을 그대로 올릴 수 있고, 완성한 문서는 HWPX로 내려받습니다.
          </p>
          <p>
            양식에 어떤 내용을 채울지 고민된다면{" "}
            <Link href="/sample#sample-forms">초기창업패키지 일정표와 청년창업사관학교 매출 목표 작성 예시</Link>를 확인하세요.
          </p>
        </section>
        <p>
          사업계획서 작성 방법이 필요하다면 <Link href="/blog_list?category=business-plan-writing">사업계획서 작성법 아티클</Link>도 함께
          확인할 수 있습니다.
        </p>
        <HwpxAppCta
          text="공고 양식이 한글 파일인가요? 내용은 AI로 채워 보세요."
          label="공고 양식으로 초안 쓰기"
          note="양식 직접 올리기, 초안 전체 보기, AI 편집, 한글 파일 내려받기는 유료입니다."
          content="hwpx_end"
          boxed
        />
      </article>
    </PageDocument>
  );
}
