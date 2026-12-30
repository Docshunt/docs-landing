import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

import styles from "./weekly-notices-section.module.css";

const PHONE = "(max-width: 760px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** 조건 줄과 창 바깥을 눌렀는지 본다. 휴대폰의 창은 조건 줄 밖에 있어 따로 확인한다. */
export function isOutsideFilters(target: EventTarget | null, bar: HTMLElement | null) {
  return !(target instanceof Element && (bar?.contains(target) || target.closest("[data-filter-sheet]")));
}

type FilterPopProps = { children: ReactNode; label: string; okLabel: string; title: string; onClose: () => void };

/** 조건 창. iOS는 가로로 넘기는 줄 안의 고정 창을 줄 높이로 잘라, 휴대폰에서는 줄 밖(body)에 그린다. */
export function FilterPop({ children, label, okLabel, title, onClose }: FilterPopProps) {
  const pop = useRef<HTMLDivElement>(null);
  const phone = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );

  // 줄 밖에 그리면 Tab 순서가 끊기므로 창으로 초점을 옮기고, 닫히면 누른 단추로 돌려준다.
  useEffect(() => {
    if (!phone) return;
    const opener = document.activeElement;
    pop.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement && document.activeElement === document.body) opener.focus({ preventScroll: true });
    };
  }, [phone]);

  const content = (
    <div ref={pop} className={styles.pop} role="dialog" aria-label={label} tabIndex={-1}>
      <div className={styles.popTitle}>{title}</div>
      {children}
      <button type="button" className={styles.okBtn} onClick={onClose}>
        {okLabel}
      </button>
    </div>
  );
  if (!phone) return content;
  return createPortal(
    <div className={styles.sheet} data-filter-sheet>
      <div className={styles.backdrop} aria-hidden="true" onClick={onClose} />
      {content}
    </div>,
    document.body,
  );
}
