import type { ReactNode } from "react";

import { BlogHeader, DocshuntFooter } from "@/components/docshunt-blog-shell";
import { WebinarStrip } from "@/components/site/molecules/webinar-strip/webinar-strip";

type BlogPageShellProps = Readonly<{
  children: ReactNode;
  mainClassName: string;
  pageClassName?: string;
  /** 블로그 화면 맨 위에 웨비나 띠배너를 보여 준다. */
  showWebinarStrip?: boolean;
}>;

export function BlogPageShell({ children, mainClassName, pageClassName, showWebinarStrip = false }: BlogPageShellProps) {
  const pageClasses = ["page", "blog-page", pageClassName].filter(Boolean).join(" ");

  return (
    <div className={pageClasses}>
      {showWebinarStrip && <WebinarStrip />}
      <BlogHeader />
      <main className={mainClassName}>{children}</main>
      <DocshuntFooter />
    </div>
  );
}
