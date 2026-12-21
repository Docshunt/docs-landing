import { GuideRichText } from "@/components/site/molecules/guide/guide-rich-text";
import type { GuideBlock } from "@/data/guides/types";

type GuideExampleProps = {
  example: Extract<GuideBlock, { type: "example" }>;
};

/** 고치기 전·고친 뒤 예시 문장. 실제 합격작이 아니라는 안내는 데이터에서 뺄 수 없게 여기에 고정한다. */
export function GuideExample({ example }: GuideExampleProps) {
  return (
    <div className="guide-example">
      <p className="guide-example-title">예시 · {example.title}</p>
      <dl>
        <dt>고치기 전</dt>
        <dd>{example.before}</dd>
        <dt>고친 뒤</dt>
        <dd>{example.after}</dd>
        {example.writingNotes && (
          <>
            <dt>근거로 준비할 자료</dt>
            <dd>
              <GuideRichText text={example.writingNotes.evidence} />
            </dd>
            <dt>공식 양식에서 찾기</dt>
            <dd>
              <GuideRichText text={example.writingNotes.formLocation} />
            </dd>
          </>
        )}
      </dl>
      <p className="guide-example-disclaimer">설명을 위해 만든 문장입니다. 실제 합격 사업계획서가 아니며 숫자도 가상입니다.</p>
    </div>
  );
}
