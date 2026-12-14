type BlogVerificationProps = {
  date: string;
  note: string;
  sources: { label: string; url: string }[];
};

/** 글·안내 페이지 아래 '작성 기준 및 출처' 상자 */
export function BlogVerification({ date, note, sources }: BlogVerificationProps) {
  return (
    <details className="blog-verification">
      <summary>작성 기준 및 출처 · {date}</summary>
      <p>{note}</p>
      <ul>
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
