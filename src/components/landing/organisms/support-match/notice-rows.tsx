import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";

import { daysLeft, namesField, type MajorItem, type SortId } from "@/data/startup-programs-2027/listing/listing";
import { programAgency } from "@/data/startup-programs-2027/listing/agencies";
import lastAmounts from "@/data/startup-programs-2027/listing/last-amounts.json";
import { FIELDS, type Conditions, type MatchedProgram } from "@/data/startup-programs-2027/match";
import type { MatchedNotice, OpenNotice } from "@/data/startup-programs-2027/open-notices";
import { budgetLabel, officeLabel, shortWhenLabel, whenLabel, type ProgramDetails } from "@/data/startup-programs-2027/report";

import { NoticeMeta } from "./agency-logo";
import styles from "./support-match.module.css";

const LAST_AMOUNTS: Readonly<Record<string, string>> = lastAmounts;

const noticeHref = ({ id }: OpenNotice) => `/support-programs/${encodeURIComponent(id)}`;
const regionLabel = (regions: readonly string[]) => regions.join("·") || "전국";

export function ddayLabel(days: number) {
  return ["오늘 마감", "내일 마감"][days] ?? `D-${days}`;
}

function NoticeTitle({ notice, children }: { notice: OpenNotice; children?: ReactNode }) {
  return (
    <h3>
      <Link prefetch={false} href={noticeHref(notice)}>
        {children ?? notice.title}
      </Link>
    </h3>
  );
}

type GroupHeadingProps = { title: string; note?: string | undefined; count: number; isHot?: boolean };

function GroupHeading({ title, note, count, isHot }: GroupHeadingProps) {
  return (
    <li className={`${styles.group} ${isHot ? styles.groupHot : ""}`}>
      <h3>
        {title}
        {note && <small>{note}</small>}
      </h3>
      <span>{count}개</span>
    </li>
  );
}

type NoticeRowProps = { match: MatchedNotice; now: Date; showReason: boolean; sort: SortId };

/** 마감순에서는 날짜가 묶음 제목에 있으므로 시각만 적는다. */
function NoticeRow({ match: { notice, reason }, now, showReason, sort }: NoticeRowProps) {
  const { agency, amount, closesAt, closing, closingTime, regions, source, target, type } = notice;
  const days = closesAt ? daysLeft(closesAt, now) : null;
  const due =
    days === null
      ? sort !== "end" && closing
      : sort === "end"
        ? closingTime?.replace("까지", " 마감")
        : `${ddayLabel(days)}${days > 1 ? ` · ${closing}` : ""}`;
  return (
    <li className={styles.row}>
      <div className={styles.text}>
        <NoticeTitle notice={notice} />
        {target && <p className={styles.target}>{target}</p>}
        <NoticeMeta agency={agency} source={source} title={notice.title} items={[regionLabel(regions), type]}>
          {due && (days !== null && days < 4 ? <b>{due}</b> : due)}
        </NoticeMeta>
        {showReason && reason && <p className={styles.reason}>세부조건: {reason}</p>}
      </div>
      {amount && <span className={styles.amount}>{amount}</span>}
    </li>
  );
}

type NoticeListProps = {
  conditions: Conditions;
  /** 대학·연구소도 신청하는 연구과제. 맨 아래에 묶는다. */
  joint: readonly MatchedNotice[];
  matches: readonly MatchedNotice[];
  now: Date;
  /** 검색 결과는 나누지 않고 보인다. */
  isPlain: boolean;
  showReason: boolean;
  size: number;
  sort: SortId;
};

function headingOf(
  { notice }: MatchedNotice,
  { conditions, isPlain, now, sort }: Pick<NoticeListProps, "conditions" | "isPlain" | "now" | "sort">,
) {
  if (isPlain) return null;
  if (sort === "end") {
    const days = notice.closesAt ? daysLeft(notice.closesAt, now) : null;
    if (days === null) return { title: notice.closing };
    return days < 2 ? { title: ddayLabel(days), note: notice.closing, isHot: true } : { title: notice.closing, note: `D-${days}` };
  }
  if (sort !== "best") return null;
  return fieldHeading(notice, conditions);
}

