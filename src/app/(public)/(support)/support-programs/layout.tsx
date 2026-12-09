"use client";

import { useEffect, type ReactNode } from "react";
import { landingRedesignEnabled } from "@/config/landing-redesign";
import { rememberLandingAttribution } from "@/components/landing/data/attribution";

export default function SupportProgramsLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (landingRedesignEnabled) rememberLandingAttribution();
  }, []);
  return children;
}
