import Link from "next/link";

import { sampleWritingSections } from "@/data/sample-business-plans";

import styles from "./sample-writing-guide.module.css";

export function SampleWritingGuide() {
  return (
    <section className={styles.guide} aria-labelledby="sample-writing-title">
      <h2 id="sample-writing-title">사업계획서 문항별 작성법</h2>
      <p>PDF의 내용을 한국어 예문으로 풀었습니다. 지원사업에 제출할 때는 해당 공고의 양식과 평가항목을 먼저 확인하세요.</p>
      {sampleWritingSections.map(({ title, example, tip, source, page, section }) => (
        <section className={styles.item} key={title}>
          <h3>{title}</h3>
          <p>
            <strong>작성 예</strong> {example}
          </p>
          <p>
            <strong>내 계획서에 적용</strong> {tip}
          </p>
          <a href={`${source.href}#page=${page}`} target="_blank" rel="noopener noreferrer">
            {source.title} PDF {page}쪽 · {section} (새 탭)
          </a>
        </section>
      ))}
      <p className={styles.related}>
        지원사업의 실제 양식에 옮겨 쓰려면 <Link href="/guides/early-startup-package">초기창업패키지 사업계획서 가이드</Link>에서 항목별
        요구사항을 확인하세요. 문제를 뒷받침할 자료가 필요하다면{" "}
        <Link href="/blog_detail/customer-interview-evidence-business-plan">고객 인터뷰를 근거 문장으로 바꾸는 법</Link>을 참고하세요.
      </p>
    </section>
  );
}