function fieldHeading(item: { fields?: readonly string[] }, conditions: Conditions) {
  const { fields } = conditions;
  if (fields.length === 0) return null;
  if (!namesField(item, conditions)) return { title: "그 밖의 공고" };
  return { title: `${fields.length > 1 ? "고른 분야" : (FIELDS.find(({ id }) => id === fields[0])?.label ?? "")} 공고` };
}

type Heading = { title: string; note?: string; isHot?: boolean };

/** 앞 줄과 제목이 달라지는 곳마다 묶음 제목을 넣는다. 개수는 접힌 줄까지 센다. */
function withHeadings<Item>(
  items: readonly Item[],
  size: number,
  headingFor: (item: Item) => Heading | null,
  renderRow: (item: Item) => ReactNode,
) {
  const headings = items.map(headingFor);
  return items.slice(0, size).flatMap((item, index) => {
    const heading = headings[index];
    const row = renderRow(item);
    if (!heading || headings[index - 1]?.title === heading.title) return [row];
    const count = headings.filter((other) => other?.title === heading.title).length;
    return [<GroupHeading key={`group-${heading.title}`} {...heading} count={count} />, row];
  });
}

export function NoticeList({ conditions, joint, matches, now, isPlain, showReason, size, sort }: NoticeListProps) {
  const row = (match: MatchedNotice) => <NoticeRow key={match.notice.id} match={match} now={now} showReason={showReason} sort={sort} />;
  const jointRoom = size - matches.length;
  return (
    <ul className={styles.list}>
      {withHeadings(matches, size, (match) => headingOf(match, { conditions, isPlain, now, sort }), row)}
      {joint.length > 0 && jointRoom > 0 && (
        <>
          <GroupHeading title="대학·연구소도 신청하는 연구과제" count={joint.length} />
          {joint.slice(0, jointRoom).map((match) => (
            <NoticeRow key={match.notice.id} match={match} now={now} showReason={showReason} sort="best" />
          ))}
        </>
      )}
    </ul>
  );
}

type ProgramControls = {
  details: ProgramDetails;
  /** 펼친 사업 번호 */
  opened: number | null;
  onToggle: (id: number) => void;
};

/** 통합공고 사업은 상세 화면이 없어 누른 자리에서 내용을 펼친다. */
function ProgramTitle({
  match: { program },
  opened,
  onToggle,
  panelId,
}: Omit<ProgramControls, "details"> & { match: MatchedProgram; panelId: string }) {
  const isOpen = opened === program.id;
  return (
    <h3>
      <button type="button" aria-expanded={isOpen} aria-controls={isOpen ? panelId : undefined} onClick={() => onToggle(program.id)}>
        {program.name}
      </button>
    </h3>
  );
}

