import type { ReactNode } from "react";

import styles from "./support-match.module.css";

const LOGO_PATH = "/docshunt-assets/agency-logos";

/** 기관 이름으로 찾는 로고. `also`는 이름 없이 적힌 공고에 쓰는 규칙이다. */
const LOGOS: ReadonlyArray<{ key: string; name: string; also?: RegExp }> = [
  { key: "bizinfo", name: "기업마당", also: /기업마당/ },
  { key: "kstartup", name: "K-Startup", also: /K-Startup/ },
  { key: "keiti", name: "한국환경산업기술원" },
  { key: "geri", name: "구미전자정보기술원" },
  { key: "msit", name: "과학기술정보통신부" },
  { key: "mafra", name: "농림축산식품부" },
  { key: "mcst", name: "문화체육관광부" },
  { key: "dapa", name: "방위사업청" },
  { key: "fsc", name: "금융위원회" },
  { key: "mof", name: "해양수산부" },
  { key: "mohw", name: "보건복지부" },
  { key: "moe", name: "교육부" },
  { key: "forest", name: "산림청" },
  { key: "moip", name: "지식재산처" },
  { key: "molit", name: "국토교통부" },
  { key: "mcee", name: "기후에너지환경부" },
  { key: "moel", name: "고용노동부" },
  { key: "rda", name: "농촌진흥청" },
  { key: "mpva", name: "국가보훈부" },
  { key: "motir", name: "산업통상부" },
  {
    key: "mss",
    name: "중소벤처기업부",
    also: /중소벤처기업|중소기업기술정보진흥원/,
  },
  { key: "seoul", name: "서울특별시", also: /^서울/ },
  { key: "gg", name: "경기도", also: /^경기/ },
  { key: "incheon", name: "인천광역시", also: /^인천/ },
  { key: "busan", name: "부산광역시", also: /^부산/ },
  { key: "daegu", name: "대구광역시", also: /^대구/ },
  { key: "daejeon", name: "대전광역시", also: /^대전/ },
  { key: "sejong", name: "세종특별자치시", also: /^세종/ },
  { key: "ulsan", name: "울산광역시", also: /^울산/ },
  { key: "gangwon", name: "강원특별자치도", also: /^강원/ },
  { key: "chungbuk", name: "충청북도", also: /^충북|^충청북도/ },
  { key: "chungnam", name: "충청남도", also: /^충남|^충청남도/ },
  { key: "jeonbuk", name: "전북특별자치도", also: /^전북/ },
  { key: "jeonnam", name: "전남광주통합특별시", also: /^전남광주/ },
  { key: "gyeongbuk", name: "경상북도", also: /^경북|^경상북도/ },
  { key: "gyeongnam", name: "경상남도", also: /^경남|^경상남도/ },
  { key: "jeju", name: "제주특별자치도", also: /^제주/ },
];

/** 스마트공장은 중소벤처기업부 사업이지만 공고에는 접수를 맡은 곳만 적혀 있다. */
const FACTORY_AGENCY = /산업단지공단|테크노파크|상생 컨소시엄|업종기관/;

/** 공고를 낸 기관 로고가 먼저, 없으면 출처 로고. 출처가 있으면 기관 이름이 정확히 맞을 때만 기관 로고를 쓴다. */
function logoOf(agency = "", source?: string, title = "") {
  const isFactory = !source && title.includes("스마트공장") && FACTORY_AGENCY.test(agency);
  return (
    LOGOS.find(({ name }) => agency === name || agency.startsWith(`${name} `)) ??
    LOGOS.find(
      ({ key, name, also }) => (key === "mss" && isFactory) || (also ? also.test(source ?? agency) : (source ?? agency).includes(name)),
    )
  );
}

type NoticeMetaProps = {
  agency?: string | undefined;
  source?: string | undefined;
  /** 기관 이름만으로 어느 사업인지 모를 때 본다. */
  title?: string | undefined;
  children?: ReactNode;
  items: ReadonlyArray<string | undefined>;
  showAgency?: boolean;
};

