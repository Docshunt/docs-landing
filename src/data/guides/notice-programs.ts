import { findGuidePage } from "./index";
import { MSS_SMART_FACTORY_2027, MSS_SMART_FACTORY_2027_ORIGINAL, SMART_FACTORY_PORTAL } from "./smart-factory-2027";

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

/** 초기와 도약을 한 제목으로 묶은 공고. 초기 안내 옆에 도약 안내도 잇는다. */
const EARLY_AND_LEAP = /초기\s*창업\s*(?:패키지\s*)?[·ㆍ]\s*창업\s*도약/;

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
 * 2027 스마트공장(7종)·로봇(2종)·공정자동화(1종) 안내는 제목·기관이 겹치는 전년도·중복·2차 대기·주관기관 모집 공고
 * 오매칭을 원천 차단하기 위해 운영 확정 public_id 10종 화이트리스트로만 연결한다.
 */
const NOTICE_ID_GUIDES = new Map<string, string>([
  // 2027 스마트공장 구축지원사업 운영 확정 7종
  ["d73a8964-4b57-b0bf-0c75-247c007bb1f9", "smart-factory-2027"],
  ["472c2ba4-12e3-9d9f-2d9c-c4f79836b929", "smart-factory-2027"],
  ["c103897d-4821-edf4-6f1d-ad6ee81d140b", "smart-factory-2027"],
  ["8664a41b-4dfe-3658-6ca5-5de753a5d579", "smart-factory-2027"],
  ["6a2da9a2-0bca-0934-b5fe-7a0661ced6db", "smart-factory-2027"],
  ["7551f428-a307-7612-d17c-5553e1087e12", "smart-factory-2027"],
  ["8592d91b-cf9f-8f1c-5f24-5580338d8097", "smart-factory-2027"],
  // 2027 로봇활용 제조혁신 2종 · 제조기반기업 공정자동화 1종 운영 확정 3종
  ["c7bb53b9-e060-a49b-b023-e9b434e4935a", "manufacturing-robot-automation-2027"],
  ["f5b39316-b439-30fc-6b95-52f2a182738d", "manufacturing-robot-automation-2027"],
  ["63cbdb79-d01b-2a92-a97a-5d2ceb87062e", "manufacturing-robot-automation-2027"],
]);

function normalizeNoticeId(noticeId?: string | null) {
  const trimmed = noticeId?.trim();
  if (!trimmed) return undefined;
  return (
    trimmed
      .replace(/^notice:/i, "")
      .trim()
      .toLowerCase() || undefined
  );
}

const LEGACY_SMART_FACTORY_LIST = "https://www.smart-factory.kr/usr/bg/ba/ma/bsnsPbanc";
const SMART_FACTORY_POSTING_URLS = [
  MSS_SMART_FACTORY_2027,
  MSS_SMART_FACTORY_2027_ORIGINAL,
  SMART_FACTORY_PORTAL,
  LEGACY_SMART_FACTORY_LIST,
];

/** 대상 7종의 공식 원문과 신청처를 구분한다. 당초 공고 주소는 수정공고로 잇고, 새 정정 공고 주소가 들어오면 그 값을 우선한다. */
export function smartFactoryLinks(id: string, postingUrl: string | null | undefined) {
  const key = normalizeNoticeId(id);
  if (!key || NOTICE_ID_GUIDES.get(key) !== "smart-factory-2027") return undefined;
  if (postingUrl && SMART_FACTORY_POSTING_URLS.includes(postingUrl)) {
    return { notice: MSS_SMART_FACTORY_2027, portal: SMART_FACTORY_PORTAL };
  }
  return undefined;
}

/** 신청자가 아니라 운영 기관·공급 기업을 뽑는 공고 */
const OPERATOR_NOTICE = /(?:(?:주관|운영|수행)\s*(?:기관|기업|단체)|공급\s*기업)\s*(?:및\s*과제\s*)?(?:(?:추가|신규|\d+차)\s*)?모집/;

/** 같은 이름으로 세미나·경진대회도 올라오는 사업은 행사 공고에 안내를 달지 않는다. 행사 이름은 괄호 안에도 온다. */
const EVENT_NOTICE = /행사|세미나|설명회|특강|캠프|교육생|네트워킹|공유회|경진\s*대회|데이(?!터)|\bday\b/i;
const GUIDES_WITHOUT_EVENTS = ["startup-central-university", "restart-success-package", "global-corporate-collaboration"];

export function guideForNotice(title: string, agency?: string | null, noticeId?: string | null) {
  const normalizedId = normalizeNoticeId(noticeId);
  const idGuideSlug = normalizedId ? NOTICE_ID_GUIDES.get(normalizedId) : undefined;
  if (idGuideSlug) {
    const guide = findGuidePage(idGuideSlug);
    return guide ? { guide, secondGuide: undefined, forOperators: false } : undefined;
  }

  const name = title.replace(/\([^)]*\)/g, " ");
  const canBeExport = EXPORT_AGENCY.test(agency ?? "") && !/^\s*\[/.test(title);
  const programs = canBeExport ? [...NOTICE_GUIDES, ...EXPORT_NOTICE_GUIDES] : NOTICE_GUIDES;
  const slug = programs.find(([pattern]) => pattern.test(name))?.[1];
  if (!slug || (GUIDES_WITHOUT_EVENTS.includes(slug) && EVENT_NOTICE.test(title))) return undefined;
  const guide = findGuidePage(slug);
  const secondGuide = slug === "early-startup-package" && EARLY_AND_LEAP.test(name) ? findGuidePage("startup-leap-package") : undefined;
  return guide ? { guide, secondGuide, forOperators: OPERATOR_NOTICE.test(name) } : undefined;
}
