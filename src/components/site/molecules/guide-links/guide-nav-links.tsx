import Link from "next/link";

import { GUIDE_NAV } from "@/data/guides/nav";

/** 제목 하나와 안내 페이지 링크 줄. 링크를 따로 주지 않으면 안내 페이지 전체를 보여 준다. */
export function GuideNavLinks({
  title,
  links = GUIDE_NAV,
  className = "",
}: {
  title: string;
  links?: typeof GUIDE_NAV;
  className?: string;
}) {
  return (
    <nav className={`guide-nav-links ${className}`.trim()} aria-label={title}>
      <span className="guide-nav-links-title">{title}</span>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
