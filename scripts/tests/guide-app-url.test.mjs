import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";

import { buildGuideAppUrl } from "../../src/components/site/molecules/guide/guide-app-url.ts";
import { hasPassed } from "../../src/components/site/molecules/guide/has-passed.ts";

register("./src-alias-loader.mjs", import.meta.url);
const { GUIDE_PAGES } = await import("../../src/data/guides/index.ts");
const { guideForNotice, smartFactoryLinks } = await import("../../src/data/guides/notice-programs.ts");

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

test("트랙 카드 /start?notice 링크는 외부 utm이 없을 때만 기본 guide/owned + utm_content를 붙이고 외부 utm을 우선 보존한다", () => {
  const noticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
  const appUrl = `https://app.docshunt.ai/start?notice=${noticeId}`;

  const defaultUrl = new URL(buildGuideAppUrl(appUrl, "smart-factory-2027", "", "guide", "sf_region_general"));
  assert.equal(defaultUrl.pathname, "/start");
  assert.deepEqual(Object.fromEntries(defaultUrl.searchParams), {
    notice: noticeId,
    utm_source: "guide",
    utm_medium: "owned",
    utm_campaign: "smart-factory-2027",
    utm_content: "sf_region_general",
  });

  const withTrackId = new URL(buildGuideAppUrl(appUrl, "smart-factory-2027", "?atTrackId=trk123", "guide", "sf_region_general"));
  assert.deepEqual(Object.fromEntries(withTrackId.searchParams), {
    notice: noticeId,
    atTrackId: "trk123",
    utm_source: "guide",
    utm_medium: "owned",
    utm_campaign: "smart-factory-2027",
    utm_content: "sf_region_general",
  });

  const externalUtm = new URL(
    buildGuideAppUrl(
      appUrl,
      "smart-factory-2027",
      "?utm_source=naver&utm_medium=cpc&utm_campaign=sf2027_ad&utm_term=스마트공장&utm_id=review-42",
      "guide",
      "sf_region_general",
    ),
  );
  assert.deepEqual(Object.fromEntries(externalUtm.searchParams), {
    notice: noticeId,
    utm_source: "naver",
    utm_medium: "cpc",
    utm_campaign: "sf2027_ad",
    utm_term: "스마트공장",
    utm_id: "review-42",
  });

  const attachmentAppUrl = `https://app.docshunt.ai/f/template?detailNoticeId=notice:${noticeId}`;
  const attachmentDefault = new URL(buildGuideAppUrl(attachmentAppUrl, "smart-factory-2027", "", "guide", "sf_region_general_attachments"));
  assert.deepEqual(Object.fromEntries(attachmentDefault.searchParams), {
    detailNoticeId: `notice:${noticeId}`,
    utm_source: "guide",
    utm_medium: "owned",
    utm_campaign: "smart-factory-2027",
    utm_content: "sf_region_general_attachments",
  });
  const attachmentExternal = new URL(
    buildGuideAppUrl(
      attachmentAppUrl,
      "smart-factory-2027",
      "?utm_source=naver&utm_id=review-42&utm_term=before",
      "guide",
      "sf_region_general_attachments",
    ),
  );
  assert.deepEqual(Object.fromEntries(attachmentExternal.searchParams), {
    detailNoticeId: `notice:${noticeId}`,
    utm_source: "naver",
    utm_id: "review-42",
    utm_term: "before",
  });
});

