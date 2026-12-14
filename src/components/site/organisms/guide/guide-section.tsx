import { GuideExample } from "@/components/site/molecules/guide/guide-example";
import { GuideRichText } from "@/components/site/molecules/guide/guide-rich-text";
import { GuideTable } from "@/components/site/molecules/guide/guide-table";

import type { GuideBlock, GuideSection as GuideSectionData } from "@/data/guides/types";

function GuideBlockView({ block }: { block: GuideBlock }) {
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
  }
}

export function GuideBlockList({ blocks, keyPrefix }: { blocks: GuideBlock[]; keyPrefix: string }) {
  return (
    <>
      {blocks.map((block, index) => (
        <GuideBlockView block={block} key={`${keyPrefix}-${index}`} />
      ))}
    </>
  );
}

export function GuideSection({ section }: { section: GuideSectionData }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id}>{section.heading}</h2>
      <GuideBlockList blocks={section.blocks} keyPrefix={section.id} />
    </section>
  );
}
