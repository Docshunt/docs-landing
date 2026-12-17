"use client";

import { useSyncExternalStore } from "react";

import { hasPassed } from "@/components/site/molecules/guide/has-passed";
import type { GuidePage } from "@/data/guides/types";

const subscribeNothing = () => () => {};

/** 열어 둔 화면도 마감이 지나면 1분 안에 바뀐다. */
function subscribeMinute(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/** passed는 페이지를 만든 때의 값이라 브라우저에서 지금 시각으로 다시 본다(저장된 페이지가 마감 전 것이어도 맞는 화면이 나온다). */
export function useHasPassed(at: string | undefined, passed: boolean) {
  return useSyncExternalStore(
    at ? subscribeMinute : subscribeNothing,
    () => hasPassed(at),
    () => passed,
  );
}

/** 맨 위 상태 상자: 몇 년 기준인지와 마지막 확인일. */
export function GuideStatus({ status, passed }: { status: GuidePage["status"]; passed: boolean }) {
  const isPassed = useHasPassed(status.after?.at, passed);
  const { title, text } = (isPassed && status.after) || status;

  return (
    <div className="dh-callout dh-callout--yellow guide-status" role="note">
      <div className="dh-callout-content">
        <strong>{title}</strong>
        <span>{text}</span>
        <span className="guide-status-checked">마지막 확인 {status.checkedAt}</span>
      </div>
    </div>
  );
}
