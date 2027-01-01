import publishedAgencies from "./published-agencies.json" with { type: "json" };

const PROVINCES: Readonly<Record<string, string>> = {
  서울: "서울특별시",
  부산: "부산광역시",
  대구: "대구광역시",
  인천: "인천광역시",
  대전: "대전광역시",
  울산: "울산광역시",
  세종: "세종특별자치시",
  경기: "경기도",
  강원: "강원특별자치도",
  충북: "충청북도",
  충남: "충청남도",
  전북: "전북특별자치도",
  경북: "경상북도",
  경남: "경상남도",
  제주: "제주특별자치도",
  전남광주: "전남광주통합특별시",
};

/** 직책·지역 사무소·오타로 갈라진 이름 */
const SAME_AGENCY: Readonly<Record<string, string>> = {
  전라남도: "전남광주통합특별시",
  광주광역시: "전남광주통합특별시",
  한국관광공: "한국관광공사",
  경게도사회적경제원: "경기도사회적경제원",
  농식품육성부: "농림축산식품부",
  고양: "고양시",
  광명시청: "광명시",
  성남시청: "성남시",
  서울특별: "서울특별시",
  서울특별시기후환경정책과: "서울특별시",
  중소벤처기업: "중소벤처기업부",
  리벤처스대표: "리벤처스",
  성남산업진흥: "성남산업진흥원",
  충부테크노파크: "충북테크노파크",
  서울바이오허브사업단: "서울바이오허브",
  한국과학기술연구원서울바이오허브사업단: "서울바이오허브",
  성남시청소년청년재단판교유스센터: "성남시청소년청년재단",
  산업통상부국가기술표준원: "산업통상부",
  창업진흥원실리콘밸리사무소장: "창업진흥원",
  창업진흥원원스톱지원실: "창업진흥원",
  PresidentofKISED: "창업진흥원",
  "한국관광공사트래블X-Lab": "한국관광공사",
  한국도로공사사장: "한국도로공사",
  한국토지주택공사경기남부지역본부: "한국토지주택공사",
  한국여성벤처협회여성특화1인창조기업지원센터: "한국여성벤처협회",
  한국발명진흥회광주지부: "한국발명진흥회",
  경희창업보육센터: "경희대학교",
  국립공주대학교: "공주대학교",
  KOICA기업협력사업팀: "KOICA",
};
/** '19개 테크노파크 공통'처럼 기관 이름이 아닌 것 */
const NOT_AGENCY = /공통|19개|^$|^IP나래$|^데이터바우처$|^SaaS|^주관기관$|^경제통상진흥원$/;

function normalize(name: string) {
  let value = name.replace(/\((?:재|사|주|유|복)\)|㈜|재단법인|사단법인|주식회사|사회복지법인|국립대학법인|\([^)]*\)/g, "").trim();
  // "부산광역시장", "경기도지사"처럼 붙여 쓴 직책은 지역 이름을 남긴다.
  value = value
    .replace(/(\S시)장$/, "$1")
    .replace(/(\S도)\s*지사$/, "$1")
    .replace(/(\S군)수$/, "$1");
  if (!value.endsWith("공장")) {
    value = value.replace(/\s*(?:장관|이사장|총장|구청장|시장|군수)$/, (title) => (title.trim() === "구청장" ? "구청" : ""));
  }
  value = value
    .replace(/(센터|진흥원|공단|재단|공사|사업단|지원단|협회)장$/, "$1")
    .replace(/^(\S+(?:구|시|군)청) .*/, "$1")
    .replace(/^(?:서울특별시|서울시) (\S+구청?)$/, "$1");
  // 산학협력단과 보육센터는 학교 하나로 본다.
  value = /^\S+?대학교?/.exec(value)?.[0] ?? value;
  if (/^\S+구$/.test(value)) value = `${value}청`;
  value = value
    .replace(/\s+/g, "")
    .replace(/(?:대표이사|(?<=파크)원장|(?<=연구원)장)$/, "")
    .replace(/^(여성기업종합지원센터).+/, "$1");
  return SAME_AGENCY[value] ?? value;
}

const known = new Map<string, readonly string[]>();

/** 공고에 적힌 기관 이름. 여러 곳이 함께 내면 나누고, 법인 표시와 직책처럼 표기만 다른 이름은 합친다. */
export function agenciesOf(written: string | undefined): readonly string[] {
  if (!written) return [];
  const saved = known.get(written);
  if (saved) return saved;
  const names = [
    ...new Set(
      written
        .split(/\s*[,/]\s*/)
        .map(normalize)
        .filter((name) => !NOT_AGENCY.test(name)),
    ),
  ];
  known.set(written, names);
  return names;
}

/** 통합공고에는 시·도가 "서울"처럼 짧게 적혀 있다. */
export function programAgency(written: string) {
  return PROVINCES[written] ?? written;
}

/** 독스헌트에 공고가 올라온 기관 수. 새로 올라온 기관은 저절로 더해진다. */
export function countAgencies(notices: ReadonlyArray<{ agency?: string | undefined }>) {
  return new Set([...publishedAgencies, ...notices.flatMap(({ agency }) => agenciesOf(agency))]).size;
}
