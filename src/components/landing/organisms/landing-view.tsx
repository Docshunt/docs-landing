"use client";

import { useEffect, useRef } from "react";
import { trackLanding } from "../data/analytics";

export function LandingView({ sourceId }: { sourceId?: string }) {
  const previous = useRef<string | null>(null);
  useEffect(() => {
    const key = sourceId === undefined ? "main" : `notice:${sourceId}`;
    const viewed = () => trackLanding("viewed", sourceId === undefined ? { placement: "main" } : { placement: "notice", sourceId });
    if (previous.current !== key) {
      previous.current = key;
      viewed();
    }
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) viewed();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [sourceId]);
  return null;
}
