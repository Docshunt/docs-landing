"use client";

import { useEffect, type ReactNode } from "react";
import { rememberLandingAttribution } from "@/components/landing/data/attribution";

export default function SupportProgramsLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    rememberLandingAttribution();
  }, []);
  return children;
}
