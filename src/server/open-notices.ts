import { unstable_cache } from "next/cache";

import type { OpenNotice } from "@/data/startup-programs-2027/open-notices";
import { APP_URL } from "@/seo/metadata";
import { sameNoticeKey, toOpenNotice } from "./open-notices-model";
import snapshot from "./open-notices-snapshot.json";
import { fetchAllSupportPrograms, fetchSupportProgramDetail, supportProgramId, type SupportProgram } from "./support-programs";

const DETAIL_TTL_MS = 24 * 60 * 60 * 1000;
/** 앱 서버는 짧은 시간에 200건 남짓을 넘게 부르면 429로 막는다. 공고 상세 화면의 몫도 남겨 둔다. */
const DETAIL_INTERVAL_MS = 400;
const MAX_FAILURES = 5;

const getOpenPrograms = unstable_cache(fetchAllSupportPrograms, ["open-notices-v1", APP_URL], { revalidate: 1_800 });

type Detail = { loadedAt: number; program: Pick<SupportProgram, "conditions"> };
type DetailStore = { details: Map<string, Detail>; filling: boolean };

/** 서버가 막 켜졌을 때 쓸, 미리 모아 둔 자격 조건. 곧 새로 읽은 값으로 바뀐다. */
const savedDetails = Object.entries(snapshot).map(([id, conditions]): [string, Detail] => [
  id,
  { loadedAt: 0, program: { conditions: Object.entries(conditions).map(([label, value]) => ({ label, value })) } },
]);

// 페이지와 API 라우트는 따로 묶여 모듈 변수를 나눠 갖지 못한다.
const shared = globalThis as typeof globalThis & { openNoticeDetails?: DetailStore };
const store = (shared.openNoticeDetails ??= { details: new Map(savedDetails), filling: false });
const { details } = store;

/** 지원 자격은 공고 상세에만 있어 한 건씩 천천히 읽어 둔다. */
async function fillDetails(ids: readonly string[]) {
  if (store.filling) return;
  store.filling = true;
  try {
    const open = new Set(ids);
    for (const id of details.keys()) if (!open.has(id)) details.delete(id);
    let failures = 0;
    // 아직 못 읽은 공고, 오래전에 읽은 공고 순서
    const age = (id: string) => details.get(id)?.loadedAt ?? -1;
    for (const id of [...ids].sort((a, b) => age(a) - age(b))) {
      if (Date.now() - (details.get(id)?.loadedAt ?? 0) < DETAIL_TTL_MS) continue;
      try {
        details.set(id, { loadedAt: Date.now(), program: await fetchSupportProgramDetail(id) });
      } catch {
        failures += 1;
        if (failures >= MAX_FAILURES) return;
      }
      await new Promise((resolve) => setTimeout(resolve, DETAIL_INTERVAL_MS));
    }
  } finally {
    store.filling = false;
  }
}

export async function getOpenNotices(): Promise<OpenNotice[]> {
  const programs = await getOpenPrograms();
  void fillDetails(programs.map(supportProgramId));
  const notices = programs.flatMap((program) => toOpenNotice(program, details.get(supportProgramId(program))?.program) ?? []);
  // 같은 공고가 두 번 수집되기도 한다. 목록이 최신순이라 먼저 나온 것을 남긴다.
  const keys = new Set<string>();
  return notices.filter((notice) => !keys.has(sameNoticeKey(notice)) && keys.add(sameNoticeKey(notice)));
}
