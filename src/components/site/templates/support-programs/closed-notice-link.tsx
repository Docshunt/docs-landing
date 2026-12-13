"use client";

import Link from "next/link";
import { trackLanding } from "@/components/landing/data/analytics";

export function ClosedNoticeLink({ sourceId }: { sourceId: string }) {
  return (
    <Link href="/support-programs?status=open" onClick={() => trackLanding("closed_cta_click", { placement: "notice", sourceId })}>
      모집 중인 공고 보기
    </Link>
  );
}
