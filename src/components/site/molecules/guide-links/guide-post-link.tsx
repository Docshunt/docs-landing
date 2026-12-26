import Link from "next/link";

import { writingLinkForPost } from "@/data/guides/blog-links";

/** 본문에서 다른 화면으로 잇는 한 줄. text는 링크 앞에 두는 말이다. */
export function GuideLinkLine({ text, href, label }: { text?: string; href: string; label: string }) {
  return (
    <p className="guide-post-link">
      {text ? `${text} ` : null}
      <Link href={href}>{label}</Link>
    </p>
  );
}

export function GuidePostLink({ postSlug }: { postSlug: string }) {
  const guide = writingLinkForPost(postSlug);
  return guide ? <GuideLinkLine href={guide.href} label={guide.label} /> : null;
}