test("확장 utm_* 태그와 중복 키를 보존하고 앱 제어 파라미터는 덮어쓰지 않는다", () => {
  const noticeId = "d73a8964-4b57-b0bf-0c75-247c007bb1f9";
  const startAppUrl = `https://app.docshunt.ai/start?notice=${noticeId}`;

  // ?utm_source_platform=GoogleAds 단독 유입 시 기본 guide/owned로 덮어쓰지 않는다.
  const platformOnly = new URL(
    buildGuideAppUrl(startAppUrl, "smart-factory-2027", "?utm_source_platform=GoogleAds", "guide", "sf_region_general"),
  );
  assert.deepEqual(Object.fromEntries(platformOnly.searchParams), {
    notice: noticeId,
    utm_source_platform: "GoogleAds",
  });

  const exportPlatformOnly = new URL(buildGuideAppUrl(APP, "export-support-programs", "?utm_source_platform=GoogleAds"));
  assert.deepEqual(Object.fromEntries(exportPlatformOnly.searchParams), {
    utm_source_platform: "GoogleAds",
  });

  // 확장 utm_* 3종 동시 유입 시 전부 보존하고 notice/mode 같은 제어 파라미터는 무시한다.
  const extended = new URL(
    buildGuideAppUrl(
      startAppUrl,
      "smart-factory-2027",
      "?utm_source=naver&utm_source_platform=GoogleAds&utm_creative_format=video&notice=evil&mode=basic",
      "guide",
      "sf_region_general",
    ),
  );
  assert.deepEqual(Object.fromEntries(extended.searchParams), {
    notice: noticeId,
    utm_source: "naver",
    utm_source_platform: "GoogleAds",
    utm_creative_format: "video",
  });

  // 중복 키는 첫 번째 비어 있지 않은 값으로 통일된다.
  const duplicate = new URL(
    buildGuideAppUrl(
      startAppUrl,
      "smart-factory-2027",
      "?utm_source=old&utm_source=new&utm_id=old-id&utm_id=new-id",
      "guide",
      "sf_region_general",
    ),
  );
  assert.deepEqual(Object.fromEntries(duplicate.searchParams), {
    notice: noticeId,
    utm_source: "old",
    utm_id: "old-id",
  });
});

const found = (title, agency, noticeId) => {
  const match = guideForNotice(title, agency, noticeId);
  return match && [match.guide.slug, match.forOperators];
};

test("공고 제목으로 사업 안내 페이지를 찾는다(운영 공고 제목)", () => {
  assert.deepEqual(found("2026년 초기창업패키지(일반형) 사업계획서 양식"), ["early-startup-package", false]);
  assert.deepEqual(found("2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 공고"), ["early-startup-package", true]);
  assert.deepEqual(found("2026년 창업도약패키지(일반형) 창업기업 사업계획서 양식"), ["startup-leap-package", false]);
  assert.deepEqual(found("2026년 창업성공패키지 청년창업사관학교 신청서"), ["youth-startup-academy", false]);
  assert.deepEqual(found("예비창업패키지 2026"), ["startup-integrated-notice", false]);
  assert.deepEqual(found("2027년 창업중심대학 신규 주관기관 모집공고"), ["startup-central-university", true]);
  assert.deepEqual(found("2026년도 창업중심대학 지역기반 (예비)창업기업 모집공고(수정)"), ["startup-central-university", false]);
  assert.deepEqual(found("재도전성공패키지(추경)_2026"), ["restart-success-package", false]);
  assert.deepEqual(found("2026년도 재도전성공패키지 예비재창업자 및 재창업기업 모집공고"), ["restart-success-package", false]);
  assert.deepEqual(found("2026년도 딥테크 특화 창업중심대학 추천형 창업기업 모집공고"), ["startup-central-university", false]);
  assert.equal(found("2026  한남대학교 창업중심대학 Lab-Start 교원창업 역량강화 세미나 참가자 모집"), undefined);
  assert.equal(found("[창업중심대학]2026 대학연합 지역관광 창업경진대회(K-TOURISM STARTUP CHALLENGE)"), undefined);
  assert.equal(found("2026년 재도전성공패키지 충청·강원권 커뮤니티 데이"), undefined);
  assert.equal(found("재도전성공패키지 성과교류(커뮤니티 데이) 참가자 모집"), undefined);
  assert.deepEqual(found("2026년 창업중심대학 빅데이터 분야 창업기업 모집공고"), ["startup-central-university", false]);
  assert.deepEqual(found("2026년 「창업도시 조성 프로젝트」 창업기업 모집 통합공고(투자연계형 창업패키지, 지역창업패키지)"), [
    "regional-startup-package",
    false,
  ]);
  assert.deepEqual(found("2026년 창업도시 조성 프로젝트 창업기업 통합 공고(투자연계형 창업패키지ㆍ지역창업패키지)"), [
    "regional-startup-package",
    false,
  ]);
  assert.equal(found("2026년 창업도시 조성 프로젝트 창업도시 모집 공고"), undefined);
  assert.equal(found("[대구] 2026년 창업도시 조성 프로젝트 참가기업 모집 공고"), undefined);
  assert.deepEqual(found("모두의 창업 프로젝트 2기 AI 솔루션 공급기업 모집공고"), ["startup-integrated-notice", true]);
  assert.deepEqual(found("2026년 초기창업패키지 로켓십 IR 경진대회 참가기업 모집 (4회차: 자율 분야)"), ["early-startup-package", false]);
  assert.deepEqual(found("초기창업패키지 주관기관별 창업기업 모집"), ["early-startup-package", false]);
  assert.equal(found("[인천] 2026년 IP창업존 51기 교육(모두의창업 연계과정) 모집 공고"), undefined);
  assert.equal(found("전남형 청년창업사관학교_2026"), undefined);
  assert.equal(found("초기창업·벤처기업 지원사업 모집"), undefined);
  assert.equal(found("[충북] 2026년 AX 수준진단ㆍ컨설팅 수요기업 수시 모집 공고"), undefined);
});

