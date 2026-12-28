import Link from "next/link";

import styles from "./startup-programs-strip.module.css";

/** 화면 맨 위에서 2027년 창업지원사업 찾기로 보내는 띠배너 */
export function StartupProgramsStrip() {
  return (
    <div className={styles.strip}>
      <Link className={styles.link} href="/match">
        <span className={styles.copy}>
          <span className={styles.date}>2027년 창업지원사업</span>
          <span className={styles.title}>통합공고에서 내게 맞는 사업만 골라 보세요</span>
        </span>
        <span className={styles.cta}>
          내게 맞는 사업 찾기 <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  );
}
