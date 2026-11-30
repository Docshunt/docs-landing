"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import styles from "./webinar-strip.module.css";
import { WEBINAR_END, WEBINAR_POST_PATH } from "./webinar-strip-config";

export function WebinarStrip() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(Date.now() < WEBINAR_END));
    return () => window.cancelAnimationFrame(frame);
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
