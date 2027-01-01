"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { GUIDE_NAV_GROUPS } from "@/data/guides/nav";

import styles from "./site-footer.module.css";

type GroupProps = (typeof GUIDE_NAV_GROUPS)[number];

/** 좁은 화면에서는 접어 둔다. 검색엔진이 따라가는 링크라서 접혀 있어도 HTML에는 남긴다. */
function GuideGroup({ footerTitle, links }: GroupProps) {
  const listId = useId();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section>
      <h2>
        <span className={styles.wideTitle}>{footerTitle}</span>
        <button type="button" aria-controls={listId} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
          {footerTitle}
          <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h2>
      <ul id={listId} className={isOpen ? styles.open : undefined}>
        {links.map(({ href, footerLabel }) => (
          <li key={href}>
            <Link href={href}>{footerLabel}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 모든 화면이 함께 쓰는 푸터 */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <nav className={styles.guides} aria-label="지원사업 안내">
          {GUIDE_NAV_GROUPS.map((group) => (
            <GuideGroup key={group.title} {...group} />
          ))}
        </nav>
        <div className={styles.company}>
          <nav aria-label="서비스 안내">
            <Link href="/terms">이용약관</Link>
            <Link href="/privacy_policy">
              <b>개인정보 처리방침</b>
            </Link>
            <Link href="/business_info">사업자 정보 확인</Link>
            <a href="https://www.instagram.com/docshunt.ai/" target="_blank" rel="noreferrer">
              인스타그램
            </a>
          </nav>
          <p>주식회사 사페레아우데 · 대표 김성우 · 사업자등록번호 575-86-03204 · 통신판매업신고번호 제 2024-서울동작-0430 호</p>
          <p>서울시 동작구 상도로 55길 8, 창의키움관 302호 · 0507-0177-2162 · documents@docshunt.ai</p>
        </div>
      </div>
    </footer>
  );
}
