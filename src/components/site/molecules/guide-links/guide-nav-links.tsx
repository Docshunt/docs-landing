import Link from "next/link";

import { GUIDE_PAGES, guidePath } from "@/data/guides";

/** 사이트 공통 '창업지원사업 안내' 링크 줄. 안내 페이지를 더하면 함께 늘어난다. */
export function GuideNavLinks({ title = "창업지원사업 안내", className = "" }: { title?: string; className?: string }) {
  return (
    <nav className={`guide-nav-links ${className}`.trim()} aria-label={title}>
      <span className="guide-nav-links-title">{title}</span>
      <ul>
        {GUIDE_PAGES.map((guide) => (
          <li key={guide.slug}>
            <Link href={guidePath(guide.slug)}>{guide.heading}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
