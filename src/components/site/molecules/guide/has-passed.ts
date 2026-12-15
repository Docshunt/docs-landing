/** 정해진 시각이 지났는지. 시각이 없으면 지나지 않은 것으로 본다. */
export function hasPassed(at: string | undefined, now = Date.now()) {
  return at !== undefined && now >= Date.parse(at);
}
