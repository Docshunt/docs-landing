import type { ReactNode } from "react";

import { LandingBox } from "../design-system/atoms";

type LandingShellProps = {
  children: ReactNode;
  draftLanding: boolean;
  redesign?: boolean;
};

export function LandingShell({ children, draftLanding, redesign }: LandingShellProps) {
  return (
    <LandingBox className={`page landing-page ${draftLanding ? "draft-landing-page" : ""}${redesign ? " landing-redesign" : ""}`} id="top">
      {children}
    </LandingBox>
  );
}
