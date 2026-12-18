import { findGuidePage } from "./index";

/**
 * 공고 제목 → 그 사업의 안내 페이지. 위에서부터 처음 맞는 줄을 쓴다.
 * 안내 페이지가 아직 없는 사업은 통합공고 안내로 보낸다. 표에 없는 공고에는 링크를 달지 않는다.
 * 괄호 안에서만 사업을 언급하는 공고와 '전남형 청년창업사관학교' 같은 지역 사업은 다른 사업이라 뺀다.
 * 1월에 사업 코드로 올해 공고를 찾는 API(PR-3)가 생기면 이 표를 그 값으로 바꾼다.
 */
const NOTICE_GUIDES: [RegExp, string][] = [
  [/초기\s*창업\s*(?:패키지|[·ㆍ]\s*창업\s*도약)/, "early-startup-package"],
  [/창업\s*도약\s*패키지/, "startup-leap-package"],
  [/(?<!형\s*)청년\s*창업\s*사관\s*학교/, "youth-startup-academy"],
  // '창업도시' 이름의 공고에는 도시 선정, 교육, 실증 프로그램도 많아 창업기업 모집 통합공고만 잇는다.
  [/지역\s*창업\s*패키지|창업\s*도시\s*조성\s*프로젝트\s*[」｣]?\s*창업\s*기업\s*(?:모집\s*)?통합\s*공고/, "regional-startup-package"],
  [/창업\s*중심\s*대학/, "startup-central-university"],
  [/재도전\s*성공\s*패키지/, "restart-success-package"],
  [/예비\s*창업\s*패키지|모두의\s*창업|초격차\s*스타트업/, "startup-integrated-notice"],
];

/**
 * 수출 사업은 지역과 다른 부처에도 같은 이름이 많아 주관기관이 중소벤처기업부나 그 사업의 운영기관인 공고만 잇는다.
 * '[전북] 수출물류비 지원'처럼 부처가 중소벤처기업부로 적힌 지역 공고도 있어 [지역]으로 시작하는 제목은 뺀다.
 */
const EXPORT_AGENCY = /^\s*(?:중소벤처기업(?:부|장관)|중소벤처기업진흥공단|중소기업기술정보진흥원|창업진흥원|소상공인시장진흥공단)/;
const EXPORT_NOTICE_GUIDES: [RegExp, string][] = [
  // 운영 공고에 2026년 글로벌 기업 협업 프로그램이 "(구글플레이) 창구 프로그램 사업계획서"로 올라와 있다.
  [/글로벌\s*기업\s*협업\s*프로그램|^\s*창구\s*프로그램\s*사업계획서\s*$/, "global-corporate-collaboration"],
  [/글로벌\s*강소\s*기업\s*(?:1,?000\s*\+\s*)?(?:프로젝트\s*)?참여\s*기업/, "global-strong-smes"],
  [/수출\s*(?:기반\s*)?바우처|수출\s*성장\s*패키지|수출\s*지원\s*기반\s*활용/, "export-voucher"],
  [
    /중소기업\s*수출\s*지원\s*사업\s*통합|신성장\s*분야\s*혁신\s*기업|수출\s*컨소시엄|동반\s*진출|수출\s*전략\s*품목|글로벌\s*쇼핑몰|해외\s*규격\s*인증\s*획득|해외\s*수출\s*규제\s*대응|글로벌\s*비즈니스\s*센터|글로벌\s*액셀러레이팅|글로벌\s*소상공인/,
    "export-support-programs",
  ],
];

/**
 * 스마트공장·제조로봇·공정자동화 사업은 지자체 지역특화형·기초단계 공고와 이름이 겹쳐
 * [지역] 머리말, '지역특화형'/'기초' 공고, 지자체 단독 주관기관을 제외하고 공식 주관·추진기관 공고만 잇는다.
 */
const LOCAL_GOVERNMENT_AGENCY = /(?:특별시|광역시|특별자치시|특별자치도|(?<!국|제)도|(?<!전)시|군|구)$/;
const SMART_FACTORY_AGENCY =
  /(?:중소벤처기업(?:부|장관)|중소기업기술정보진흥원|스마트제조혁신추진단|테크노파크|\bTP\b|한국산업단지공단|상생\s*컨소시엄|구미전자정보기술원)/;
const SMART_FACTORY_LOCAL_EXCLUSION = /지역\s*특화형|기초\s*단계|\(기초\)/;
const ROBOT_AUTOMATION_AGENCY = /(?:중소벤처기업(?:부|장관)|한국로봇산업진흥원|KIRIA|국가뿌리산업진흥센터|한국생산기술연구원)/;

/** 신청자가 아니라 운영 기관·공급 기업을 뽑는 공고 */
const OPERATOR_NOTICE = /(?:(?:주관|운영|수행)\s*(?:기관|기업|단체)|공급\s*기업)\s*(?:및\s*과제\s*)?(?:(?:추가|신규|\d+차)\s*)?모집/;

/** 같은 이름으로 세미나·경진대회도 올라오는 사업은 행사 공고에 안내를 달지 않는다. 행사 이름은 괄호 안에도 온다. */
const EVENT_NOTICE = /행사|세미나|설명회|특강|캠프|교육생|네트워킹|공유회|경진\s*대회|데이(?!터)|\bday\b/i;
const GUIDES_WITHOUT_EVENTS = [
  "startup-central-university",
  "restart-success-package",
  "global-corporate-collaboration",
  "smart-factory-2027",
  "manufacturing-robot-automation-2027",
];

function manufacturingGuideSlug(title: string, name: string, agency?: string | null) {
  if (/^\s*\[/.test(title)) return undefined;
  const trimmedAgency = (agency ?? "").trim();
  if (!trimmedAgency || LOCAL_GOVERNMENT_AGENCY.test(trimmedAgency)) return undefined;

  if (
    /스마트\s*공장\s*구축\s*지원\s*사업/.test(name) &&
    !SMART_FACTORY_LOCAL_EXCLUSION.test(title) &&
    SMART_FACTORY_AGENCY.test(trimmedAgency)
  ) {
    return "smart-factory-2027";
  }

  if (
    /로봇\s*활용\s*제조\s*혁신\s*지원\s*사업|제조\s*기반\s*기업\s*공정\s*자동화\s*구축\s*지원\s*사업/.test(name) &&
    ROBOT_AUTOMATION_AGENCY.test(trimmedAgency)
  ) {
    return "manufacturing-robot-automation-2027";
  }

  return undefined;
}

export function guideForNotice(title: string, agency?: string | null) {
  const name = title.replace(/\([^)]*\)/g, " ");
  const canBeExport = EXPORT_AGENCY.test(agency ?? "") && !/^\s*\[/.test(title);
  const programs = canBeExport ? [...NOTICE_GUIDES, ...EXPORT_NOTICE_GUIDES] : NOTICE_GUIDES;
  const slug = programs.find(([pattern]) => pattern.test(name))?.[1] ?? manufacturingGuideSlug(title, name, agency);
  if (!slug || (GUIDES_WITHOUT_EVENTS.includes(slug) && EVENT_NOTICE.test(title))) return undefined;
  const guide = findGuidePage(slug);
  return guide ? { guide, forOperators: OPERATOR_NOTICE.test(name) } : undefined;
}
