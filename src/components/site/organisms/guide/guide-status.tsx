import type { GuidePage } from "@/data/guides/types";

/** 맨 위 상태 상자: 몇 년 기준인지와 마지막 확인일 */
export function GuideStatus({ status }: { status: GuidePage["status"] }) {
  return (
    <div className="dh-callout dh-callout--yellow guide-status" role="note">
      <div className="dh-callout-content">
        <strong>{status.title}</strong>
        <span>{status.text}</span>
        <span className="guide-status-checked">마지막 확인 {status.checkedAt}</span>
      </div>
    </div>
  );
}
