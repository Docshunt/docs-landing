import type { SortId } from "@/data/startup-programs-2027/listing/listing";
import type { Conditions } from "@/data/startup-programs-2027/match";

/** 공고를 보고 돌아왔을 때 되살릴 것 */
export type Saved = { agency: string; conditions: Conditions; size: number; sort: SortId | null; word: string; y: number };
type Leaving = { from: string; list: string; saved: Saved; isReturning?: boolean };

const KEY = "docshunt:support-match";

function read(): Leaving | null {
  try {
    return JSON.parse(window.sessionStorage.getItem(KEY) ?? "null") as Leaving | null;
  } catch {
    return null;
  }
}

function write(leaving: Leaving) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(leaving));
  } catch {
    // 저장소가 막혀 있으면 지원사업 찾기 첫 화면으로 간다.
  }
}

/** 공고로 넘어갈 때 보던 목록을 적어 둔다. `from`은 그 공고의 주소다. */
export function keepForReturn(from: string, list: string, saved: Saved) {
  write({ from, list, saved });
}

/** 공고의 뒤로 가기 링크를 눌렀다. 그 공고를 지원사업 찾기에서 열었을 때만 되살린다. */
export function requestMatchReturn(path: string) {
  const leaving = read();
  if (leaving?.from === path) write({ ...leaving, isReturning: true });
}

/** 되살릴 목록. 링크를 누를 때마다 한 번만 쓰고, 그 공고에서 다시 누를 수 있게 기록은 남긴다. */
export function takeMatchReturn() {
  const leaving = read();
  if (!leaving?.isReturning) return null;
  write({ ...leaving, isReturning: false });
  return leaving;
}
