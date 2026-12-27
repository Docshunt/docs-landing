import Link from "next/link";
import { useMemo, useState } from "react";

import { pickNotices, type MatchedNotice, type OpenNotice } from "@/data/startup-programs-2027/open-notices";
import { APP_URL } from "@/seo/metadata";

import styles from "./startup-programs-2027.module.css";

const VISIBLE_COUNT = 5;
const MORE_COUNT = 20;

function detailPath({ id }: OpenNotice) {
  return `/support-programs/${encodeURIComponent(id)}`;
}

/** 앱의 공고 상세에서 회사 정보와 지원 자격을 함께 본다. 로그인하지 않았으면 가입부터 한다. */
function eligibilityUrl({ id }: OpenNotice) {
  return `${APP_URL}/f/template?detailNoticeId=${encodeURIComponent(id)}`;
}

function NoticeRow({ match: { notice, status, reason } }: { match: MatchedNotice }) {
  return (
    <li className={styles.row}>
      <Link className={styles.rowLink} prefetch={false} href={detailPath(notice)}>
        <span className={styles.rowName}>{notice.title}</span>
        <span className={styles.rowMeta}>{[notice.closing, notice.type].filter(Boolean).join(" · ")}</span>
        {notice.target && <span className={styles.rowMeta}>{notice.target}</span>}
        {status === "check" && <span className={styles.rowCheck}>{reason}</span>}
      </Link>
    </li>
  );
}

type OpenNoticeResultsProps = {
  /** 모집 중인 공고를 불러오지 못했으면 null */
  matches: readonly MatchedNotice[] | null;
  now: Date;
  onCheck: () => void;
};

export function OpenNoticeResults({ matches, now, onCheck }: OpenNoticeResultsProps) {
  const [tab, setTab] = useState<"fit" | "check">("fit");
  const [visible, setVisible] = useState(VISIBLE_COUNT);
  const { picks, fit, check } = useMemo(() => {
    const picks = pickNotices(matches ?? [], now);
    const picked = new Set(picks.map(({ notice }) => notice.id));
    return {
      picks,
      fit: (matches ?? []).filter(({ status, notice }) => status === "fit" && !picked.has(notice.id)),
      check: (matches ?? []).filter(({ status }) => status === "check"),
    };
  }, [matches, now]);
  const active = tab === "fit" && fit.length > 0 ? "fit" : check.length > 0 ? "check" : "fit";
  const items = active === "fit" ? fit : check;
  const select = (next: "fit" | "check") => {
    setTab(next);
    setVisible(VISIBLE_COUNT);
  };

  return (
    <section className={styles.block} id="open-notices" aria-labelledby="open-notices-title">
      <h2 id="open-notices-title">지금 신청할 수 있어요</h2>
      {matches === null ? (
        <p className={styles.blockLead}>
          모집 중인 공고를 불러오지 못했어요. <Link href="/support-programs">최신 공고 목록</Link>에서 확인해 주세요.
        </p>
      ) : matches.length === 0 ? (
        <p className={styles.blockLead}>지금 모집 중인 공고 중에는 조건에 맞는 것이 없어요. 곧 나올 사업을 먼저 준비해 보세요.</p>
      ) : (
        <p className={styles.blockLead}>지역, 창업 시기, 나이, 분야가 맞는 공고예요. 다른 자격도 있으니 신청하기 전에 확인해 주세요.</p>
      )}

      {picks.length > 0 && (
        <ul className={styles.picks}>
          {picks.map(({ notice }) => (
            <li key={notice.id}>
              <span className={styles.pickMonth}>{notice.closing}</span>
              <h3>
                <Link prefetch={false} href={detailPath(notice)}>
                  {notice.title}
                </Link>
              </h3>
              <p>{[notice.type, notice.agency].filter(Boolean).join(" · ")}</p>
              {notice.target && <p className={styles.pickTarget}>{notice.target}</p>}
              <a
                className={styles.pickAction}
                href={eligibilityUrl(notice)}
                onClick={onCheck}
                aria-label={`${notice.title} 내 자격 자세히 확인하기`}
              >
                내 자격 자세히 확인하기
              </a>
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <>
          <div className={styles.tabs} role="group" aria-label="모집 중인 공고를 조건별로 보기">
            <button type="button" aria-pressed={active === "fit"} disabled={fit.length === 0} onClick={() => select("fit")}>
              {picks.length > 0 ? "더 볼 공고" : "조건이 맞아요"} <span>{fit.length}</span>
            </button>
            <button type="button" aria-pressed={active === "check"} disabled={check.length === 0} onClick={() => select("check")}>
              확인이 필요해요 <span>{check.length}</span>
            </button>
          </div>
          <ul className={styles.noticeList}>
            {items.slice(0, visible).map((match) => (
              <NoticeRow key={match.notice.id} match={match} />
            ))}
          </ul>
          {items.length > visible && (
            <button className={styles.more} type="button" onClick={() => setVisible((count) => count + MORE_COUNT)}>
              {Math.min(MORE_COUNT, items.length - visible)}개 더 보기
            </button>
          )}
        </>
      )}
    </section>
  );
}
