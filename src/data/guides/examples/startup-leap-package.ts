import type { GuideBlock, GuideSection } from "../types";

/**
 * 2027 양식이 나오면 바꿀 자리. 앱에서 2027 양식이 열리는 것을 확인한 뒤 한꺼번에 바꾼다.
 * 비율(limits)이나 협약기간이 달라지면 아래 sales2025·forecast·budget과 일정표의 날짜도 맞춘다.
 * 본문에서 "2026년 공고"와 "10개월"로 찾아 협약기간과 베껴 쓰기 제재를, "2,000만 원", "시금형", "재료비"로 찾아 관리지침 내용을 새 공고와 대조한다.
 * src/seo/crawler-content.ts의 "2026년 창업도약패키지 일반형 양식"과 /sample의 2026년 문장도 함께 바꾼다.
 */
const FORM = {
  label: "2026년 일반형 공고 양식",
  noticeUrl: "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176065",
  appPath: "/f/template?detailNoticeId=2076780f-bb93-c585-3661-ae337658ea25",
  buttonLabel: "2026년 양식에 내 사업 넣어 보기",
  buttonUntil: "2027-12-31T23:59:59+09:00",
  /** 지방우대 비해당 지역(서울 등)의 총사업비 대비 비율 */
  limits: { governmentMax: 70, cashMin: 10, inKindMax: 20 },
} as const;

const comma = (amount: number) => amount.toLocaleString("ko-KR");
/** 만 원 단위 금액을 "2억 4,600만 원"처럼 적는다. */
const korean = (amount: number) => {
  const [eok, man] = [Math.floor(amount / 10_000), amount % 10_000];
  return [eok ? `${eok}억` : "", man ? `${comma(man)}만` : ""].filter(Boolean).join(" ") + " 원";
};

/** 단위: 만 원. 고객 수와 가격은 본문, 실적표, 추정 매출표가 함께 쓴다. */
const PRICE = { cafe: 6, office: 9, repair: 8, sensor: 3 };
const customers = { cafe: 200, office: 50, newCafe: 40, sensor: 100, sensorNextYear: 250 };
const repairs = { total: 600, warned: 360, forecast: 420 };

const sales2025 = [
  {
    market: "개인 카페",
    product: "정기 점검 구독",
    basis: `${customers.cafe}곳 × 12개월 × ${PRICE.cafe}만 원`,
    amount: customers.cafe * 12 * PRICE.cafe,
  },
  {
    market: "사무실",
    product: "정기 점검 구독",
    basis: `${customers.office}곳 × 12개월 × ${PRICE.office}만 원`,
    amount: customers.office * 12 * PRICE.office,
  },
  {
    market: "카페·사무실",
    product: "긴급 수리, 부품 교체",
    basis: `${repairs.total}건 × ${PRICE.repair}만 원`,
    amount: repairs.total * PRICE.repair,
  },
];

const forecast = [
  {
    market: "기존 카페",
    period: "26.04 ~ 27.01",
    basis: `${customers.cafe}곳 × 10개월 × ${PRICE.cafe}만 원`,
    amount: customers.cafe * 10 * PRICE.cafe,
  },
  {
    market: "새 카페",
    period: "26.10 ~ 27.01",
    basis: `${customers.newCafe}곳 × 4개월 × ${PRICE.cafe}만 원`,
    amount: customers.newCafe * 4 * PRICE.cafe,
  },
  {
    market: "기존 사무실",
    period: "26.04 ~ 27.01",
    basis: `${customers.office}곳 × 10개월 × ${PRICE.office}만 원`,
    amount: customers.office * 10 * PRICE.office,
  },
  {
    market: "센서 알림 요금",
    period: "26.10 ~ 27.01",
    basis: `${customers.sensor}곳 × 4개월 × ${PRICE.sensor}만 원`,
    amount: customers.sensor * 4 * PRICE.sensor,
  },
  {
    market: "긴급 수리",
    period: "26.04 ~ 27.01",
    basis: `${repairs.forecast}건 × ${PRICE.repair}만 원`,
    amount: repairs.forecast * PRICE.repair,
  },
];

