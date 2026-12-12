export const MAX_BUSINESS_LINE = 500;

export function limitBusinessLine(line: string) {
  return Array.from(line).slice(0, MAX_BUSINESS_LINE).join("");
}

export function landingStartUrl(origin: string, noticeId: string | undefined, intent: { line: string } | { upload: true }) {
  const url = new URL("/start", origin);
  if (noticeId) url.searchParams.set("notice", noticeId);
  if ("upload" in intent) url.searchParams.set("upload", "1");
  else {
    if (!noticeId) url.searchParams.set("mode", "basic");
    url.searchParams.set("line", limitBusinessLine(intent.line).trim());
  }
  return url.toString();
}
