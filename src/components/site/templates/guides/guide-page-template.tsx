import Link from "next/link";

import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { BlogPostMeta } from "@/components/site/molecules/blog/blog-post-meta";
import { BlogVerification } from "@/components/site/molecules/blog/blog-verification";
import { GuideProgramComparison } from "@/components/site/molecules/guide/guide-program-comparison";
import { GuideTable } from "@/components/site/molecules/guide/guide-table";
import { GuideCta, GuideTopCta } from "@/components/site/organisms/guide/guide-cta";
import { GuideFaq } from "@/components/site/organisms/guide/guide-faq";
import { GuideRelatedPosts } from "@/components/site/organisms/guide/guide-related-posts";
import { GuideBlockList, GuideSection, GuideShortcuts } from "@/components/site/organisms/guide/guide-section";
import { GuideStatus } from "@/components/site/organisms/guide/guide-status";

import { hasPassed } from "@/components/site/molecules/guide/has-passed";
import { JsonLd } from "@/components/json-ld";
import { guidePath } from "@/data/guides";
import type { GuidePage } from "@/data/guides/types";
import { BLOG_AUTHOR_NAME, breadcrumbJsonLd, faqPageJsonLd, guideArticleJsonLd } from "@/seo/metadata";

export function GuidePageTemplate({ guide }: { guide: GuidePage }) {
  const path = guidePath(guide.slug);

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
        <BlogPostMeta author={BLOG_AUTHOR_NAME} date={guide.datePublished} modifiedDate={guide.dateModified} />
        <div className="blog-detail-body">
          <div className="dh-seo-post guide-content">
            <GuideStatus status={guide.status} passed={hasPassed(guide.status.after?.at)} />
            <GuideShortcuts sections={guide.sections} />
            {guide.quickBranches ? (
              <section className="guide-quick-branches" aria-labelledby="quick-branches">
                <h2 id="quick-branches">{guide.quickBranches.title}</h2>
                <GuideProgramComparison items={guide.quickBranches.items} />
              </section>
            ) : null}
            {guide.summary && <GuideTable table={guide.summary} />}
            {!guide.hideTopCta ? <GuideTopCta campaign={guide.slug} button={guide.startButton} /> : null}
            {guide.companionLink ? (
              <p className="guide-post-link">
                {guide.companionLink.text} <Link href={guide.companionLink.href}>{guide.companionLink.label}</Link>
              </p>
            ) : null}
            <GuideBlockList blocks={guide.lead.map((text) => ({ type: "paragraph", text }))} keyPrefix="lead" campaign={guide.slug} />
            {guide.sections.map((section) => (
              <GuideSection key={section.id} section={section} campaign={guide.slug} />
            ))}
            <GuideCta text={guide.ctaText} campaign={guide.slug} button={guide.startButton} note={guide.ctaNote} />
            <GuideFaq faqs={guide.faqs} />
            <GuideRelatedPosts slugs={guide.relatedPostSlugs} />
          </div>
        </div>
        <BlogVerification date={guide.status.checkedAt} note={guide.verification.note} sources={guide.verification.sources} />
      </article>
    </BlogPageShell>
  );
}
