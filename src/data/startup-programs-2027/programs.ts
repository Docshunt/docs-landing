import type { StartupProgram } from "./match";
import { PROGRAM_NOTICES } from "./notices";
import data from "./programs.json";

/**
 * 출처: 중소벤처기업부 공고 제2026-693호 「2027년 중앙부처 및 지방정부 창업지원사업 통합공고」(2026-12-24, 공공누리 제1유형).
 * 창업자가 아니라 운영기관을 뽑는 사업은 뺐다.
 */
export const STARTUP_PROGRAMS: readonly StartupProgram[] = data.map((program) => ({ ...program, notice: PROGRAM_NOTICES[program.id] }));
