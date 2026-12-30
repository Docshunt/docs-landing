import { GuideProgramComparison } from "@/components/site/molecules/guide/guide-program-comparison";
import { GuideExample } from "@/components/site/molecules/guide/guide-example";
import { GuideFilledForm } from "@/components/site/molecules/guide/filled-form/guide-filled-form";
import { GuideRichText } from "@/components/site/molecules/guide/guide-rich-text";
import { GuideTable } from "@/components/site/molecules/guide/guide-table";
import { GuideFormLinks, GuideInlineFormLink } from "@/components/site/organisms/guide/guide-form-links";
import { GuideTrackCards } from "@/components/site/organisms/guide/guide-track-cards";

import { hasPassed } from "@/components/site/molecules/guide/has-passed";
import type { FormLink, GuideBlock, GuideSection as GuideSectionData } from "@/data/guides/types";
import { APP_URL } from "@/seo/metadata";
import { supportProgramPath } from "@/server/support-programs";

/** 브라우저로 내려가는 링크에는 앱 도메인까지 붙인 주소만 넘긴다. */
const toAppFormLink = ({ path, label }: FormLink) => ({ appUrl: `${APP_URL}${path}`, label });

function GuideBlockView({ block, campaign }: { block: GuideBlock; campaign: string }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <GuideRichText text={block.text} />
        </p>
      );
    case "list": {
      const items = block.items.map((item) => (
        <li key={item}>
          <GuideRichText text={item} />
        </li>
      ));
      return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "programComparison":
      return <GuideProgramComparison items={block.items} />;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "example":
      return <GuideExample example={block} />;
    case "filledForm": {
      const { formLink } = block;
      return (
        <GuideFilledForm example={block}>
          {formLink ? (
            <GuideInlineFormLink
              link={{ ...toAppFormLink(formLink), until: formLink.until, note: formLink.note }}
              campaign={campaign}
              passed={hasPassed(formLink.until)}
            />
          ) : null}
        </GuideFilledForm>
      );
    }
    case "note":
      return (
        <div className="dh-note">
          <p>
            <strong>{block.title}</strong> <GuideRichText text={block.text} />
          </p>
        </div>
      );
    case "table":
      return <GuideTable table={block} />;
    case "formLinks":
      return (
        <GuideFormLinks
          block={{ text: block.text, until: block.until, links: block.links.map(toAppFormLink) }}
          campaign={campaign}
          passed={hasPassed(block.until)}
        />
      );
    case "trackCards":
      return (
        <GuideTrackCards
          cards={block.cards.map((card) => ({
            ...card,
            detailHref: supportProgramPath(card.noticeId),
            startAppUrl: `${APP_URL}/start?notice=${encodeURIComponent(card.noticeId)}`,
            attachmentAppUrl: `${APP_URL}/f/template?detailNoticeId=notice:${encodeURIComponent(card.noticeId)}`,
          }))}
          until={block.until}
          pcNote={block.pcNote}
          campaign={campaign}
          passed={hasPassed(block.until)}
        />
      );
  }
}

export function GuideBlockList({ blocks, keyPrefix, campaign }: { blocks: GuideBlock[]; keyPrefix: string; campaign: string }) {
  return (
    <>
      {blocks.map((block, index) => (
        <GuideBlockView block={block} campaign={campaign} key={`${keyPrefix}-${index}`} />
      ))}
    </>
  );
}

export function GuideSection({ section, campaign }: { section: GuideSectionData; campaign: string }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id} style={{ scrollMarginTop: 80 }}>
        {section.heading}
      </h2>
      <GuideBlockList blocks={section.blocks} keyPrefix={section.id} campaign={campaign} />
    </section>
  );
}

const sectionLabels: Record<string, string> = {
  "growth-fields": "신성장 4개 분야 접수 마감",
  "plan-or-not": "사업계획서 제출 여부",
  order: "신청 월",
  choose: "사업 고르기",
  timeline: "공고 일정",
  checklist: "준비할 것",
  eligibility: "신청 조건",
  schedule: "모집 일정",
  form: "사업계획서 양식",
  evidence: "양식 작성 예시",
  psst: "작성 요령",
  write: "작성 요령",
  plan: "사업계획서 작성법",
  documents: "제출서류",
  "export-record": "수출 실적 증빙",
  apply: "제출서류·평가",
};

export function GuideShortcuts({ sections }: { sections: GuideSectionData[] }) {
  const custom = sections.filter((section) => section.shortcutLabel);
  if (custom.length) {
    return (
      <nav className="guide-shortcuts" aria-label="안내 본문 바로가기">
        {custom.map((section) => (
          <a key={section.id} href={`#${section.id}`}>
            {section.shortcutLabel}
          </a>
        ))}
      </nav>
    );
  }
  const links = Object.keys(sectionLabels).filter((id) => sections.some((section) => section.id === id));
  if (!links.length) return null;
  return (
    <nav className="guide-shortcuts" aria-label="안내 본문 바로가기">
      {links.map((id) => (
        <a key={id} href={`#${id}`}>
          {sectionLabels[id]}
        </a>
      ))}
    </nav>
  );
}
