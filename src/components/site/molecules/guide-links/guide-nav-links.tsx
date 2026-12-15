import Link from "next/link";

import { GUIDE_NAV } from "@/data/guides/nav";

/** 사이트 공통 '창업지원사업 안내' 링크 줄. 안내 페이지를 더하면 함께 늘어난다. */
export function GuideNavLinks({ title = "창업지원사업 안내", className = "" }: { title?: string; className?: string }) {
  return (
    <nav className={`guide-nav-links ${className}`.trim()} aria-label={title}>
      <span className="guide-nav-links-title">{title}</span>
      <ul>
        {GUIDE_NAV.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
