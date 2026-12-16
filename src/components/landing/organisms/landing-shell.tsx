import type { ReactNode } from "react";

import { LandingBox } from "../design-system/atoms";

type LandingShellProps = {
  children: ReactNode;
  className?: string | undefined;
  draftLanding: boolean;
};

export function LandingShell({ children, className, draftLanding }: LandingShellProps) {
  return (
    <LandingBox className={["page landing-page", draftLanding && "draft-landing-page", className].filter(Boolean).join(" ")} id="top">
      {children}
    </LandingBox>
  );
}
