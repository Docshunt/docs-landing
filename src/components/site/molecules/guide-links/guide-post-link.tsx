import Link from "next/link";

import { writingLinkForPost } from "@/data/guides/blog-links";

export function GuidePostLink({ postSlug }: { postSlug: string }) {
  const guide = writingLinkForPost(postSlug);
  if (!guide) return null;

  return (
    <p className="guide-post-link">
      <Link href={guide.href}>{guide.label}</Link>
    </p>
  );
}
