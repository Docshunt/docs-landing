import type { GuideFaq as GuideFaqItem } from "@/data/guides/types";

/** 화면 FAQ. FAQPage 구조화 데이터와 같은 문장을 쓴다. */
export function GuideFaq({ faqs }: { faqs: GuideFaqItem[] }) {
  return (
    <section aria-labelledby="faq">
      <h2 id="faq">자주 묻는 질문</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </section>
  );
}
