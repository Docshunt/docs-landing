"use client";

import { useLandingLoginStatus } from "@/components/landing-login-status";
import { APP_START_URL, APP_URL } from "@/seo/metadata";

export function HeaderPrimaryCta() {
  const loggedIn = useLandingLoginStatus();
  return (
    <a className="header-button primary" href={loggedIn ? APP_URL : APP_START_URL}>
      {loggedIn ? "앱으로 가기" : "무료로 시작하기"}
    </a>
  );
}
