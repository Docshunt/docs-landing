import Link from "next/link";
import type { ReactNode } from "react";

import { BLOG_AUTHOR_PATH, dateToIso } from "@/seo/metadata";

type BlogPostMetaProps = {
  author: string;
  date: string;
  modifiedDate?: string | undefined;
  children?: ReactNode;
};

/** 글·안내 페이지 제목 아래 작성자와 게시·수정일 줄 */
export function BlogPostMeta({ author, date, modifiedDate, children }: BlogPostMetaProps) {
  return (
    <div className="blog-post-meta">
      <span>
        작성·검수 <Link href={BLOG_AUTHOR_PATH}>{author}</Link>
      </span>
      <time dateTime={dateToIso(date)}>게시 {date}</time>
      {modifiedDate && modifiedDate !== date ? <time dateTime={dateToIso(modifiedDate)}>수정 {modifiedDate}</time> : null}
      {children}
    </div>
  );
}
