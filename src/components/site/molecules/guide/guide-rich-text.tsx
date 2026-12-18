import Link from "next/link";
import type { ReactNode } from "react";

import { findBlogPost } from "@/data/docshunt-blogs";
import { findGuidePage } from "@/data/guides";
import { STATIC_SITEMAP_URLS } from "@/seo/sitemap-xml";

const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** 없는 페이지로 가는 내부 링크는 404가 되므로 빌드에서 막는다. 안내 페이지는 사이트맵 목록에 들어 있다. */
function assertInternalHref(href: string) {
  const [, guideSlug, sectionId] = href.match(/^\/guides\/([^/?#]+)#([\w-]+)$/) ?? [];
  if (guideSlug && findGuidePage(guideSlug)?.sections.some(({ id }) => id === sectionId)) return;
  const [, blogSlug] = href.match(/^\/blog_detail\/([^/?#]+)$/) ?? [];
  const exists = blogSlug ? Boolean(findBlogPost(blogSlug)) : STATIC_SITEMAP_URLS.some(({ loc }) => loc === href);
  if (!exists) throw new Error(`Guide links to a missing page: ${href}`);
}

export function GuideLink({ href, label, accessibleLabel }: { href: string; label: string; accessibleLabel?: string }) {
  if (href.startsWith("/")) {
    assertInternalHref(href);
    // Native navigation retains the destination fragment across guide pages.
    const InternalLink = href.includes("#") ? "a" : Link;
    return (
      <InternalLink href={href} aria-label={accessibleLabel}>
        {label}
      </InternalLink>
    );
  }
  return (
    <a href={href} aria-label={accessibleLabel} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

/** 문장 안의 `[글자](/주소)`를 링크로 그린다. */
export function GuideRichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const [whole, label = "", href = ""] = match;
    parts.push(text.slice(lastIndex, match.index));
    parts.push(<GuideLink href={href} key={match.index} label={label} />);
    lastIndex = match.index + whole.length;
  }
  parts.push(text.slice(lastIndex));
  return <>{parts}</>;
}
