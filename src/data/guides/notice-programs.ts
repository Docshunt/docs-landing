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
  [/예비\s*창업\s*패키지|창업\s*중심\s*대학|재도전\s*성공\s*패키지|모두의\s*창업|초격차\s*스타트업/, "startup-integrated-notice"],
];

/** 창업자가 아니라 운영 기관·공급 기업을 뽑는 공고 */
const OPERATOR_NOTICE = /(?:(?:주관|운영)\s*기관|공급\s*기업)\s*(?:추가\s*)?모집/;

export function guideForNotice(title: string) {
  const name = title.replace(/\([^)]*\)/g, " ");
  const slug = NOTICE_GUIDES.find(([pattern]) => pattern.test(name))?.[1];
  const guide = slug ? findGuidePage(slug) : undefined;
  return guide ? { guide, forOperators: OPERATOR_NOTICE.test(name) } : undefined;
}