const totalOf = (rows: { amount: number }[]) => rows.reduce((total, row) => total + row.amount, 0);
const salesTotal = totalOf(sales2025);
const forecastTotal = totalOf(forecast);

/** 단위: 만 원. 금액은 산출 근거의 곱셈과 같아야 한다. */
const DEVICES = { trial: 30, paid: customers.sensor, spare: 20 };
const deviceTotal = DEVICES.trial + DEVICES.paid + DEVICES.spare;
const budget = [
  { item: "재료비", basis: `단말기 부품 ${deviceTotal}대 × 14만 원`, government: deviceTotal * 14, cash: 0, inKind: 0 },
  { item: "외주용역비", basis: "단말기 회로와 케이스 설계 1건", government: 1800, cash: 0, inKind: 0 },
  { item: "외주용역비", basis: "케이스 시금형 1벌", government: 1200, cash: 0, inKind: 0 },
  { item: "외주용역비", basis: "알림 화면 개발, 개발자 2명 × 3개월 × 600만 원", government: 2 * 3 * 600, cash: 0, inKind: 0 },
  { item: "인건비(시험·설치 직원)", basis: "1명 × 4개월 × 325만 원", government: 4 * 325, cash: 0, inKind: 0 },
  { item: "지급수수료", basis: "전자파 적합성 시험·인증 1건", government: 500, cash: 0, inKind: 0 },
  { item: "인건비(개발 직원)", basis: "1명 × 5개월 × 300만 원", government: 0, cash: 5 * 300, inKind: 0 },
  { item: "인건비(대표자)", basis: "월 500만 원 × 10개월 × 참여율 50%", government: 0, cash: 0, inKind: (500 * 10 * 50) / 100 },
  { item: "사무실 임차료", basis: "월 50만 원 × 10개월", government: 0, cash: 0, inKind: 50 * 10 },
];

const sum = (key: "government" | "cash" | "inKind") => budget.reduce((total, row) => total + row[key], 0);
const [government, cash, inKind] = [sum("government"), sum("cash"), sum("inKind")];
const total = government + cash + inKind;
const outsourcing = budget.filter((row) => row.item === "외주용역비").reduce((amount, row) => amount + row.government, 0);
const won = (amount: number) => (amount ? comma(amount) : "-");
const share = (amount: number) => (amount / total) * 100;

if (share(government) > FORM.limits.governmentMax || share(cash) < FORM.limits.cashMin || share(inKind) > FORM.limits.inKindMax) {
  throw new Error("창업도약패키지 작성 예시의 사업비가 공고의 자부담 비율을 벗어났습니다.");
}

const formLink = { path: FORM.appPath, label: FORM.buttonLabel, until: FORM.buttonUntil, note: "초안 전체 보기는 Pro 이상 유료" };

