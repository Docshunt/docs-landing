"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import styles from "./webinar-strip.module.css";
import { WEBINAR_END, WEBINAR_POST_PATH } from "./webinar-strip-config";

export function WebinarStrip() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const remaining = WEBINAR_END - Date.now();
    if (remaining <= 0) {
      const frame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }
    // 페이지를 열어 둔 채 종료 시각이 지나도 숨긴다. setTimeout 최대 지연(약 24.8일)을 넘지 않게 자른다.
    const timer = window.setTimeout(() => setVisible(false), Math.min(remaining, 2_147_483_647));
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.strip}>
      <Link className={styles.link} href={WEBINAR_POST_PATH}>
        <span className={styles.tag}>무료 웨비나</span>
        <span className={styles.copy}>
          <span className={styles.date}>12월 15일(화) 저녁 7시</span>
          <span className={styles.title}>합격 사업계획서, 내 사업을 설명하는 한 문장부터</span>
        </span>
        <span className={styles.cta}>
          자세히 보기 <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  );
}
