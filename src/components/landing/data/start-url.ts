export const MAX_BUSINESS_LINE = 500;

export function landingStartUrl(origin: string, noticeId: string | undefined, intent: { line: string } | { upload: true }) {
  const url = new URL("/start", origin);
  if (noticeId) url.searchParams.set("notice", noticeId);
  if ("upload" in intent) url.searchParams.set("upload", "1");
  else url.searchParams.set("line", Array.from(intent.line.trim()).slice(0, MAX_BUSINESS_LINE).join(""));
  return url.toString();
}
