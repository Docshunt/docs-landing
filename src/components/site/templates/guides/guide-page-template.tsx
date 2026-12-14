import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/json-ld";
import { findBlogPost } from "@/data/docshunt-blogs";
import { guidePath } from "@/data/guides";
import type { GuideBlock, GuidePage } from "@/data/guides/types";
import {
  APP_URL,
  BLOG_AUTHOR_NAME,
  BLOG_AUTHOR_PATH,
  breadcrumbJsonLd,
  buildPageMetadata,
  dateToIso,
  faqPageJsonLd,
  guideArticleJsonLd,
} from "@/seo/metadata";
import { STATIC_SITEMAP_URLS } from "@/seo/sitemap-xml";

const GUIDE_APP_URL = `${APP_URL}/business-plan`;
const GUIDE_CTA_LABEL = "기본 사업계획서 무료로 시작";
const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** 없는 페이지로 가는 내부 링크는 404가 되므로 빌드에서 막는다. 안내 페이지는 사이트맵 목록에 들어 있다. */
function assertInternalHref(href: string) {
  const [, blogSlug] = href.match(/^\/blog_detail\/([^/?#]+)$/) ?? [];
  const exists = blogSlug ? Boolean(findBlogPost(blogSlug)) : STATIC_SITEMAP_URLS.some(({ loc }) => loc === href);
  if (!exists) throw new Error(`Guide links to a missing page: ${href}`);
}

function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const [whole, label, href = ""] = match;
    parts.push(text.slice(lastIndex, match.index));
    if (href.startsWith("/")) {
      assertInternalHref(href);
      parts.push(
        <Link href={href} key={match.index}>
          {label}
        </Link>,
      );
    } else {
      parts.push(
        <a href={href} key={match.index} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    }
    lastIndex = match.index + whole.length;
  }
  parts.push(text.slice(lastIndex));
  return <>{parts}</>;
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case "list": {
      const items = block.items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ));
      return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "subheading":
      return <h3>{block.text}</h3>;
    case "example":
      return (
        <div className="guide-example">
          <p className="guide-example-title">예시 · {block.title}</p>
          <dl>
            <dt>고치기 전</dt>
            <dd>{block.before}</dd>
            <dt>고친 뒤</dt>
            <dd>{block.after}</dd>
          </dl>
          <p className="guide-example-disclaimer">설명을 위해 만든 문장입니다. 실제 합격 사업계획서가 아니며 숫자도 가상입니다.</p>
        </div>
      );
    case "note":
      return (
        <div className="dh-note">
          <p>
            <strong>{block.title}</strong> <RichText text={block.text} />
          </p>
        </div>
      );
    case "table":
      return (
        <figure className="guide-table">
          <div className="guide-table-scroll">
            <table className={block.columns.length > 3 ? "guide-table--wide" : undefined}>
              <caption>{block.caption}</caption>
              <thead>
                <tr>
                  {block.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th key={index} scope="row">
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td key={index}>
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <figcaption>{block.note}</figcaption> : null}
        </figure>
      );
  }
}

export function guideMetadata(guide: GuidePage): Metadata {
  return buildPageMetadata({
    title: guide.title,
    description: guide.description,
    path: guidePath(guide.slug),
    type: "article",
    keywords: guide.keywords,
  });
}

export function GuidePageTemplate({ guide }: { guide: GuidePage }) {
  const path = guidePath(guide.slug);
  const relatedPosts = guide.relatedPostSlugs.map((slug) => {
    const post = findBlogPost(slug);
    if (!post) throw new Error(`Guide ${guide.slug} lists a missing blog post: ${slug}`);
    return post;
  });

  return (
    <BlogPageShell mainClassName="blog-detail-main" pageClassName="blog-detail-page guide-page">
      <JsonLd data={guideArticleJsonLd(guide, path)} />
      <JsonLd data={faqPageJsonLd(guide.faqs, path)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: guide.heading, path },
        ])}
      />
      <article className="blog-detail-article">
        <h1>{guide.heading}</h1>
        <div className="blog-post-meta">
          <span>
            작성·검수 <Link href={BLOG_AUTHOR_PATH}>{BLOG_AUTHOR_NAME}</Link>
          </span>
          <time dateTime={dateToIso(guide.datePublished)}>게시 {guide.datePublished}</time>
          {guide.dateModified !== guide.datePublished ? (
            <time dateTime={dateToIso(guide.dateModified)}>수정 {guide.dateModified}</time>
          ) : null}
        </div>
        <div className="blog-detail-body">
          <div className="dh-seo-post guide-content">
            <div className="dh-callout dh-callout--yellow guide-status" role="note">
              <div className="dh-callout-content">
                <strong>{guide.status.title}</strong>
                <span>{guide.status.text}</span>
                <span className="guide-status-checked">마지막 확인 {guide.status.checkedAt}</span>
              </div>
            </div>
            <p className="guide-top-cta">
              <GuideAppLink appUrl={GUIDE_APP_URL} campaign={guide.slug} className="dh-cta-button">
                {GUIDE_CTA_LABEL}
              </GuideAppLink>
            </p>
            {guide.lead.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
            {guide.sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id}>{section.heading}</h2>
                {section.blocks.map((block, index) => (
                  <GuideBlockView block={block} key={`${section.id}-${index}`} />
                ))}
              </section>
            ))}
            <div className="dh-cta">
              <p>{guide.ctaText}</p>
              <GuideAppLink appUrl={GUIDE_APP_URL} campaign={guide.slug} className="dh-cta-button">
                {GUIDE_CTA_LABEL}
              </GuideAppLink>
            </div>
            <section aria-labelledby="faq">
              <h2 id="faq">자주 묻는 질문</h2>
              {guide.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </section>
            {relatedPosts.length ? (
              <section aria-labelledby="related-posts">
                <h2 id="related-posts">함께 보면 좋은 글</h2>
                <ul>
                  {relatedPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/blog_detail/${post.slug}`}>{post.title}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
        <details className="blog-verification">
          <summary>작성 기준 및 출처 · {guide.status.checkedAt}</summary>
          <p>{guide.verification.note}</p>
          <ul>
            {guide.verification.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </article>
    </BlogPageShell>
  );
}