test("초기와 도약을 함께 뽑는 공고는 두 안내를 나란히 잇는다", () => {
  const second = (title) => guideForNotice(title)?.secondGuide?.slug;
  assert.equal(second("2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 공고"), "startup-leap-package");
  assert.equal(second("2027년도 초기창업·창업도약 패키지 사업 신규 주관기관 모집 수정공고"), "startup-leap-package");
  assert.equal(second("2026년 초기창업패키지(일반형) 사업계획서 양식"), undefined);
  assert.equal(second("2026년 창업도약패키지(일반형) 창업기업 사업계획서 양식"), undefined);
});

test("중소벤처기업부와 운영기관의 수출 사업 공고만 수출 안내로 잇는다", () => {
  const MSS = "중소벤처기업부";
  assert.deepEqual(found("2026년 수출지원기반활용사업 참여기업 3차 모집공고", MSS), ["export-voucher", false]);
  assert.deepEqual(found("2027년 중소기업 수출지원사업 통합공고", "중소벤처기업부 장관"), ["export-support-programs", false]);
  assert.deepEqual(found("2026년 글로벌 강소기업 1,000+ 프로젝트 참여기업 모집공고", MSS), ["global-strong-smes", false]);
  assert.equal(found("글로벌 강소기업 1,000+ 프로젝트 지정기업 해외마케팅 지원사업 참여기업 모집 공고", MSS), undefined);
  assert.deepEqual(found("2027년 신성장 분야 혁신기업 육성 참여기업 모집공고", MSS), ["export-support-programs", false]);
  assert.deepEqual(found("2027년 신성장 분야 혁신기업 육성 (신안보)", "중소기업기술정보진흥원"), ["export-support-programs", false]);
  assert.deepEqual(found("2027년 신성장 분야 혁신기업 육성 (제약바이오)", "중소기업기술정보진흥원, 한국보건산업진흥원"), [
    "export-support-programs",
    false,
  ]);
  assert.equal(found("2026년 창업성장기술개발사업(디딤돌) 창업기업 과제 모집공고", "중소기업기술정보진흥원"), undefined);
  assert.equal(found("2026년 중소기업 기술혁신개발사업(수출지향형) 시행계획 공고", "중소기업기술정보진흥원"), undefined);
  assert.equal(found("[경기] 2027년 신성장 분야 혁신기업 육성 (신안보)", "중소기업기술정보진흥원"), undefined);
  assert.deepEqual(found("2026년 글로벌기업 협업프로그램 창업기업 모집 공고", "창업진흥원"), ["global-corporate-collaboration", false]);
  assert.deepEqual(found("2026년 글로벌기업 협업프로그램(추경) 창업기업 모집", "중소벤처기업장관"), [
    "global-corporate-collaboration",
    false,
  ]);
  assert.deepEqual(found("(구글플레이) 창구 프로그램 사업계획서", "창업진흥원"), ["global-corporate-collaboration", false]);
  assert.equal(found("2026년 글로벌기업 협업프로그램 세미나 참가자 모집", "창업진흥원"), undefined);
  assert.equal(found("글로벌 기업 협업 세미나 참가기업 모집", "창업진흥원"), undefined);
  assert.equal(found("2026년 우체국쇼핑 창구전시판매 히트상품 공개모집 공고", "창업진흥원"), undefined);
  assert.deepEqual(found("2027년 글로벌 액셀러레이팅(GMEP) 지원사업 주관기관 모집 공고", MSS), ["export-support-programs", true]);
  assert.deepEqual(found("2026년 수출컨소시엄 주관단체 및 과제 모집 공고", MSS), ["export-support-programs", true]);
  assert.deepEqual(found("2027년 수출컨소시엄 주관단체 2차 모집 공고", MSS), ["export-support-programs", true]);
  assert.equal(found("[전북] 2026년 수출바우처 지원사업 참여기업 모집 공고", MSS), undefined);
  assert.equal(found("2026년 수출바우처사업 참여기업 모집공고", "산업통상부"), undefined);
  assert.equal(found("2026년 글로벌 액셀러레이팅 참여기업 모집", "부산광역시"), undefined);
  assert.equal(found("2026년 수출바우처사업 참여기업 모집공고"), undefined);
});

