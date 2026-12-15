import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

import { buildGuideAppUrl } from "../../src/components/site/molecules/guide/guide-app-url.ts";

register("./src-alias-loader.mjs", import.meta.url);
const { guideForNotice } = await import("../../src/data/guides/notice-programs.ts");

const APP = "https://app.docshunt.ai/business-plan";

test("utm 없이 들어오면 페이지 값을 붙인다", () => {
  assert.equal(
    buildGuideAppUrl(APP, "startup-integrated-notice"),
    `${APP}?utm_source=guide&utm_medium=owned&utm_campaign=startup-integrated-notice`,
  );
});

test("들어온 utm은 그대로 넘기고 페이지 값으로 채우지 않는다", () => {
  const url = new URL(
    buildGuideAppUrl(APP, "startup-integrated-notice", "?utm_source=naver&utm_medium=cpc&utm_term=통합공고&utm_id=42&x=1"),
  );
  assert.equal(url.origin + url.pathname, APP);
  assert.deepEqual(Object.fromEntries(url.searchParams), { utm_source: "naver", utm_medium: "cpc", utm_term: "통합공고", utm_id: "42" });
});

test("atTrackId는 utm이 없어도 넘기고 페이지 값을 함께 붙인다", () => {
  const url = new URL(buildGuideAppUrl(APP, "startup-integrated-notice", "?atTrackId=abc"));
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    atTrackId: "abc",
    utm_source: "guide",
    utm_medium: "owned",
    utm_campaign: "startup-integrated-notice",
  });
});

test("공고 상세 버튼은 공고 ID를 두고, utm이 없을 때만 support_program 값을 붙인다", () => {
  const appUrl = "https://app.docshunt.ai/f/template?detailNoticeId=11fb02e9-776c-4271-2de9-0e02b7d47cbb";
  const id = "11fb02e9-776c-4271-2de9-0e02b7d47cbb";
  assert.deepEqual(Object.fromEntries(new URL(buildGuideAppUrl(appUrl, id, "", "support_program")).searchParams), {
    detailNoticeId: id,
    utm_source: "support_program",
    utm_medium: "owned",
    utm_campaign: id,
  });
  assert.deepEqual(
    Object.fromEntries(new URL(buildGuideAppUrl(appUrl, id, "?utm_source=naver&utm_medium=cpc", "support_program")).searchParams),
    { detailNoticeId: id, utm_source: "naver", utm_medium: "cpc" },
  );
});

test("공고 제목으로 사업 안내 페이지를 찾는다(운영 공고 제목)", () => {
  const found = (title) => {
    const match = guideForNotice(title);
    return match && [match.guide.slug, match.forOperators];
  };
  assert.deepEqual(found("2026년 초기창업패키지(일반형) 사업계획서 양식"), ["early-startup-package", false]);
  assert.deepEqual(found("2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 공고"), ["early-startup-package", true]);
  assert.deepEqual(found("2026년 창업도약패키지(일반형) 창업기업 사업계획서 양식"), ["startup-leap-package", false]);
  assert.deepEqual(found("2026년 창업성공패키지 청년창업사관학교 신청서"), ["youth-startup-academy", false]);
  assert.deepEqual(found("예비창업패키지 2026"), ["startup-integrated-notice", false]);
  assert.deepEqual(found("2027년 창업중심대학 신규 주관기관 모집공고"), ["startup-integrated-notice", true]);
  assert.deepEqual(found("모두의 창업 프로젝트 2기 AI 솔루션 공급기업 모집공고"), ["startup-integrated-notice", true]);
  assert.deepEqual(found("2026년 초기창업패키지 로켓십 IR 경진대회 참가기업 모집 (4회차: 자율 분야)"), ["early-startup-package", false]);
  assert.deepEqual(found("초기창업패키지 주관기관별 창업기업 모집"), ["early-startup-package", false]);
  assert.equal(found("[인천] 2026년 IP창업존 51기 교육(모두의창업 연계과정) 모집 공고"), undefined);
  assert.equal(found("전남형 청년창업사관학교_2026"), undefined);
  assert.equal(found("초기창업·벤처기업 지원사업 모집"), undefined);
  assert.equal(found("[충북] 2026년 AX 수준진단ㆍ컨설팅 수요기업 수시 모집 공고"), undefined);
});
