import Link from "next/link";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/json-ld";
import { landingStartUrl } from "@/components/landing/data/start-url";
import { NoticePublisher } from "@/components/landing/organisms/support-match/agency-logo";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { SupportProgramBackLink } from "@/components/site/organisms/support-programs/support-program-back-link";
import { SupportProgramGuideLink } from "@/components/site/organisms/support-programs/support-program-guide-link";
import { smartFactoryLinks } from "@/data/guides/notice-programs";
import { APP_URL, breadcrumbJsonLd, webPageJsonLd } from "@/seo/metadata";
import { isSupportProgramClosed } from "@/seo/support-programs-xml";
import {
  type SupportProgram,
  formatSupportProgramDeadline,
  safePostingUrl,
  supportProgramDeadline,
  supportProgramDescription,
  supportProgramId,
  supportProgramPath,
  supportProgramSourceLabel,
} from "@/server/support-programs";

type SummaryBlock = { kind: "heading"; text: string } | { kind: "list"; items: string[] } | { kind: "text"; text: string };

// 공고 요약은 "## 제목"과 "- 항목"만 쓰는 짧은 마크다운이다. HTML로 넣지 않고 글자로만 그린다.
function summaryBlocks(markdown: string | null | undefined): SummaryBlock[] {
  const blocks: SummaryBlock[] = [];
  for (const rawLine of (markdown ?? "").split("\n")) {
    const line = rawLine.trim().replace(/\*\*(.+?)\*\*/g, "$1");
    if (!line) continue;
    const heading = line.match(/^#{1,6}\s+(.+)$/);
    const item = line.match(/^(?:[-*]|\d+\.)\s+(.+)$/);
    const last = blocks.at(-1);
    if (heading) blocks.push({ kind: "heading", text: heading[1] ?? "" });
    else if (item && last?.kind === "list") last.items.push(item[1] ?? "");
    else if (item) blocks.push({ kind: "list", items: [item[1] ?? ""] });
    else blocks.push({ kind: "text", text: line });
  }
  return blocks;
}

type Fact = { name: string; value: string; note?: ReactNode };
/** 이보다 긴 값("강원 춘천시, 강원 원주시 …")은 작은 글씨로 적는다. */
const LONG_FACT = 22;

/** 공고를 이미 읽고 누르므로 앱의 공고 상세를 거치지 않고 바로 그 공고의 작성 화면을 연다. */
function draftCta({ hasApplicationForm }: SupportProgram, id: string, deadline: string | undefined) {
  const until = deadline ? `${deadline} 마감` : "";
  if (hasApplicationForm === false) {
    return {
      appUrl: landingStartUrl(APP_URL, ""),
      title: "기본 사업계획서 초안 만들기",
      note: [until, "이 공고에는 사업계획서 양식이 없어요"].filter(Boolean).join(" · "),
    };
  }
  return {
    appUrl: `${APP_URL}/start?notice=${encodeURIComponent(id)}`,
    title: "이 공고, 지금 준비해 보세요",
    note: undefined,
  };
}

export function SupportProgramDetailTemplate({ program }: { program: SupportProgram }) {
  const id = supportProgramId(program);
  const path = supportProgramPath(id);
  const description = supportProgramDescription(program);
  const factory = smartFactoryLinks(id, program.postingUrl);
  const postingUrl = safePostingUrl(factory?.notice ?? program.postingUrl);
  const supportContent = program.supportContent;
  const deadline = formatSupportProgramDeadline(program);
  const now = new Date();
  const closed = isSupportProgramClosed(program, now);
  const due = supportProgramDeadline(program, now);
  const conditions = program.conditions ?? [];
  const attachmentNames = program.attachmentNames ?? [];
  const summary = summaryBlocks(program.announcementSummary?.markdown);
  const cta = draftCta(program, id, deadline);
  const dday = due && <em className="support-program-dday">{due.dday}</em>;
  const publisher = {
    agency: program.organizingAgency ?? undefined,
    source: supportProgramSourceLabel(program.source),
    title: program.title,
  };
  const facts: Fact[] = [
    {
      name: "마감일",
      value: due?.date ?? deadline,
      note: closed ? (
        <span className="support-program-closed">접수 마감</span>
      ) : (
        due && (
          <>
            {dday}
            {due.time && ` · ${due.time}까지`}
          </>
        )
      ),
    },
    {
      name: "접수 조건",
      value: closed ? undefined : program.applicationPeriodLabel,
      note: "현재 접수 여부는 수행기관에 확인하세요.",
    },
    { name: "지원금", value: program.supportAmount },
    { name: "지역", value: program.region },
  ].flatMap(({ value, ...fact }) => (value && value !== "-" ? [{ ...fact, value }] : []));
  const hasForm = program.hasApplicationForm !== false;

  return (
    <BlogPageShell mainClassName="support-program-detail-main" pageClassName="support-programs-page">
      <JsonLd data={webPageJsonLd({ name: program.title, description, path })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "지원사업 공고", path: "/support-programs" },
          { name: program.title, path },
        ])}
      />
      <article className="support-program-detail">
        <SupportProgramBackLink />
        <NoticePublisher {...publisher} />
        <h1>{program.title}</h1>
        <p className="support-program-summary">{description}</p>
        <SupportProgramGuideLink id={id} title={program.title} agency={program.organizingAgency} closed={closed} />
        {facts.length > 0 && (
          <dl className={`support-program-stats${!closed && due?.isSoon ? " is-soon" : ""}`}>
            {facts.map(({ name, value, note }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <b className={value.length > LONG_FACT ? "is-long" : undefined}>{value}</b>
                  {note && <span>{note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {supportContent.length ? (
          <section className="support-program-content">
            <h2>지원 내용</h2>
            {supportContent.map((content, index) => (
              <p key={`${index}-${content}`}>{content}</p>
            ))}
          </section>
        ) : null}
        {conditions.length ? (
          <section className="support-program-content">
            <h2>신청 자격</h2>
            <dl className="support-program-facts support-program-conditions">
              {conditions.map((condition) => (
                <div key={`${condition.label}-${condition.value}`}>
                  <dt>{condition.label}</dt>
                  <dd>{condition.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        {summary.length ? (
          <section className="support-program-content support-program-outline">
            <h2>공고 요약</h2>
            {summary.map((block, index) =>
              block.kind === "heading" ? (
                <h3 key={`${index}-${block.text}`}>{block.text}</h3>
              ) : block.kind === "list" ? (
                <ul key={`${index}-${block.items[0]}`}>
                  {block.items.map((item, itemIndex) => (
                    <li key={`${itemIndex}-${item}`}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={`${index}-${block.text}`}>{block.text}</p>
              ),
            )}
          </section>
        ) : null}
        {attachmentNames.length ? (
          <section className="support-program-content">
            <h2>공고 첨부 서류</h2>
            <ul className="support-program-attachments">
              {attachmentNames.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <p className="support-program-note">첨부 서류는 원문 공고에서 내려받을 수 있습니다.</p>
          </section>
        ) : null}
        <p className="support-program-note">
          독스헌트가 공고문을 요약한 내용입니다. 신청 전에 원문 공고에서 자격과 마감 시간을 꼭 다시 확인하세요.
        </p>
        {postingUrl ? (
          <div className="support-program-sources">
            <a className="support-program-original" href={postingUrl} target="_blank" rel="noreferrer">
              {factory ? "중기부 원문 공고 보기" : "원문 공고 보기"}
            </a>
            {factory ? (
              <a className="support-program-original" href={factory.portal} target="_blank" rel="noreferrer">
                {closed ? "스마트공장 사업관리시스템" : "스마트공장 신청 포털"}
              </a>
            ) : null}
          </div>
        ) : null}
      </article>
      <aside className="support-program-floating-cta" aria-label={closed ? "모집 중인 공고 바로가기" : "사업계획서 만들기 바로가기"}>
        {closed ? (
          <>
            <div className="support-program-floating-copy">
              <strong>접수가 끝난 공고예요</strong>
              <GuideAppLink
                className="support-program-floating-link"
                appUrl={cta.appUrl}
                source="support_program"
                campaign={id}
                content="closed"
              >
                {hasForm ? "이 양식으로 사업계획서 만들기" : "기본 사업계획서 만들기"}
              </GuideAppLink>
            </div>
            <Link className="support-program-floating-btn" href="/match">
              모집 중 공고 보기
            </Link>
          </>
        ) : (
          <>
            <div className={`support-program-floating-copy${due?.isSoon ? " is-soon" : ""}`}>
              <strong>{cta.title}</strong>
              {cta.note ? (
                <span>{cta.note}</span>
              ) : (
                due && (
                  <span className="support-program-due">
                    {dday} · {[due.date, due.time, !due.isToday && "마감"].filter(Boolean).join(" ")}
                  </span>
                )
              )}
            </div>
            <GuideAppLink className="support-program-floating-btn" appUrl={cta.appUrl} source="support_program" campaign={id}>
              사업계획서 만들기
            </GuideAppLink>
          </>
        )}
      </aside>
    </BlogPageShell>
  );
}
