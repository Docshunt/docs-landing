import type { GuideBlock } from "@/data/guides/types";

import { GuideLink } from "./guide-rich-text";
import styles from "./guide-program-comparison.module.css";

type ComparisonItems = Extract<GuideBlock, { type: "programComparison" }>["items"];

export function GuideProgramComparison({ items }: { items: ComparisonItems }) {
  return (
    <ul className={styles.programs}>
      {items.map(({ name, summary, links }) => (
        <li key={name}>
          <div className={styles.summary}>
            <strong>{name}</strong> — {summary}
          </div>
          <div className={styles.links}>
            {links.map(({ href, label }) => (
              <GuideLink key={href} href={href} label={label} accessibleLabel={`${name} ${label}`} />
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
