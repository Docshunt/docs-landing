"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEventHandler } from "react";

import { useLandingLoginStatus } from "@/components/landing-login-status";
import { APP_START_URL, APP_URL } from "@/seo/metadata";

import styles from "./site-header.module.css";

const NAV_LINKS = [
  { href: "/match", label: "내게 맞는 지원사업" },
  { href: "/pricing", label: "요금제 / 환급" },
  { href: "/blog_list", label: "블로그" },
  { href: "/updates", label: "업데이트" },
] as const;

type SiteHeaderProps = {
  onLogoClick?: MouseEventHandler<HTMLAnchorElement>;
  onStart?: MouseEventHandler<HTMLAnchorElement>;
};

/** 모든 화면이 함께 쓰는 상단바. `site-header`는 위쪽 띠배너가 상단바를 내릴 때 찾는 이름이다. */
export function SiteHeader({ onLogoClick, onStart }: SiteHeaderProps) {
  const pathname = usePathname();
  const loggedIn = useLandingLoginStatus();
  const menu = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    // 아이폰은 빈 곳을 눌러도 click이 오지 않아서 pointerdown으로 듣는다.
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node && menu.current?.contains(event.target))) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menu.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const links = NAV_LINKS.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>
      {label}
    </Link>
  ));

  return (
    <header className={`site-header ${styles.header}`} aria-label="독스헌트 사이트 내비게이션">
      <div className={styles.inner}>
        <Link className={styles.logo} href="/" aria-label="독스헌트 홈" {...(onLogoClick && { onClick: onLogoClick })}>
          <img src="/docshunt-assets/docshunt-logo.svg" alt="DocsHunt" width="160" height="25" />
        </Link>
        <nav className={styles.nav} aria-label="주요 메뉴">
          {links}
        </nav>
        <a className={styles.start} href={loggedIn ? APP_URL : APP_START_URL} onClick={loggedIn ? undefined : onStart}>
          {loggedIn ? "앱으로 가기" : "무료로 시작하기"}
        </a>
        <div ref={menu} className={styles.menu}>
          <button
            type="button"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width={24} height={24}>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <nav id="mobile-menu" aria-label="모바일 메뉴" hidden={!menuOpen}>
            {links}
          </nav>
        </div>
      </div>
    </header>
  );
}
