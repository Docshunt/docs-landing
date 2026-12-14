import Link from "next/link";

import { findBlogPost } from "@/data/docshunt-blogs";

/** 함께 볼 블로그 글. 없는 slug면 빌드가 실패한다. */
export function GuideRelatedPosts({ slugs }: { slugs: string[] }) {
  const posts = slugs.map((slug) => {
    const post = findBlogPost(slug);
    if (!post) throw new Error(`Guide lists a missing blog post: ${slug}`);
    return post;
  });
  if (!posts.length) return null;

  return (
    <section aria-labelledby="related-posts">
      <h2 id="related-posts">함께 보면 좋은 글</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog_detail/${post.slug}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