test("스마트공장 7종과 로봇 2종·공정자동화 1종은 운영 확정 public_id 10종 화이트리스트로만 연결한다", () => {
  const smartFactory7 = [
    ["d73a8964-4b57-b0bf-0c75-247c007bb1f9", "2027년 지역성장(지역전략산업 정부일반형) 스마트공장 구축지원사업", "19개 지역 테크노파크"],
    ["472c2ba4-12e3-9d9f-2d9c-c4f79836b929", "2027년 지역성장(지역전략산업 제조AI특화) 스마트공장 구축지원사업", "19개 지역 테크노파크"],
    [
      "c103897d-4821-edf4-6f1d-ad6ee81d140b",
      "2027년 스마트공장 구축지원사업 (자율형공장)",
      "지역전략산업 19개 TP 및 자율형 운영 업종기관 공통",
    ],
    ["8664a41b-4dfe-3658-6ca5-5de753a5d579", "2027년 스마트공장 구축지원사업 (상생형 AX선도모델)", "19개 상생 컨소시엄 공통"],
    ["6a2da9a2-0bca-0934-b5fe-7a0661ced6db", "2027년 지역성장(산업단지특화 정부일반형) 스마트공장 구축지원사업", "한국산업단지공단"],
    ["7551f428-a307-7612-d17c-5553e1087e12", "2027년 지역성장(산업단지특화 제조AI특화) 스마트공장 구축지원사업", "한국산업단지공단"],
    ["8592d91b-cf9f-8f1c-5f24-5580338d8097", "2027년 업종특화(경북식품 정부일반형) 스마트공장 구축지원사업", "구미전자정보기술원"],
  ];
  const robotAuto3 = [
    [
      "c7bb53b9-e060-a49b-b023-e9b434e4935a",
      "2027년 로봇활용 제조혁신 지원사업 (일반 및 노후로봇 교체)",
      "중소벤처기업부 / 한국로봇산업진흥원(KIRIA)",
    ],
    [
      "f5b39316-b439-30fc-6b95-52f2a182738d",
      "2027년 로봇활용 제조혁신 지원사업 (AI 기술 활용)",
      "중소벤처기업부 / 한국로봇산업진흥원(KIRIA)",
    ],
    [
      "63cbdb79-d01b-2a92-a97a-5d2ceb87062e",
      "2027년 제조기반기업 공정자동화 구축 지원사업 수정 공고",
      "중소벤처기업부 / 국가뿌리산업진흥센터",
    ],
  ];

  const portal = "https://www.smart-factory.kr/";
  const notice = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1073564&parentSeq=1073564";
  const originalNotice = "https://www.mss.go.kr/site/smba/ex/bbs/View.do?cbIdx=310&bcIdx=1072666&parentSeq=1072666";
  for (const [id, title, agency] of smartFactory7) {
    assert.deepEqual(smartFactoryLinks(`NOTICE:${id.toUpperCase()}`, portal), { notice, portal });
    assert.deepEqual(found(title, agency, id), ["smart-factory-2027", false]);
    assert.deepEqual(found(title, "변경된 주관기관명", `NOTICE:${id.toUpperCase()}`), ["smart-factory-2027", false]);
  }
  const id = smartFactory7[0][0];
  const listings = "https://www.smart-factory.kr/usr/bg/ba/ma/bsnsPbanc";
  assert.deepEqual(smartFactoryLinks(id, notice), { notice, portal });
  assert.deepEqual(smartFactoryLinks(id, originalNotice), { notice, portal });
  assert.deepEqual(smartFactoryLinks(id, listings), { notice, portal });
  for (const other of [null, undefined, "javascript:alert(1)", portal + "?revision=2", notice + "&revision=2"]) {
    assert.equal(smartFactoryLinks(id, other), undefined);
  }
  assert.equal(smartFactoryLinks("unknown", portal), undefined);
  for (const [id, title, agency] of robotAuto3) {
    assert.equal(smartFactoryLinks(id, portal), undefined);
    assert.deepEqual(found(title, agency, id), ["manufacturing-robot-automation-2027", false]);
    assert.deepEqual(found(title, null, ` notice:${id.toUpperCase()} `), ["manufacturing-robot-automation-2027", false]);
  }

  // 화이트리스트 밖 공고는 제목·기관이 같거나 비슷해도 절대 오매칭되지 않는다.
  assert.equal(
    found("2026년 스마트공장 구축지원사업 모집 공고", "중소기업기술정보진흥원", "00000000-0000-0000-0000-000000002026"),
    undefined,
  );
  assert.equal(found("2026년 로봇활용 제조혁신 지원사업 공고", "한국로봇산업진흥원", "00000000-0000-0000-0000-000000002027"), undefined);
  assert.equal(
    found("2027년 업종특화(경북식품 제조AI특화) 스마트공장 구축지원사업", "구미전자정보기술원", "11111111-1111-1111-1111-111111111111"),
    undefined,
  );
  // 동일 제목·기관의 비공개 공정자동화 중복 행(bizinfo) 미매칭
  assert.equal(
    found(
      "2027년 제조기반기업 공정자동화 구축 지원사업 수정 공고",
      "중소벤처기업부 / 국가뿌리산업진흥센터",
      "6c39248a-31c1-100a-0ddb-325cc4d0d823",
    ),
    undefined,
  );
  assert.equal(
    found("2027년 스마트공장 구축지원사업 주관기관 모집 공고", "중소기업기술정보진흥원", "22222222-2222-2222-2222-222222222222"),
    undefined,
  );
  assert.equal(
    found(
      "[전북] 2027년 전북 지역특화형(농ㆍ식품기업) 스마트공장 구축지원 사업 공고",
      "중소벤처기업부",
      "5f23f762-51cb-fe3d-ca8b-f32959ff60e2",
    ),
    undefined,
  );
  assert.equal(
    found(
      "[경남] 2026년 5차 뿌리기업 맞춤형 제조로봇 공정연구 및 보급사업 지원대상기업 모집 공고",
      "경상남도",
      "9892aa96-09e4-1d9b-0750-1b2df2a8ffa3",
    ),
    undefined,
  );
  assert.equal(found("2027년 스마트공장 구축지원사업 (자율형공장)", "19개 지역 테크노파크"), undefined);

  // 기존 창업 가이드는 그대로 유지된다(멘토기관 포함).
  assert.deepEqual(found("2027년 「모두의 창업 프로젝트」 멘토기관 모집 공고", "창업진흥원", "62186d52-696b-cb71-09a1-39a960b11dc9"), [
    "startup-integrated-notice",
    false,
  ]);
});

