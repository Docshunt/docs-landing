import type { ProgramNotice } from "./match";

/**
 * 개별 공고가 나온 사업만 적는다. 키는 programs.json의 `id`다.
 * 새 공고가 나오면 여기에 한 항목만 더한다. 화면의 '모집 예정·모집 중·마감'은 접수 시각으로 정해진다.
 * 예산이 떨어져 일찍 끝난 사업은 `closesText`를 지우고 `closesAt`에 끝난 시각을 적는다.
 */
export const PROGRAM_NOTICES: Readonly<Record<number, ProgramNotice>> = {
  // 공공기술기반 시장연계 창업탐색지원: 예비창업팀 신청 일정은 2월에 따로 안내한다.
  1: { url: "https://www.compa.re.kr/board/BB00000002/detail.do?nttId=NT00003191", guideMonth: "2027-02", checkedAt: "2026-12-28" },
  // 재창업융자: 수시로 접수한다.
  101: {
    url: "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534&parentSeq=1073534",
    opensAt: "2027-01-04T00:00:00+09:00",
    closesText: "예산 소진 시까지",
    checkedAt: "2026-12-28",
  },
  // 창업기업지원자금 융자: 정기 접수라 신청일을 지역본부·지부마다 따로 알린다.
  103: {
    url: "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073534&parentSeq=1073534",
    opensAt: "2027-01-04T00:00:00+09:00",
    closesText: "예산 소진 시까지",
    periodNote: "신청일은 지역마다 다르니 중소벤처기업진흥공단 공지에서 확인해 주세요",
    checkedAt: "2026-12-28",
  },
};
