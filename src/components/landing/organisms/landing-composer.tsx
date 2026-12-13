"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { APP_URL } from "@/seo/metadata";
import { appendAttribution, currentAttribution, attributionFromSearch, type Attribution } from "../data/attribution";
import { trackLanding } from "../data/analytics";
import { businessExamples } from "../data/business-examples";
import { landingStartUrl, limitBusinessLine } from "../data/start-url";
import styles from "./landing-composer.module.css";

const motionPreference = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(motionPreference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function browserAttribution() {
  return new URLSearchParams(currentAttribution()).toString();
}

function ExampleRows({
  onSelect,
  paused,
  onToggle,
}: {
  onSelect: (index: number) => void;
  paused: boolean;
  onToggle: (() => void) | undefined;
}) {
  return (
    <div className={styles.examples} data-paused={paused || undefined}>
      {[0, 6].map((offset) => (
        <div className={styles.row} key={offset}>
          <div className={styles.track}>
            {[false, true].map((copy) => (
              <div className={styles.group} key={String(copy)} aria-hidden={copy || undefined}>
                {businessExamples.slice(offset, offset + 6).map((example, index) => (
                  <button
                    type="button"
                    key={example.label}
                    tabIndex={copy ? -1 : 0}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        event.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
                      }
                    }}
                    onClick={() => onSelect(offset + index)}
                  >
                    <span aria-hidden="true">{example.icon}</span>
                    {example.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      {onToggle && (
        <button
          className={styles.motion}
          type="button"
          aria-pressed={paused}
          aria-label="예시 애니메이션 일시정지"
          title={paused ? "예시 재생" : "예시 일시정지"}
          onClick={onToggle}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16">
            <path d={paused ? "M4 2v12l10-6z" : "M3 2h4v12H3zm6 0h4v12H9z"} />
          </svg>
        </button>
      )}
    </div>
  );
}

export function LandingComposer({
  mode,
  noticeId,
  attribution,
}: {
  mode?: "hero" | "footer";
  noticeId?: string;
  attribution?: Attribution;
}) {
  const placement = mode ?? "notice";
  const hero = placement === "hero";
  const footer = placement === "footer";
  const input = useRef<HTMLTextAreaElement>(null);
  const [line, setLine] = useState("");
  const composing = useRef(false);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionPreference).matches,
    () => true,
  );
  const campaign = useSyncExternalStore(subscribeToLocation, browserAttribution, () => "");
  const linkAttribution = { ...attributionFromSearch(campaign), ...attribution };
  const properties = { placement, ...(noticeId && { sourceId: noticeId }) } as const;
  const updateLine = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setLine(composing.current ? event.target.value : limitBusinessLine(event.target.value));
  const lineEvents = {
    onChange: updateLine,
    onCompositionStart: () => {
      composing.current = true;
    },
    onCompositionEnd: (event: React.CompositionEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      composing.current = false;
      setLine(limitBusinessLine(event.currentTarget.value));
    },
    onFocus: () => trackLanding("focus", properties),
  };
  const empty = !line;
  const start = (intent: { line: string } | { upload: true }) =>
    appendAttribution(landingStartUrl(APP_URL, noticeId, intent), linkAttribution);

  useEffect(() => {
    const field = input.current;
    if (!hero || !empty || !field || reduceMotion || paused) return;
    let index = 0,
      length = 0,
      deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const text = businessExamples[index]!.label;
      length += deleting ? -1 : 1;
      field!.placeholder = text.slice(0, length);
      const pause = length === text.length;
      if (pause) deleting = true;
      if (!length) {
        deleting = false;
        index = (index + 1) % businessExamples.length;
      }
      timer = setTimeout(tick, pause ? 1600 : deleting ? 28 : 70);
    }
    tick();
    return () => {
      clearTimeout(timer);
      field.placeholder = businessExamples[0].label;
    };
  }, [hero, empty, paused, reduceMotion]);

  const label = noticeId ? "이 공고에 쓸 사업을 한 줄로 적기" : "어떤 사업인지 한 줄로 적기";
  const submitLabel = noticeId ? "이 공고 양식으로 초안 만들기" : "초안 만들기";
  const arrow = (
    <button type="submit" className={styles.arrow} aria-label={submitLabel} title={submitLabel}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
  return (
    <div className={styles[placement]}>
      <form
        className={styles.box}
        action="/start"
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          if (composing.current) return;
          trackLanding("submit", properties);
          window.location.assign(start({ line }));
        }}
      >
        {Object.entries(linkAttribution).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
        {!noticeId && <input type="hidden" name="mode" value="basic" />}
        {noticeId && <input type="hidden" name="notice" value={noticeId} />}
        {footer ? (
          <>
            <input
              type="text"
              name="line"
              aria-label={label}
              value={line}
              placeholder="어떤 사업인지 한 줄로 적어 주세요"
              {...lineEvents}
            />
            {arrow}
          </>
        ) : (
          <>
            <textarea
              id={hero ? "landing-hero-line" : undefined}
              ref={input}
              name="line"
              aria-label={label}
              rows={hero ? 2 : 1}
              value={line}
              placeholder={hero ? businessExamples[0].label : "사업을 한 줄만 적어도 이 공고 사업계획서를 써 드려요"}
              {...lineEvents}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !composing.current && !e.nativeEvent.isComposing && e.nativeEvent.keyCode !== 229) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <div className={styles.controls}>
              <a
                href={start({ upload: true })}
                onClick={() => trackLanding("upload_click", properties)}
                onAuxClick={(event) => {
                  if (event.button === 1) trackLanding("upload_click", properties);
                }}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m21 11-8.6 8.6a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4L15.5 7" />
                </svg>
                예전 사업계획서 올리기
              </a>
              {arrow}
            </div>
          </>
        )}
      </form>
      {hero && (
        <ExampleRows
          paused={reduceMotion || paused}
          onToggle={reduceMotion ? undefined : () => setPaused(!paused)}
          onSelect={(index) => {
            trackLanding("chip_click", { ...properties, example_index: index });
            setLine(businessExamples[index]!.line);
            input.current?.focus();
          }}
        />
      )}
    </div>
  );
}
