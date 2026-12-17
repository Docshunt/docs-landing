import { GuideExample } from "@/components/site/molecules/guide/guide-example";
import { GuideRichText } from "@/components/site/molecules/guide/guide-rich-text";
import { GuideTable } from "@/components/site/molecules/guide/guide-table";
import { GuideFormLinks } from "@/components/site/organisms/guide/guide-form-links";

import { hasPassed } from "@/components/site/molecules/guide/has-passed";
import type { GuideBlock, GuideSection as GuideSectionData } from "@/data/guides/types";
import { APP_URL } from "@/seo/metadata";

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
    case "subheading":
      return <h3>{block.text}</h3>;
    case "example":
      return <GuideExample example={block} />;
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
      return <GuideFormLinks block={block} appOrigin={APP_URL} campaign={campaign} passed={hasPassed(block.until)} />;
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
      <h2 id={section.id}>{section.heading}</h2>
      <GuideBlockList blocks={section.blocks} keyPrefix={section.id} campaign={campaign} />
    </section>
  );
}
