import { useState, type ReactNode } from "react";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import styles from "./support-match.module.css";

/** 아래에 곧 나올 사업이 이어지므로 처음에는 조금만 보인다. */
const FIRST_SIZE = 10;
const PAGE_SIZE = 30;

const SOURCE_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "K-Startup": { src: "/docshunt-assets/k-startup-logo.png", width: 184, height: 41 },
  기업마당: { src: "/docshunt-assets/bizinfo-logo.png", width: 120, height: 44 },
};

type MatchRowProps = {
  action: ReactNode;
  amount?: string | undefined;
  isToday?: boolean | undefined;
  meta: string;
  reason?: string | undefined;
  source?: string | undefined;
  target?: string | undefined;
  time?: string | undefined;
  title: ReactNode;
};

export function MatchRow({ action, amount, isToday, meta, reason, source, target, time, title }: MatchRowProps) {
  const logo = source ? SOURCE_LOGOS[source] : undefined;
  return (
    <li className={weekly.item}>
      <div className={weekly.txt}>
        <h3 className={weekly.itemTitle}>{title}</h3>
        {target && <p className={weekly.who}>{target}</p>}
        <p className={weekly.meta}>
          {logo ? <img className={styles.logo} {...logo} alt={source} loading="lazy" /> : source && `${source} · `}
          {time && (
            <>
              <span className={isToday ? styles.timeToday : undefined}>{time}</span> ·{" "}
            </>
          )}
          {meta}
        </p>
        {reason && <p className={styles.reason}>세부조건: {reason}</p>}
      </div>
      <div className={weekly.side}>{amount && <b>{amount}</b>}</div>
      {action}
    </li>
  );
}

type Group<Item> = { key: string; title: string; subtitle?: string; isToday?: boolean; items: readonly Item[] };

type MatchListProps<Item> = { groups: ReadonlyArray<Group<Item>>; renderItem: (item: Item, isToday: boolean) => ReactNode };

/** 묶음 제목은 전체 개수를 보여 주고, 줄은 "더 보기"로 늘려 보인다. */
export function MatchList<Item>({ groups, renderItem }: MatchListProps<Item>) {
  const [visible, setVisible] = useState(FIRST_SIZE);
  const total = groups.reduce((sum, { items }) => sum + items.length, 0);

  if (total === 0) {
    return (
      <div className={weekly.empty}>
        고른 조건에 맞는 공고가 없어요.
        <br />
        조건을 하나 빼고 다시 찾아보세요.
      </div>
    );
  }

  const starts = groups.map((_, index) => groups.slice(0, index).reduce((sum, { items }) => sum + items.length, 0));
  return (
    <>
      {groups.map(({ key, title, subtitle, isToday, items }, index) => {
        const room = visible - (starts[index] ?? 0);
        return room > 0 ? (
          <section className={`${weekly.day} ${isToday ? weekly.dayToday : ""}`} key={key}>
            <h2 className={weekly.dayHeading}>
              {title}
              {subtitle && <span>{subtitle}</span>}
              <em>{items.length}</em>
            </h2>
            <ul className={weekly.list}>{items.slice(0, room).map((item) => renderItem(item, Boolean(isToday)))}</ul>
          </section>
        ) : null;
      })}
      {total > visible && (
        <button type="button" className={styles.more} onClick={() => setVisible((count) => count + PAGE_SIZE)}>
          더 보기 <span>{total - visible}</span>
        </button>
      )}
    </>
  );
}
