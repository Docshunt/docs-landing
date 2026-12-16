import { supportProgramListPath } from "@/server/support-program-discovery";

import styles from "./support-program-pagination.module.css";

export function SupportProgramPagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages === 1) return null;
  return (
    <nav aria-label="공고 목록 페이지" className={styles.pagination}>
      {page > 1 ? (
        <a href={supportProgramListPath(page - 1)} rel="prev">
          이전
        </a>
      ) : null}
      <span aria-current="page">
        {page} / {totalPages} 페이지
      </span>
      {page < totalPages ? (
        <a href={supportProgramListPath(page + 1)} rel="next">
          다음
        </a>
      ) : null}
    </nav>
  );
}