test("정해진 시각부터 상태 문구를 바꾸고 신규 가이드 2종의 10개 트랙 마감과 ID가 정확하다", () => {
  const at = "2026-12-30T18:00:00+09:00";
  assert.equal(hasPassed(undefined), false);
  assert.equal(hasPassed(at, Date.parse("2026-12-30T08:59:59Z")), false);
  assert.equal(hasPassed(at, Date.parse("2026-12-30T09:00:00Z")), true);
  const exportNotice = GUIDE_PAGES.find(({ slug }) => slug === "export-support-programs");
  assert.equal(Date.parse(exportNotice.status.after.at), Date.parse("2027-01-15T17:00:00+09:00"));

  const sfGuide = GUIDE_PAGES.find(({ slug }) => slug === "smart-factory-2027");
  const sfCutoff = Date.parse("2027-01-06T08:00:00Z");
  assert.equal(Date.parse(sfGuide.status.after.at), sfCutoff);
  assert.equal(hasPassed(sfGuide.status.after.at, sfCutoff - 1), false);
  assert.equal(hasPassed(sfGuide.status.after.at, sfCutoff), true);
  const sfIds = sfGuide.sections.flatMap((s) => s.blocks.flatMap((b) => (b.type === "trackCards" ? b.cards.map((c) => c.noticeId) : [])));
  assert.deepEqual(sfIds, [
    "d73a8964-4b57-b0bf-0c75-247c007bb1f9",
    "472c2ba4-12e3-9d9f-2d9c-c4f79836b929",
    "c103897d-4821-edf4-6f1d-ad6ee81d140b",
    "8664a41b-4dfe-3658-6ca5-5de753a5d579",
    "6a2da9a2-0bca-0934-b5fe-7a0661ced6db",
    "7551f428-a307-7612-d17c-5553e1087e12",
    "8592d91b-cf9f-8f1c-5f24-5580338d8097",
  ]);

  const raGuide = GUIDE_PAGES.find(({ slug }) => slug === "manufacturing-robot-automation-2027");
  const raCutoff = Date.parse("2027-01-21T08:00:00Z");
  assert.equal(Date.parse(raGuide.status.after.at), raCutoff);
  assert.equal(hasPassed(raGuide.status.after.at, raCutoff - 1), false);
  assert.equal(hasPassed(raGuide.status.after.at, raCutoff), true);
  const raIds = raGuide.sections.flatMap((s) => s.blocks.flatMap((b) => (b.type === "trackCards" ? b.cards.map((c) => c.noticeId) : [])));
  assert.deepEqual(raIds, [
    "c7bb53b9-e060-a49b-b023-e9b434e4935a",
    "f5b39316-b439-30fc-6b95-52f2a182738d",
    "63cbdb79-d01b-2a92-a97a-5d2ceb87062e",
  ]);

  for (const { slug, status, sections } of GUIDE_PAGES) {
    if (status.after)
      assert.ok(
        /(?:Z|[+-]\d{2}:\d{2})$/.test(status.after.at) && Date.parse(status.after.at),
        `${slug}: status.after.at needs a time zone`,
      );
    for (const section of sections) {
      for (const block of section.blocks) {
        if (block.type === "trackCards") {
          assert.ok(
            /(?:Z|[+-]\d{2}:\d{2})$/.test(block.until) && Date.parse(block.until),
            `${slug}#${section.id}: trackCards.until needs a time zone`,
          );
          assert.equal(Date.parse(block.until), Date.parse(status.after.at), `${slug}#${section.id} deadline mismatch`);
        }
      }
    }
  }
});