/** 로고 · 마감 · 지역 · 종류 · 기관. 로고로 알 수 있는 기관 이름은 다시 적지 않는다. */
export function NoticeMeta({ agency, source, title, children, items, showAgency = true }: NoticeMetaProps) {
  const logo = logoOf(agency, source, title);
  const texts = [...items, showAgency && logo?.name !== agency ? agency : undefined].filter(Boolean).join(" · ");
  return (
    <p className={styles.meta}>
      {logo && <img className={styles[`logo_${logo.key}`]} src={`${LOGO_PATH}/row-${logo.key}.png`} alt={logo.name} loading="lazy" />}
      {children}
      {children && texts && " · "}
      {texts}
    </p>
  );
}

/** 그림에 이름이 들어 있지 않은 로고 */
const NAMELESS = /^(chungnam|daejeon|gyeongnam|ulsan)$/;

type NoticePublisherProps = { agency?: string | undefined; source?: string | undefined; title: string };

/** 공고 상세의 제목 위. 목록과 같은 로고를 쓰고, 로고로 알 수 없는 기관 이름은 그 아래에 적는다. */
export function NoticePublisher({ agency, source, title }: NoticePublisherProps) {
  const logo = logoOf(agency, source, title);
  const name = logo?.name === agency && !NAMELESS.test(logo?.key ?? "") ? undefined : agency;
  return (
    (logo || name) && (
      <div className={`${styles.meta} ${styles.publisher}`}>
        {logo && <img className={styles[`logo_${logo.key}`]} src={`${LOGO_PATH}/row-${logo.key}.png`} alt={logo.name} />}
        {name && <p>{name}</p>}
      </div>
    )
  );
}

/** 글자 없이 마크만 잘라 쓸 수 있는 로고 */
const MARK_ONLY = /^(m|dapa|fsc|forest|rda|busan|daegu|daejeon|incheon|seoul|ulsan|chungnam|gyeongnam)/;
const MARK_WHOLE = /^(gg|gyeongbuk|jeonbuk|sejong)$/;

export function AgencyMark({ name }: { name: string }) {
  const key = LOGOS.find((logo) => logo.name === name)?.key ?? "";
  if (!MARK_ONLY.test(key) && !MARK_WHOLE.test(key)) {
    return (
      <i className={styles.mark}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20}>
          <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M2.5 21h19M8 8.5h3M8 12.5h3M8 16.5h3" />
        </svg>
      </i>
    );
  }
  return (
    <i className={`${styles.mark} ${MARK_WHOLE.test(key) ? styles.markWhole : ""}`}>
      <img src={`${LOGO_PATH}/row-${key}.png`} alt="" />
    </i>
  );
}

const STRIP = [
  ["kstartup.png", "K-Startup"],
  ["bizinfo.png", "기업마당"],
  ["mss.png", "중소벤처기업부"],
  ["seoul.png", "서울특별시"],
  ["motir.png", "산업통상부"],
  ["gg.svg", "경기도"],
  ["msit.svg", "과학기술정보통신부"],
  ["incheon.png", "인천광역시"],
  ["mcee.svg", "기후에너지환경부"],
  ["busan.png", "부산광역시"],
  ["keiti.svg", "한국환경산업기술원"],
  ["mafra.png", "농림축산식품부"],
  ["daegu.svg", "대구광역시"],
  ["mohw.png", "보건복지부"],
  ["mcst.png", "문화체육관광부"],
  ["moel.png", "고용노동부"],
] as const;

export function AgencyStrip({ count }: { count: number }) {
  const logos = (isCopy: boolean) => (
    <ul aria-hidden={isCopy || undefined}>
      {STRIP.map(([file, name]) => (
        <li key={file}>
          <img className={styles[`strip_${file.replace(/\..*/, "")}`]} src={`${LOGO_PATH}/strip-${file}`} alt={isCopy ? "" : name} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={styles.strip}>
      <p>
        <em>{count}개 기관</em>의 공고를 한곳에!
      </p>
      <div className={styles.roll}>
        {logos(false)}
        {logos(true)}
      </div>
    </div>
  );
}
