import type { ReactNode } from "react";

import { SiteHeader } from "@/components/site/organisms/site-header/site-header";
import { SiteFooter } from "@/components/site/organisms/site-footer/site-footer";
import { StartupProgramsStrip } from "@/components/site/molecules/startup-programs-strip/startup-programs-strip";

type BlogPageShellProps = Readonly<{
  children: ReactNode;
  mainClassName: string;
  pageClassName?: string;
  /** 화면 맨 위에 2027년 창업지원사업 띠배너를 보여 준다. */
  showTopStrip?: boolean;
}>;

export function BlogPageShell({ children, mainClassName, pageClassName, showTopStrip = false }: BlogPageShellProps) {
  const pageClasses = ["page", "blog-page", pageClassName].filter(Boolean).join(" ");

  return (
    <div className={pageClasses}>
      {showTopStrip && <StartupProgramsStrip />}
      <SiteHeader />
      <main className={mainClassName}>{children}</main>
      <SiteFooter />
    </div>
  );
}