function ProgramPanel({ match: { program }, details, id }: { match: MatchedProgram; details: ProgramDetails; id: string }) {
  const detail = details[program.id];
  const items = [
    ["지원내용", detail?.support],
    ["지원대상", program.target],
    ["공고 시기", whenLabel(program)],
    ["지원금", LAST_AMOUNTS[program.id] && `${LAST_AMOUNTS[program.id]} (작년 기준)`],
    ["전체 예산", budgetLabel(program)],
    ["담당", officeLabel(program, detail)],
  ].filter(([, value]) => value);
  return (
    <div className={styles.panel} id={id}>
      {detail?.overview && <p>{detail.overview}</p>}
      <dl>
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProgramRow({ match, isLinked, ...controls }: ProgramControls & { match: MatchedProgram; isLinked: boolean }) {
  const { program, reason } = match;
  const row = useRef<HTMLLIElement>(null);
  const panelId = `program-panel-${program.id}`;
  const isReady = Boolean(controls.details[program.id]);

  // PDF에서 고른 사업. 내용이 들어와 길이가 달라진 뒤에 옮긴다.
  useEffect(() => {
    if (isLinked && isReady) row.current?.scrollIntoView({ block: "start" });
  }, [isLinked, isReady]);

  return (
    <li ref={row} className={`${styles.row} ${styles.programRow}`} id={`program-${program.id}`}>
      <div className={styles.text}>
        <ProgramTitle match={match} panelId={panelId} {...controls} />
        <p className={styles.target}>{program.target}</p>
        <NoticeMeta agency={programAgency(program.agency)} items={[program.region, program.type]} />
        {reason && <p className={styles.reason}>세부조건: {reason}</p>}
      </div>
      <span className={styles.when}>{shortWhenLabel(program)}</span>
      {controls.opened === program.id && <ProgramPanel match={match} details={controls.details} id={panelId} />}
    </li>
  );
}

type ProgramListProps = ProgramControls & {
  conditions: Conditions;
  isRolling: (match: MatchedProgram) => boolean;
  linked: number | null;
  matches: readonly MatchedProgram[];
  size: number;
};

export function ProgramList({ conditions, isRolling, linked, matches, size, ...controls }: ProgramListProps) {
  return (
    <ul className={styles.list}>
      {withHeadings(
        matches,
        size,
        (match) => (isRolling(match) ? { title: "수시 모집" } : fieldHeading(match.program, conditions)),
        (match) => (
          <ProgramRow key={match.program.id} match={match} isLinked={linked === match.program.id} {...controls} />
        ),
      )}
    </ul>
  );
}

/** 오른쪽 '이번 주 마감' 줄 */
export function ClosingRow({ match: { notice }, now }: { match: MatchedNotice; now: Date }) {
  const days = notice.closesAt ? daysLeft(notice.closesAt, now) : 0;
  return (
    <li>
      <div className={styles.text}>
        <NoticeTitle notice={notice} />
        <NoticeMeta agency={notice.agency} source={notice.source} title={notice.title} items={[regionLabel(notice.regions), notice.type]} />
      </div>
      <span className={`${styles.end} ${styles.endHot}`}>
        <b>{["오늘", "내일"][days] ?? `D-${days}`}</b>
        {days < 2 && notice.closingTime && <small>{notice.closingTime}</small>}
      </span>
    </li>
  );
}

/** 오른쪽 '상시 모집' 줄 */
export function AlwaysRow({ match: { notice } }: { match: MatchedNotice }) {
  return (
    <li>
      <div className={styles.text}>
        <NoticeTitle notice={notice} />
        <NoticeMeta
          agency={notice.agency}
          source={notice.source}
          items={[notice.closing, regionLabel(notice.regions)]}
          showAgency={false}
        />
      </div>
      <em className={styles.sideAmount}>{/최대 [\d,.]+(?:억|만)원/.exec(notice.amount ?? "")?.[0]}</em>
    </li>
  );
}

/** 오른쪽 '주요 지원사업' 줄. 공고가 열리면 시기 대신 마감일을 보인다. */
export function MajorRow({ item, now, ...controls }: ProgramControls & { item: MajorItem; now: Date }) {
  if ("notice" in item) {
    const { notice, name } = item;
    const days = notice.closesAt ? daysLeft(notice.closesAt, now) : 0;
    return (
      <li>
        <div className={styles.text}>
          <NoticeTitle notice={notice}>{name}</NoticeTitle>
          <NoticeMeta agency={notice.agency} source={notice.source} title={notice.title} items={[]} showAgency={false}>
            <em>{notice.amount}</em>
          </NoticeMeta>
        </div>
        <span className={`${styles.end} ${days < 4 ? styles.endHot : styles.endOpen}`}>
          <b>{ddayLabel(days)}</b>
          <small>{notice.closing}</small>
        </span>
      </li>
    );
  }
  const { program } = item.match;
  const panelId = `major-panel-${program.id}`;
  return (
    <li className={styles.programRow}>
      <div className={styles.text}>
        <ProgramTitle match={item.match} panelId={panelId} {...controls} />
        <NoticeMeta agency={programAgency(program.agency)} items={[]} showAgency={false}>
          <em>{LAST_AMOUNTS[program.id]}</em>
        </NoticeMeta>
      </div>
      <span className={styles.end}>
        <b>{shortWhenLabel(program)}</b>
      </span>
      {controls.opened === program.id && <ProgramPanel match={item.match} details={controls.details} id={panelId} />}
    </li>
  );
}