// 공고 날 수정본은 채울 자리에 TODO_D0 표시와 2099년 날짜를 넣어 초안 PR로 올려 둔다. 하나라도 남으면 CI와 배포 검사가 실패한다.
// 값을 채우는 중간에 이 컴퓨터에서 커밋할 때만 ALLOW_TODO_D0=1로 건너뛴다. CI에서는 건너뛰지 못한다.
const UNFILLED = /TODO_D0|\b2099[-.]/;
const guideFolder = new URL("../../src/data/guides/", import.meta.url);
const guideFiles = (await readdir(guideFolder, { recursive: true })).filter((name) => name.endsWith(".ts")).sort();
const guideSources = await Promise.all(
  guideFiles.map(async (name) => ({ name, source: await readFile(new URL(name, guideFolder), "utf8") })),
);

test("안내 데이터에 공고 날 채울 자리가 남아 있지 않다", { skip: !process.env.CI && process.env.ALLOW_TODO_D0 === "1" }, () => {
  const left = guideSources.flatMap(({ name, source }) =>
    source.split("\n").flatMap((line, index) => (UNFILLED.test(line) ? [`${name}:${index + 1} ${line.trim()}`] : [])),
  );
  assert.deepEqual(left, [], "공고 원문을 보고 채운 뒤 표시를 지운다");
});

