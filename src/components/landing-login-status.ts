"use client";

import { useEffect, useState } from "react";

import { APP_URL } from "@/seo/metadata";

let cachedStatus: boolean | null = null;
let inflightProbe: Promise<boolean> | null = null;

function probeLoginStatus(): Promise<boolean> {
  if (cachedStatus !== null) return Promise.resolve(cachedStatus);
  if (inflightProbe) return inflightProbe;

  inflightProbe = new Promise<boolean>((resolve) => {
    if (typeof window === "undefined" || typeof document === "undefined") {
      resolve(false);
      return;
    }

    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "로그인 상태 확인";
    frame.src = `${APP_URL}/landing-login-status.html?v=1`;

    let settled = false;
    const finish = (loggedIn: boolean) => {
      if (settled) return;
      settled = true;
      cachedStatus = loggedIn;
      inflightProbe = null;
      window.clearTimeout(timeout);
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(loggedIn);
    };

    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== APP_URL ||
        event.source !== frame.contentWindow ||
        event.data?.type !== "docshunt:login-status:response" ||
        typeof event.data.loggedIn !== "boolean"
      ) {
        return;
      }
      finish(event.data.loggedIn);
    };

    const timeout = window.setTimeout(() => finish(false), 5000);
    frame.onload = () => frame.contentWindow?.postMessage("docshunt:login-status:request", APP_URL);
    frame.onerror = () => finish(false);
    window.addEventListener("message", onMessage);
    document.body.appendChild(frame);
  });

  return inflightProbe;
}

export function useLandingLoginStatus(): boolean {
  const [loggedIn, setLoggedIn] = useState<boolean>(cachedStatus ?? false);

  useEffect(() => {
    let active = true;
    void probeLoginStatus().then((status) => {
      if (active) setLoggedIn(status);
    });
    return () => {
      active = false;
    };
  }, []);

  return loggedIn;
}