const blocks: GuideBlock[] = [
  {
    type: "paragraph",
    text: `카페와 사무실의 커피머신을 매달 점검해 주는 5년 차 회사를 예로 들어 [${FORM.label}](${FORM.noticeUrl})을 일반현황부터 기업 구성까지 채웠습니다. 독스헌트 AI가 쓴 초안을 다시 줄이고 숫자를 맞춘 가상 예시입니다. 회사, 고객 수, 시험 기록, 매출, 금액은 모두 지어낸 것이며 선정된 사업계획서가 아닙니다.`,
  },
  {
    type: "paragraph",
    text: "이미 매출이 있는 회사라서 2025년에 번 돈, 협약기간에 벌 돈, 지원금으로 만들 것이 어떻게 이어지는지를 중심으로 썼습니다. 기업명과 사업자번호, 지원 분야 선택, 이미지, 3-1의 기술 보호 계획, 3-2-2의 자본금과 지분 변화, 직원별 경력은 뺐으니 직접 채워야 합니다.",
  },
  {
    type: "filledForm",
    title: "신청 및 일반현황",
    content: [
      {
        type: "table",
        caption: "신청 및 일반현황 (일부)",
        columns: ["양식의 칸", "채운 내용"],
        rows: [
          ["개업연월일", "2021년 4월 (양식에는 날짜까지 적음)"],
          ["창업아이템명", "고장 전에 알려 주는 센서를 붙인 커피머신 정기 점검 구독 서비스"],
          [
            "총사업비 구성 계획",
            `정부지원 ${government / 100}백만 원 + 현금 ${cash / 100}백만 원 + 현물 ${inKind / 100}백만 원 = ${total / 100}백만 원`,
          ],
          ["지방우대 지역 해당여부", "지방우대 비해당 지역 (본점이 서울이라고 가정)"],
        ],
      },
    ],
    formLink,
    why: "아이템명만 읽어도 지금 하는 일(정기 점검)과 새로 더할 것(센서)이 함께 보입니다. 2021년 4월에 개업해 2026년 공고의 업력 조건에도 들어갑니다.",
    swap: "내 회사가 이미 파는 것과 이번에 더할 것을 한 줄에 넣으세요. 업력은 [업력 세는 기준](/blog_detail/startup-business-age-criteria)으로 먼저 확인합니다.",
  },
  {
    type: "filledForm",
    title: "창업아이템 개요 및 사업화 계획(요약)",
    content: [
      {
        type: "table",
        caption: "개요(요약) (일부)",
        columns: ["양식의 칸", "채운 내용"],
        rows: [
          [
            "아이템 개요",
            "커피머신 바깥쪽 물 호스와 보일러에 센서 단말기를 붙여 온도, 압력, 물 흐름을 10분마다 잼. 값이 평소와 달라지면 점검 기사의 화면에 매장 이름과 의심 부품이 떠서 고장 나기 전에 방문함.",
          ],
          [
            "중장기 사업 로드맵",
            `2026년 센서 알림 유료 고객 ${customers.sensor}곳, 2027년 ${customers.sensorNextYear}곳. 2028년에는 카페의 제빙기와 그라인더까지 점검.`,
          ],
          [
            "협약기간 내 사업화 로드맵",
            "단말기 설계와 화면 개발(26.04 ~ 26.07), 인증과 시범 사용(26.07 ~ 26.09), 유료 설치(26.10 ~ 27.01)",
          ],
          ["협약기간 내 산출물 목표", `센서 단말기 ${deviceTotal}대, 점검 기사용 알림 화면 1개`],
        ],
      },
    ],
    why: `산출물을 개수로 적었습니다. 단말기 ${deviceTotal}대는 시범 ${DEVICES.trial}대, 유료 고객 ${DEVICES.paid}대, 교환용 ${DEVICES.spare}대를 더한 수이고 뒤의 재료비에 그대로 나옵니다.`,
    swap: "본문을 다 쓴 뒤 마지막에 채우세요. 협약이 끝나는 날 세어 볼 수 있는 결과물과 개수로 적습니다.",
    check: "로드맵의 연도별 목표가 본문의 자금 조달 계획과 같은지 보세요. 이 예시는 2027년 250곳이 두 곳에 나옵니다.",
  },
  {
    type: "filledForm",
    title: "1. 문제인식: 개발 동기와 현황",
    content: [
      {
        type: "points",
        heading: "한 달에 한 번 가서는 고장 조짐을 볼 수 없음",
        items: [
          `2025년 긴급 수리 ${repairs.total}건을 원인별로 나눠 보니 ${repairs.warned}건(${(repairs.warned / repairs.total) * 100}%)은 온도, 압력, 물 흐름이 며칠 전부터 달라지는 고장이었음.`,
          "카페는 머신이 멈추면 그날 커피를 팔지 못함. 회사도 급한 출동이 겹쳐 정해 둔 점검 일정을 미룸.",
        ],
      },
      {
        type: "points",
        heading: "카페 10곳에서 8주 동안 재 봄",
        items: [
          "온도계와 압력계를 붙이고 고장이 난 때와 맞춰 봄. 고장 14건 가운데 9건은 이틀 넘게 먼저 값이 달라짐.",
          "이 신호를 자동으로 받아 고장 전에 방문하려고 단말기와 알림 화면을 만듦.",
        ],
      },
    ],
    why: "창업할 때의 문제가 아니라 서비스를 팔면서 확인한 한계를 적었습니다. 시장이 커진다는 말 대신 회사의 수리 기록에서 이유를 찾았습니다.",
    swap: "수리, 문의, 해지, 반품 기록을 이유별로 세어 보세요. 가장 많은 이유 하나가 이번에 고칠 문제입니다.",
    check:
      "작은 시험의 결과를 크게 부풀리지 않았는지 보세요. 14건 중 9건은 '고장의 64%를 예측한다'가 아니라 '10곳에서 9건을 먼저 봤다'까지만 말할 수 있습니다.",
  },
  {
    type: "filledForm",
    title: "2-1-1. 창업아이템 소개 및 개선과제",
    content: [
      {
        type: "table",
        caption: "지금 하는 서비스와 이번에 바꿀 것",
        columns: ["구분", "지금", "협약기간에 바꿀 것"],
        rows: [
          ["고장을 아는 때", "고객이 전화한 뒤", "값이 달라진 날 기사 화면에 알림"],
          ["방문 준비", "가서 원인을 찾고 부품을 가지러 돌아옴", "의심 부품을 보고 챙겨 감"],
          [
            "고객이 내는 돈",
            `카페 월 ${PRICE.cafe}만 원, 사무실 월 ${PRICE.office}만 원`,
            `센서 알림을 고르면 월 ${PRICE.sensor}만 원 추가`,
          ],
          ["단말기", "없음", "빌려주고, 해지하면 돌려받아 다시 씀"],
        ],
      },
    ],
    why: "양식이 아이템 소개와 개선 과제를 함께 물어 '지금'과 '바꿀 것'을 나란히 놓았습니다. 지원금으로 무엇이 달라지는지가 표에서 바로 보입니다.",
    swap: "내 제품의 지금 상태를 먼저 적고, 바꿀 것은 협약기간 안에 끝낼 수 있는 것만 넣으세요.",
    check: "아직 만들지 않은 기능을 이미 되는 것처럼 적지 않았는지 보세요. 이 예시의 센서 알림은 신청할 때 없는 기능입니다.",
  },
  {
    type: "filledForm",
    title: "2-1-2. 목표시장(고객) 분석",
    content: [
      {
        type: "points",
        heading: "먼저 팔 곳은 이미 매달 찾아가는 카페",
        items: [
          "개인 카페 점주: 영업 중에 머신이 멈추지 않는 것이 가장 중요함. 단말기를 사는 것보다 빌려 쓰는 쪽을 원함.",
          "사무실 총무 담당자: 고장 신고와 업체 연락을 대신 맡길 곳이 필요함.",
        ],
      },
      {
        type: "table",
        caption: "고객이 고를 수 있는 다른 방법과 비교",
        columns: ["구분", "이 서비스", "동네 수리점", "제조사 서비스"],
        rows: [
          ["언제 오나", "매달, 그리고 값이 달라졌을 때", "고장 나서 부른 뒤", "고장을 접수한 뒤"],
          ["어떤 머신을 보나", "여러 제조사", "업체마다 다름", "자기 회사 제품"],
          ["점검일 사이의 변화", "10분마다 잼 (이번에 개발)", "보지 않음", "제조사와 기종에 따라 확인 필요"],
        ],
      },
    ],
    why: "고객마다 원하는 것을 따로 적고, 고객이 지금 고를 수 있는 방법과 비교했습니다. 확인하지 못한 칸은 '확인 필요'로 남겼습니다.",
    swap: "이 예시에는 시장 규모가 빠져 있습니다. 양식이 목표시장을 물으니 출처가 있는 통계로 직접 채우세요. [시장 규모 쓰는 법](/blog_detail/business-plan-market-size-tam-sam-som)을 참고하세요.",
    check: "제출하기 전에 '확인 필요' 칸을 채우세요. 제조사 안내에서 확인하고 날짜를 적거나, 확인할 수 없으면 그 줄을 지웁니다.",
  },
  {
    type: "filledForm",
    title: "2-2. 창업아이템 사업화 추진 성과",
    content: [
      {
        type: "table",
        caption: "목표시장별 매출 실적 (2025년 1~12월, 단위: 만 원)",
        columns: ["목표시장(고객)", "제품·서비스", "판매량 × 가격", "발생 매출액"],
        rows: [...sales2025.map((row) => [row.market, row.product, row.basis, comma(row.amount)]), ["합계", "", "", comma(salesTotal)]],
        note: "양식에는 진입 시기, 판매량, 가격 칸이 따로 있습니다. 곳 수는 월평균입니다. 합계 줄은 설명하려고 더한 것이며 양식에는 없습니다. 돈을 받지 않은 센서 시험은 넣지 않았습니다.",
      },
    ],
    why: `세 줄을 더하면 2025년 매출 ${korean(salesTotal)}이 됩니다. 구독과 수리를 나눠 적어서 매달 들어오는 돈과 고장이 나야 생기는 돈이 구분됩니다.`,
    swap: "고객 종류별로 줄을 나누고 판매량과 가격을 곱해 보세요. [실적표를 증빙과 맞추는 법](/guides/startup-leap-package#evidence)도 함께 보세요.",
    check: "표의 합계가 증빙의 2025년 매출과 같은지 보세요. 무료 시험과 협약기간에 벌 돈이 섞여 있으면 빼야 합니다.",
  },
  {
    type: "filledForm",
    title: "3-1. 사업화 추진 전략과 추정 매출",
    content: [
      {
        type: "points",
        heading: "이미 매달 만나는 고객부터 바꿈",
        items: [
          `26.08 ~ 26.09: 기존 고객 ${DEVICES.trial}곳에 단말기를 무료로 붙이고 알림이 맞았는지 기록함.`,
          `26.10부터: 기사가 매달 방문할 때 시험 기록을 보여 주고 센서 알림 요금을 권함. 목표는 27.01까지 ${customers.sensor}곳.`,
          `새 고객: 원두 납품업체와 중고 머신 판매점의 소개로 카페 ${customers.newCafe}곳.`,
        ],
      },
      {
        type: "table",
        caption: "추정 매출 (협약기간 내, 단위: 만 원)",
        columns: ["목표시장(고객)", "기간", "판매량 × 가격", "판매 금액"],
        rows: [...forecast.map((row) => [row.market, row.period, row.basis, comma(row.amount)]), ["합계", "", "", comma(forecastTotal)]],
        note: "양식에는 제품·서비스, 판매량, 가격 칸이 따로 있습니다. 합계 줄은 설명하려고 더한 것입니다. 10월에 고객을 모두 모은 것으로 계산했습니다.",
      },
    ],
    why: "2025년 실적표와 같은 고객, 같은 가격으로 계산했습니다. 수리는 2025년 월 50건에서 월 42건으로 줄여 잡았습니다. 고장을 미리 막겠다는 사업이라 수리 매출이 그대로면 앞뒤가 맞지 않습니다.",
    swap: `이 예시에는 약점이 있습니다. 한 달 평균으로 보면 2025년 ${comma(salesTotal / 12)}만 원에서 협약기간 ${comma(forecastTotal / 10)}만 원으로 7%쯤 늘어나는 데 그칩니다. 매출이 크게 늘지 않는다면 협약이 끝난 뒤 무엇이 달라지는지도 숫자로 적으세요.`,
    check: `첫 달부터 목표 고객을 다 채운 계산인지 보세요. 센서 고객이 25곳, 50곳, 75곳, 100곳으로 늘면 4개월 요금은 1,200만 원이 아니라 ${comma((25 + 50 + 75 + 100) * PRICE.sensor)}만 원입니다. 내 계획서에는 달마다 늘어나는 수로 계산하는 편이 안전합니다.`,
  },
  {
    type: "filledForm",
    title: "3-1. 사업 추진 일정(협약기간 내)",
    content: [
      {
        type: "table",
        caption: "사업 추진 일정 (협약기간 내)",
        columns: ["추진 내용", "추진 기간", "세부 내용"],
        rows: [
          ["단말기 설계", "26.04 ~ 26.05", "온도·압력·물 흐름을 재는 회로와 케이스 설계"],
          ["알림 화면과 시제품", "26.05 ~ 26.07", `화면 1개 개발, 케이스 시금형 1벌, 단말기 ${DEVICES.trial}대 제작`],
          ["전자파 적합성 시험·인증", "26.07 ~ 26.08", "시제품으로 시험하고 인증을 받음"],
          ["시범 사용", "26.08 ~ 26.09", `기존 고객 ${DEVICES.trial}곳에서 알림이 맞은 횟수와 틀린 횟수 기록`],
          [
            "나머지 제작과 유료 설치",
            "26.10 ~ 27.01",
            `시험·설치 직원 1명 채용, 단말기 ${deviceTotal - DEVICES.trial}대 제작, 유료 고객 ${customers.sensor}곳 설치`,
          ],
        ],
      },
    ],
    why: "인증을 고객 매장에 붙이기 전에 두었습니다. 인증이 시범 사용보다 뒤에 있으면 인증받지 않은 기기를 고객에게 먼저 설치하는 일정이 됩니다.",
    swap: "내 제품을 팔기 전에 받아야 할 인증이나 허가를 먼저 찾고, 걸리는 기간은 시험기관에 물어 일정에 넣으세요.",
    check:
      "일정이 협약기간 10개월 안에 끝나는지 세어 보세요. 2026년 공고의 협약기간은 2027년 1월까지로 예정돼 있었습니다. 외주 납품과 검수도 그 전에 끝나야 합니다.",
  },
  {
    type: "filledForm",
    title: "3-2-1. 사업비 집행계획 및 사업비 구성",
    content: [
      {
        type: "table",
        caption: "사업비 구성 (단위: 만 원)",
        columns: ["비목: 산출 근거", "정부지원", "현금", "현물"],
        rows: [
          ...budget.map((row) => [`${row.item}: ${row.basis}`, won(row.government), won(row.cash), won(row.inKind)]),
          ["합계", won(government), won(cash), won(inKind)],
          [
            `총사업비 ${won(total)} 대비 비율`,
            `${share(government).toFixed(1)}%`,
            `${share(cash).toFixed(1)}%`,
            `${share(inKind).toFixed(1)}%`,
          ],
        ],
        note: "양식의 사업비 구성 표에는 산출 근거, 합계(백만 원), 비율만 있습니다. 어느 돈으로 내는지 보이도록 세 칸으로 나눴습니다.",
      },
    ],
    why: `단말기 ${deviceTotal}대, 개발 3개월, 설치 직원 4개월이 앞의 일정표와 같습니다. 현물은 돈 대신 대표자가 일한 몫과 사무실 임차료를 금액으로 친 것입니다.`,
    swap: `이 예시는 지원금 ${korean(government)} 가운데 ${korean(outsourcing)}이 외주로 나갑니다. 개발 직원이 있는데 왜 외주가 필요한지 물을 수 있으니 누가 무엇을 만드는지 나눠 적으세요. 외주 한 건이 부가세를 포함해 2,000만 원을 넘으면 견적서를 두 곳 이상에서 받고 사전 심의도 거쳐야 합니다.`,
    check: `서울 본점은 자부담이 총사업비의 ${100 - FORM.limits.governmentMax}% 이상, 현금이 ${FORM.limits.cashMin}% 이상이어야 합니다. [공고에 첨부된 통합관리지침](${FORM.noticeUrl})(별첨 5)을 보면 금형은 시제품용 시금형만 사업비로 만들 수 있고 양산용 금형은 안 됩니다. 재료비도 시제품에 쓰는 재료를 사는 돈이라, 고객에게 빌려줄 물량까지 되는지는 주관기관에 먼저 물어보세요. 인건비는 시제품 제작에 직접 참여하는 직원의 급여라, 유료 설치를 맡을 새 직원과 기존 개발 직원의 인건비가 인정되는지도 주관기관에 먼저 확인하세요. 대표자 인건비는 현물로만 적습니다. 본점이 다른 곳이면 [소재지별 비율](/guides/startup-leap-package#self-funding)을 보세요.`,
  },
  {
    type: "filledForm",
    title: "3-2-2. 향후 자금 조달계획",
    content: [
      {
        type: "points",
        heading: `현금 ${comma(cash)}만 원은 보유 자금, 다음 단말기는 투자로`,
        items: [
          "지금까지 받은 정부지원사업비와 투자: 없음.",
          `자기부담 현금 ${comma(cash)}만 원: 회사 보유 자금.`,
          `2027년 하반기에 투자 3억 원 유치를 추진함. 센서 알림 고객을 ${customers.sensorNextYear}곳으로 늘리고 제빙기용 단말기를 개발하는 데 씀.`,
          `투자자에게 보여 줄 기록: 센서 알림 유료 고객 ${customers.sensor}곳, 달마다 해지한 고객 수, 알림이 맞은 비율.`,
        ],
      },
    ],
    why: "받은 적이 없으면 없다고 적었습니다. 투자는 금액과 시기에 더해 어떤 기록이 쌓인 뒤에 시작할지까지 적었습니다.",
    swap: `쓸 곳을 금액으로 나누세요. 이 예시에는 빠져 있습니다. 고객 ${customers.sensorNextYear - customers.sensor}곳을 늘리는 데 드는 부품값은 14만 원씩 ${comma((customers.sensorNextYear - customers.sensor) * 14)}만 원이라, 3억 원의 나머지를 어디에 쓰는지 물을 수 있습니다.`,
    check:
      "근거 없는 계획이 끼어 있지 않은지 보세요. 인수·합병이나 상장은 양식이 '해당 시' 적으라고 한 내용이라 실제 계획이 없으면 쓰지 않습니다.",
  },
  {
    type: "filledForm",
    title: "4-1. 기업구성 및 보유 역량",
    content: [
      {
        type: "points",
        heading: "4-1-1. 대표자 역량",
        items: [
          "커피머신 수리 기사로 7년 일한 뒤 창업해 5년째 점검 서비스를 운영함.",
          `긴급 수리 ${repairs.total}건의 원인 분류와 카페 10곳 8주 측정을 직접 진행함. 협약기간에는 센서가 알림을 보낼 기준값을 정함.`,
        ],
      },
      {
        type: "table",
        caption: "4-1-2. 전문 인력 현황 및 추가 고용 계획 (재직 4명, 채용 1명)",
        columns: ["고용여부", "직위", "담당 업무"],
        rows: [
          ["재직", "점검 기사 2명", "매달 방문 점검, 긴급 수리, 시범 단말기 부착"],
          ["재직", "예약·정산 담당 1명", "방문 일정, 구독료와 수리비 정산, 요금 변경 안내"],
          ["재직", "소프트웨어 개발자 1명", "외주 개발사와 화면 규격 협의, 납품 뒤 유지와 수정"],
          ["예정", "단말기 시험·설치 직원 1명", `26.10 채용, 단말기 시험과 유료 고객 ${customers.sensor}곳 설치`],
        ],
        note: "양식은 한 사람을 한 줄에 적습니다. 보유역량(경력과 학력) 칸은 이 예시에서 뺐습니다.",
      },
    ],
    why: "대표자의 경력 뒤에 이번 과제에서 맡을 일을 붙였습니다. 채용 1명은 사업비의 시험·설치 직원 1명, 일정표의 26.10 채용과 같습니다.",
    swap: `이 예시에는 약점이 있습니다. 센서 요금은 ${customers.sensor}곳이 내도 월 ${comma(customers.sensor * PRICE.sensor)}만 원이라 새 직원의 월 인건비 325만 원보다 적습니다. 지원금이 끝난 뒤 그 인건비를 무엇으로 낼지 적으세요.`,
    check: "직원 경력에 회사 이름이나 학교 이름이 들어 있지 않은지 보세요. 직업, 맡았던 일, 전공만 적습니다.",
  },
  {
    type: "filledForm",
    title: "4-2. 보유 인프라 등 활용 계획",
    content: [
      {
        type: "table",
        caption: "보유 인프라(장비·시설 등) 활용 계획",
        columns: ["유형", "활용계획"],
        rows: [
          ["점검 차량 2대", "매달 방문 점검, 단말기 설치와 회수"],
          ["압력·온도 측정기 4세트", "센서 값이 맞는지 비교"],
          ["수리용 작업대", "단말기 조립과 동작 시험"],
        ],
        note: "양식에는 위치 칸도 있습니다. 등록된 산업재산권이 없어 그 표는 비워 둡니다.",
      },
    ],
    why: "가진 장비마다 이번 과제에서 어디에 쓰는지 붙였습니다. 산업재산권 표에는 등록된 것만 적을 수 있습니다.",
    swap: "이번 과제에 쓰지 않는 장비는 빼세요. 출원 중인 특허는 표가 아니라 본문에 출원 중이라고 적습니다.",
  },
  { type: "subheading", text: "AI 초안을 받았다면 이 다섯 가지부터 보세요" },
  {
    type: "list",
    ordered: true,
    items: [
      "실적표를 판매량 × 가격으로 다시 계산하고, 합계를 증빙의 매출과 맞춥니다.",
      "추정 매출이 첫 달부터 목표 고객을 다 채운 계산인지 봅니다.",
      "인증, 시범 사용, 판매의 순서가 맞고 협약기간 안에 끝나는지 봅니다.",
      "사업비로 쓸 수 없는 항목이 있는지 봅니다. 양산용 금형과 대표자 현금 인건비가 그렇습니다.",
      "같은 매출 숫자가 여러 항목에서 되풀이되면 한 곳만 남기고, 출처를 댈 수 없는 시장 이야기를 지웁니다.",
    ],
  },
  {
    type: "note",
    title: "이 예시를 그대로 옮기지 마세요.",
    text: `[2026년 공고](${FORM.noticeUrl})는 다른 사람의 사업계획서를 베껴 신청하면 3년 동안 참여를 제한하고 지원금을 모두 환수한다고 적었습니다. 구조와 계산 방법만 가져가고 내용은 내 사업에서 확인한 사실로 쓰세요.`,
  },
  {
    type: "formLinks",
    text: "같은 양식에 내 사업 내용을 넣어 초안을 만들어 볼 수 있습니다. 지난 공고의 양식이니 2027년 양식이 나오면 항목을 비교해 옮기세요. 초안 전체 보기, AI 편집, 한글(HWPX) 파일은 Pro 이상 유료 요금제에서 이용할 수 있습니다.",
    until: formLink.until,
    links: [formLink],
  },
];

export const startupLeapPackageExample: GuideSection = {
  id: "full-example",
  shortcutLabel: "작성 예시 전체",
  heading: "창업도약패키지 사업계획서 예시 (2026년 일반형 공고 양식)",
  blocks,
};