// 아직 채우지 않은 D0는 위 시험이 잡으므로 여기서는 다 채운 D0의 값만 본다.
test("공고 날 채운 값에 빈칸이 없고 마감 날짜가 서로 맞는다", async () => {
  for (const { name, source } of guideSources) {
    if (!/^(?:export )?const D0 = /m.test(source)) continue;
    const { D0 } = await import(new URL(name, guideFolder));
    assert.ok(D0, `${name}: D0를 export해야 값을 검사할 수 있다`);
    if (UNFILLED.test(JSON.stringify(D0))) continue;

    const { missingTracks, tracks, ...values } = D0;
    assert.equal(typeof missingTracks, "string", `${name}: missingTracks는 문장이나 빈 문자열이다`);
    assert.ok(tracks.length > 0, `${name}: tracks가 비어 있다`);
    const texts = [...Object.entries(values), ...tracks.flatMap((row, index) => row.map((cell) => [`tracks[${index}]`, cell]))];
    for (const [key, value] of texts) assert.ok(value.trim(), `${name}: ${key}가 비어 있다`);

    const end = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):00\+09:00$/.exec(D0.applyEndAt);
    assert.ok(end && Date.parse(D0.applyEndAt), `${name}: applyEndAt은 2027-02-12T16:00:00+09:00처럼 쓴다`);
    const [year, month, day, hour, minute] = end.slice(1).map(Number);
    const date = `${month}월 ${day}일`;
    assert.equal(D0.applyEndDate, date, `${name}: applyEndDate가 applyEndAt과 다르다`);
    assert.equal(D0.applyEnd, `${date} ${hour}시${minute ? ` ${minute}분` : ""}`, `${name}: applyEnd가 applyEndAt과 다르다`);

    const page = GUIDE_PAGES.find(({ slug }) => name === `${slug}.ts`);
    assert.equal(year, Number.parseInt(page.title, 10), `${name}: 마감 연도가 검색 제목의 연도와 다르다`);

    assert.match(D0.checkedAt, /^\d{4}-\d{2}-\d{2}$/, `${name}: checkedAt은 2027-01-22처럼 쓴다`);
    // 접수가 끝난 뒤 공고 주소를 마감 주소로 바꾸면 확인일이 마감보다 늦어도 된다.
    const isOpen = JSON.stringify(page).includes(`bizpbanc-ongoing.do?schM=view&pbancSn=${D0.noticeId}`);
    if (isOpen) assert.ok(D0.applyEndAt.slice(0, 10) >= D0.checkedAt, `${name}: 마감일이 확인일보다 이르다`);
  }
});
