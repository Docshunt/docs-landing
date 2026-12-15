import Link from "next/link";

import { GUIDE_NAV, GUIDE_NAV_GROUPS } from "@/data/guides/nav";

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

/** 사이트 공통 푸터 링크. nav.ts의 묶음 순서대로 제목과 링크 줄을 하나씩 둔다. */
export function FooterGuideLinks() {
  return GUIDE_NAV_GROUPS.map(({ title, links }) => (
    <GuideNavLinks key={title} title={title} links={links} className="footer-guide-links" />
  ));
}
