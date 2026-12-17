"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

import { APP_URL } from "@/seo/metadata";
import { trackLanding } from "../../data/analytics";
import { appendAttribution, attributionFromSearch, currentAttribution } from "../../data/attribution";
import { businessExamples } from "../../data/business-examples";
import { landingStartUrl, limitBusinessLine } from "../../data/start-url";
import styles from "./landing-composer.module.css";

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

const browserAttribution = () => new URLSearchParams(currentAttribution()).toString();
const serverAttribution = () => "";

export function LandingComposer({ placement }: { placement: "hero" | "final" }) {
  const input = useRef<HTMLTextAreaElement>(null);
  const composing = useRef(false);
  const inputId = useId();
  const [line, setLine] = useState("");
  const attribution = attributionFromSearch(useSyncExternalStore(subscribeToLocation, browserAttribution, serverAttribution));
  const startUrl = (text: string) => appendAttribution(landingStartUrl(APP_URL, text), attribution);
  const empty = !line;

  // The hint types out example businesses while the field is empty.
  useEffect(() => {
    const field = input.current;
    if (!empty || !field || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let length = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const text = businessExamples[index]!.label;
      length += deleting ? -1 : 1;
      field.placeholder = text.slice(0, length);
      const full = length === text.length;
      if (full) deleting = true;
      if (!length) {
        deleting = false;
        index = (index + 1) % businessExamples.length;
      }
      timer = setTimeout(tick, full ? 1600 : deleting ? 28 : 70);
    };
    tick();
    return () => clearTimeout(timer);
  }, [empty]);

  return (
    <div className={styles.composer}>
      <form
        className={styles.box}
        action={new URL("/start", APP_URL).toString()}
        method="get"
        onSubmit={(event) => {
          event.preventDefault();
          if (composing.current) return;
          trackLanding("submit", { placement });
          window.location.assign(startUrl(line));
        }}
      >
        <input type="hidden" name="mode" value="basic" />
        {/* No name: without scripts the form would send the line in the address. */}
        <textarea
          ref={input}
          id={placement === "hero" ? "landing-hero-line" : inputId}
          rows={2}
          aria-label="어떤 사업인지 한 줄로 적기"
          enterKeyHint="go"
          placeholder={businessExamples[0].label}
          value={line}
          data-long={line.length > 40 || undefined}
          onFocus={() => trackLanding("focus", { placement })}
          onChange={(event) => setLine(composing.current ? event.target.value : limitBusinessLine(event.target.value))}
          onCompositionStart={() => {
            composing.current = true;
          }}
          onCompositionEnd={(event) => {
            composing.current = false;
            setLine(limitBusinessLine(event.currentTarget.value));
          }}
          onKeyDown={(event) => {
            // keyCode 229: Safari ends the Korean composition before this keydown.
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }}
        />
        <div className={styles.controls}>
          <a
            className={styles.upload}
            href={startUrl("")}
            onClick={(event) => {
              trackLanding("upload_click", { placement });
              // A new tab or window opens the href, without the line.
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              window.location.assign(startUrl(line));
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m21 11-8.6 8.6a5 5 0 0 1-7-7L14 4a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4L15.5 7" />
            </svg>
            예전 사업계획서 올리기
          </a>
          <button type="submit" className={styles.submit} aria-label="초안 만들기" title="초안 만들기">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </form>

      <div className={styles.examples} role="group" aria-label="사업 예시">
        {[0, 6].map((offset) => (
          <div className={styles.row} key={offset}>
            <div className={styles.track}>
              {[false, true].map((copy) => (
                <div className={styles.group} key={String(copy)} aria-hidden={copy || undefined}>
                  {businessExamples.slice(offset, offset + 6).map((example, index) => (
                    <button
                      type="button"
                      key={example.label}
                      tabIndex={copy ? -1 : undefined}
                      onClick={() => {
                        trackLanding("chip_click", { placement, example_index: offset + index });
                        setLine(example.line);
                        input.current?.focus();
                      }}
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
      </div>
    </div>
  );
}
