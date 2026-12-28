import { GuideRichText } from "@/components/site/molecules/guide/guide-rich-text";
import { GuideTable } from "@/components/site/molecules/guide/guide-table";
import type { GuideBlock } from "@/data/guides/types";

import styles from "./guide-filled-form.module.css";

type GuideFilledFormProps = {
  example: Extract<GuideBlock, { type: "filledForm" }>;
};

/** 채운 양식 한 칸과 설명. '가상 예시' 표시는 데이터에서 뺄 수 없게 여기에 고정한다. */
export function GuideFilledForm({ example }: GuideFilledFormProps) {
  const notes = [
    { label: "초안에서 고친 곳", text: example.fixed },
    { label: "왜 이렇게 썼나", text: example.why },
    { label: "내 사업으로 바꿀 곳", text: example.swap },
  ];

  return (
    <div className={styles.example}>
      <h3 className={styles.title}>{example.title}</h3>
      <div className={styles.paper}>
        <p className={styles.badge}>가상 예시</p>
        {example.content.map((part, index) =>
          part.type === "table" ? (
            <GuideTable key={index} table={part} />
          ) : (
            <div className={styles.points} key={index}>
              <h4>{part.heading}</h4>
              <ul>
                {part.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ),
        )}
      </div>
      <dl className={styles.notes}>
        {notes.map(({ label, text }) =>
          text ? (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <GuideRichText text={text} />
              </dd>
            </div>
          ) : null,
        )}
      </dl>
    </div>
  );
}
