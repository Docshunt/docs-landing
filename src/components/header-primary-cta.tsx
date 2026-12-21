"use client";

import { useLandingLoginStatus } from "@/components/landing-login-status";
import { APP_URL } from "@/seo/metadata";

export function HeaderPrimaryCta() {
  const loggedIn = useLandingLoginStatus();
  return (
    <a className="header-button primary" href={APP_URL}>
      {loggedIn ? "앱으로 가기" : "무료로 시작하기"}
    </a>
  );
}
