"use client";

import { useEffect, useRef, useState } from "react";
import { APP_URL } from "@/seo/metadata";
import { appendAttribution, currentAttribution } from "../data/attribution";
import { businessExamples } from "../data/business-examples";
import { landingStartUrl, MAX_BUSINESS_LINE } from "../data/start-url";
import styles from "./landing-composer.module.css";

type Placement = "hero" | "footer" | "notice";

function track(action: "focus" | "submit" | "chip_click" | "upload_click", placement: Placement, exampleIndex?: number) {
  const analytics = window as Window & {
    posthog?: { capture: (event: string, properties: object) => void };
    dataLayer?: object[];
  };
  const event = `landing_redesign_${action}`;
  const properties = { placement, ...(exampleIndex !== undefined && { example_index: exampleIndex }) };
  if (analytics.posthog?.capture) analytics.posthog.capture(event, properties);
  else (analytics.dataLayer ??= []).push({ event, ...properties });
}

function ExampleRows({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <div className={styles.examples}>
      {[0, 6].map((offset) => (
        <div className={styles.row} key={offset}>
          <div className={styles.track}>
            {[false, true].map((copy) => (
              <div className={styles.group} key={String(copy)} aria-hidden={copy || undefined}>
                {businessExamples.slice(offset, offset + 6).map((example, index) => (
                  <button type="button" key={example.label} tabIndex={copy ? -1 : 0} onClick={() => onSelect(offset + index)}>
                    <span aria-hidden="true">{example.icon}</span>
                    {example.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function LandingComposer({ mode, noticeId }: { mode?: "hero" | "footer"; noticeId?: string }) {
  const placement = mode ?? "notice";
  const hero = placement === "hero";
  const footer = placement === "footer";
  const input = useRef<HTMLTextAreaElement>(null);
  const [line, setLine] = useState("");
  const empty = !line;
  const start = (intent: { line: string } | { upload: true }) =>
    appendAttribution(landingStartUrl(APP_URL, noticeId, intent), currentAttribution());

  useEffect(() => {
    const field = input.current;
    if (!hero || !empty || !field || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    return () => clearTimeout(timer);
  }, [hero, empty]);

  const label = noticeId ? "이 공고에 쓸 사업을 한 줄로 적기" : "어떤 사업인지 한 줄로 적기";
  const arrow = (
    <button type="submit" className={styles.arrow} aria-label={noticeId ? "이 공고 양식으로 초안 만들기" : "초안 만들기"}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
  return (
    <div className={styles[placement]}>
      <form
        className={styles.box}
        action={new URL("/start", APP_URL).href}
        method="get"
        onSubmit={(e) => {
          e.preventDefault();
          track("submit", placement);
          window.location.assign(start({ line }));
        }}
      >
        {noticeId && <input type="hidden" name="notice" value={noticeId} />}
        {footer ? (
          <>
            <input
              type="text"
              name="line"
              aria-label={label}
              maxLength={MAX_BUSINESS_LINE}
              value={line}
              placeholder="어떤 사업인지 한 줄로 적어 주세요"
              onFocus={() => track("focus", placement)}
              onChange={(e) => setLine(e.target.value)}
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
              maxLength={MAX_BUSINESS_LINE}
              value={line}
              placeholder={hero ? businessExamples[0].label : "사업을 한 줄만 적어도 이 공고 사업계획서를 써 드려요"}
              onFocus={() => track("focus", placement)}
              onChange={(e) => setLine(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.nativeEvent.keyCode !== 229) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
            />
            <div className={styles.controls}>
              <a
                href={landingStartUrl(APP_URL, noticeId, { upload: true })}
                onClick={(e) => {
                  track("upload_click", placement);
                  e.currentTarget.href = start({ upload: true });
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
          onSelect={(index) => {
            track("chip_click", placement, index);
            setLine(businessExamples[index]!.line);
            input.current?.focus();
          }}
        />
      )}
    </div>
  );
}
