import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cleanWord } from "@/data/startup-programs-2027/listing/search";

import { AgencyMark } from "./agency-logo";
import styles from "./support-match.module.css";

export type Suggestions = {
  agencies: ReadonlyArray<{ name: string; count: number }>;
  programs: ReadonlyArray<{ key: string; title: string; note: string; isHot: boolean; open: () => void }>;
};

type NoticeSearchProps = {
  /** 지금 검색한 말 */
  word: string;
  suggest: (word: string) => Suggestions;
  onAgency: (name: string) => void;
  onFocus: () => void;
  onSearch: (word: string) => void;
};

function Highlighted({ text, word }: { text: string; word: string }) {
  const at = word ? text.toLowerCase().indexOf(word.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <b>{text.slice(at, at + word.length)}</b>
      {text.slice(at + word.length)}
    </>
  );
}

type Option = { key: string; group?: string; className?: string | undefined; content: ReactNode; choose: () => void };

/** 글을 치는 동안에는 뒤 화면을 바꾸지 않고 아래 목록만 바꾼다. 화면은 Enter를 누르거나 목록에서 고를 때 바뀐다. */
export function NoticeSearch({ word, suggest, onAgency, onFocus, onSearch }: NoticeSearchProps) {
  const input = useRef<HTMLInputElement>(null);
  /** 한글을 치던 중에 누른 Enter는 글자가 끝난 다음에 처리한다. */
  const pendingEnter = useRef(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const text = draft ?? word;
  const query = cleanWord(text);
  const { agencies, programs } = isOpen && query ? suggest(query) : { agencies: [], programs: [] };

  const close = () => {
    setIsOpen(false);
    setActive(-1);
  };
  const leave = (action: () => void) => {
    close();
    setDraft(null);
    input.current?.blur();
    action();
  };

  const options: Option[] = [
    ...agencies.map(({ name, count }, index) => ({
      key: `agency-${name}`,
      ...(index === 0 && { group: "기관" }),
      content: (
        <>
          <AgencyMark name={name} />
          <span>
            <Highlighted text={name} word={query} />
          </span>
          <em>{count}개</em>
        </>
      ),
      choose: () => onAgency(name),
    })),
    ...programs.map(({ key, title, note, isHot, open }, index) => ({
      key,
      ...(index === 0 && { group: "지원사업" }),
      content: (
        <>
          <span>
            <Highlighted text={title} word={query} />
          </span>
          <em className={isHot ? styles.hot : undefined}>{note}</em>
        </>
      ),
      choose: open,
    })),
    ...(programs.length > 0
      ? [{ key: "all", className: styles.searchAll, content: <span>‘{query}’ 검색 결과 모두 보기</span>, choose: () => onSearch(query) }]
      : []),
  ];
  const isShown = isOpen && Boolean(query);

  const enter = (value: string) => {
    const option = isShown ? options[active] : undefined;
    leave(option ? option.choose : () => onSearch(cleanWord(value)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) {
      pendingEnter.current = event.key === "Enter" || event.code === "Enter";
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      enter(event.currentTarget.value);
    } else if (event.key === "Escape" && isShown) {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isShown) setIsOpen(true);
      else if (options.length > 0) {
        setActive(event.key === "ArrowDown" ? (active + 1) % options.length : (active <= 0 ? options.length : active) - 1);
      }
    }
  };

  return (
    <div className={styles.searchBox}>
      <label className={styles.search}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8" />
        </svg>
        <input
          ref={input}
          type="search"
          role="combobox"
          aria-label="공고 이름이나 기관 검색"
          aria-autocomplete="list"
          aria-controls="notice-search-list"
          aria-expanded={isShown}
          aria-activedescendant={isShown && options[active] ? `notice-search-${active}` : undefined}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="공고 이름이나 기관 검색"
          value={text}
          onFocus={() => {
            onFocus();
            setIsOpen(true);
          }}
          onClick={() => setIsOpen(true)}
          onBlur={() => close()}
          onChange={(event) => {
            const { value } = event.target;
            setDraft(value);
            setIsOpen(true);
            setActive(-1);
            // 다 지우면 검색을 푼 것이므로 그때만 화면을 되돌린다.
            if (!value && word) onSearch("");
          }}
          onCompositionEnd={(event) => {
            if (!pendingEnter.current) return;
            pendingEnter.current = false;
            enter(event.currentTarget.value);
          }}
          onKeyDown={onKeyDown}
        />
      </label>
      <div
        className={styles.searchList}
        id="notice-search-list"
        role="listbox"
        aria-label="검색 제안"
        hidden={!isShown}
        // 누르는 동안 입력칸이 초점을 잃어 목록이 먼저 닫히지 않게 한다.
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.map(({ key, group, className, content, choose }, index) => (
          <div key={key} role="presentation">
            {group && <p>{group}</p>}
            <div
              className={`${styles.searchOption} ${className ?? ""}`}
              id={`notice-search-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseMove={() => setActive(index)}
              onClick={() => leave(choose)}
            >
              {content}
            </div>
          </div>
        ))}
        {options.length === 0 && <div className={styles.searchNone}>맞는 기관이나 지원사업이 없어요</div>}
      </div>
    </div>
  );
}
