import Link from "next/link";

import { supportProgramPath } from "@/server/support-programs";
import type { GuideBlock } from "@/data/guides/types";

import { GuideRichText } from "./guide-rich-text";

type GuideTableProps = {
  table: Extract<GuideBlock, { type: "table" }>;
};

/** 좁은 화면에서는 표 안에서만 가로로 밀리는 표. 첫 칸은 행 제목이다. */
export function GuideTable({ table }: GuideTableProps) {
  return (
    <figure className="guide-table">
      <div className="guide-table-scroll">
        <table className={table.columns.length > 3 ? "guide-table--wide" : undefined}>
          <caption>{table.caption}</caption>
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, index) => {
                  const content =
                    typeof cell === "string" ? (
                      <GuideRichText text={cell} />
                    ) : (
                      <Link prefetch={false} href={supportProgramPath(cell.noticeId)}>
                        {cell.label}
                      </Link>
                    );
                  return index === 0 ? (
                    <th key={index} scope="row">
                      {content}
                    </th>
                  ) : (
                    <td key={index}>{content}</td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <figcaption>{table.note}</figcaption> : null}
    </figure>
  );
}
