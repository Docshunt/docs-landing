import Link from "next/link";

import { guidePath } from "@/data/guides";
import { guideForBlogPost } from "@/data/guides/blog-links";

/** 블로그 글 맨 위 한 줄. 이 글이 다루는 사업의 상설 안내로 보낸다. */
export function GuidePostLink({ postSlug }: { postSlug: string }) {
  const guide = guideForBlogPost(postSlug);
  if (!guide) return null;

  return (
    <p className="guide-post-link">
      전체 정리: <Link href={guidePath(guide.slug)}>{guide.heading}</Link>
    </p>
  );
}
