"use client";

import Link from "next/link";

import { requestMatchReturn } from "@/components/landing/organisms/support-match/match-return";

/** 지원사업 찾기에서 온 사람은 고른 조건과 보던 자리로, 검색으로 온 사람은 첫 화면으로 간다. */
export function SupportProgramBackLink() {
  return (
    <Link
      className="support-program-back"
      href="/match"
      onClick={(event) => {
        if (!event.metaKey && !event.ctrlKey && !event.shiftKey) requestMatchReturn(window.location.pathname);
      }}
    >
      ← 지원사업 공고 목록
    </Link>
  );
}
