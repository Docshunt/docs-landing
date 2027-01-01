const LEADS = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const VOWELS = "ㅏ ㅐ ㅑ ㅒ ㅓ ㅔ ㅕ ㅖ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅔ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ".split(" ");
const TAILS = " ㄱ ㄲ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅆ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ".split(" ");

function letters(text: string) {
  return [...text]
    .map((char) => {
      const code = char.charCodeAt(0) - 44_032;
      if (code < 0 || code > 11_171) return char;
      return `${LEADS[Math.floor(code / 588)]}${VOWELS[Math.floor((code % 588) / 28)]}${TAILS[code % 28]}`;
    })
    .join("");
}

const compact = (text: string) => text.toLowerCase().replace(/\s/g, "");

/** 치는 중인 글자까지 맞춰 본다. '예빛'은 '예비창업'을 치던 중이다. */
function startsTyping(text: string, word: string) {
  const head = word.slice(0, -1);
  const tail = letters(word.slice(-1));
  for (let at = text.indexOf(head); at >= 0 && at < text.length; at = text.indexOf(head, at + 1)) {
    if (letters(text.slice(at + head.length, at + head.length + 3)).startsWith(tail)) return true;
  }
  return false;
}

/** 정확히 들어 있는 글이 `pool`에 하나라도 있으면 그것만 찾고, 없으면 치는 중인 글자로 본다. */
export function textFinder(word: string, pool: () => readonly string[]): (text: string) => boolean {
  const target = compact(word);
  if (!target) return () => true;
  const exact = (text: string) => compact(text).includes(target);
  return pool().some(exact) ? exact : (text) => startsTyping(compact(text), target);
}

/** 낱자만 남은 끝("창업ㅈ")은 아직 다 치지 않은 글자라 뺀다. */
export const cleanWord = (text: string) =>
  text
    .trim()
    .replace(/[ㄱ-ㅎㅏ-ㅣ]+$/, "")
    .trim();

const NICKNAMES: Readonly<Record<string, string>> = {
  중기부: "중소벤처기업부",
  산업부: "산업통상부",
  산자부: "산업통상부",
  과기부: "과학기술정보통신부",
  과기정통부: "과학기술정보통신부",
  복지부: "보건복지부",
  환경부: "기후에너지환경부",
  기후부: "기후에너지환경부",
  문체부: "문화체육관광부",
  농식품부: "농림축산식품부",
  노동부: "고용노동부",
  해수부: "해양수산부",
  국토부: "국토교통부",
  중진공: "중소벤처기업진흥공단",
  기정원: "중소기업기술정보진흥원",
  산단공: "한국산업단지공단",
  lh: "한국토지주택공사",
};

/** 기관 이름이나 줄임말로 찾는다. 앞에서부터 맞는 곳, 공고가 많은 곳 순서 */
export function findAgencies(word: string, counts: ReadonlyMap<string, number>, limit: number) {
  const target = compact(word);
  if (!target) return [];
  const full = Object.entries(NICKNAMES).flatMap(([nick, name]) => (target.length > 1 && nick.startsWith(target) ? [name] : []));
  const like = textFinder(word, () => [...counts.keys()]);
  const rank = (name: string) => (full.includes(name) || compact(name).startsWith(target) ? 0 : 1);
  return [...counts]
    .filter(([name]) => full.includes(name) || like(name))
    .sort((a, b) => rank(a[0]) - rank(b[0]) || b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}
