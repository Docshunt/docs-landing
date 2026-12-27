import Link from "next/link";

import { monthLabel, type StartupProgram } from "@/data/startup-programs-2027/match";
import type { OpenNotice } from "@/data/startup-programs-2027/open-notices";

import styles from "./startup-programs-2027.module.css";

const NOTICE_URL = "https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do?pbancClssCd=PBC010&schM=view&pbancSn=180009";

export function ClosingNotices({ notices }: { notices: readonly OpenNotice[] }) {
  if (notices.length === 0) return null;
  return (
    <section className={styles.overview} aria-labelledby="closing-notices-title">
      <h2 id="closing-notices-title">곧 마감하는 공고</h2>
      <ul className={styles.noticeList}>
        {notices.map((notice) => (
          <li className={styles.row} key={notice.id}>
            <Link className={styles.rowLink} prefetch={false} href={`/support-programs/${encodeURIComponent(notice.id)}`}>
              <span className={styles.rowName}>{notice.title}</span>
              <span className={styles.rowMeta}>{[notice.closing, notice.type].filter(Boolean).join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={styles.moreLink} href="/this-week">
        이번 주 마감 공고 모두 보기
      </Link>
    </section>
  );
}

export function ProgramOverview({ months }: { months: ReadonlyArray<{ month: string; programs: readonly StartupProgram[] }> }) {
  return (
    <section className={styles.overview} aria-labelledby="programs-overview-title">
      <h2 id="programs-overview-title">2027년 상반기에 나올 주요 사업</h2>
      <p>전국에서 지원할 수 있는 사업화 자금을 예산이 큰 순서로 모았어요</p>
      {months.map(({ month, programs }) => (
        <section className={styles.month} key={month}>
          <h3>{monthLabel(month)}</h3>
          <ul>
            {programs.map((program) => (
              <li className={styles.overviewRow} key={program.id}>
                <span className={styles.rowName}>{program.name}</span>
                <span className={styles.rowMeta}>{program.target}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

export function ProgramNotice() {
  return (
    <p className={styles.notice}>
      나올 사업은 중소벤처기업부가 2026년 12월 24일에 낸{" "}
      <a href={NOTICE_URL} target="_blank" rel="noreferrer">
        2027년 창업지원사업 통합공고
      </a>
      를, 모집 중인 공고는 K-Startup과 기업마당 공고를 기준으로 골랐어요. 일정과 자격은 바뀔 수 있으니 신청하기 전에 개별 공고를 꼭 확인해
      주세요.
    </p>
  );
}
