import type { Viewport } from "next";
import { landingRedesignEnabled } from "@/config/landing-redesign";

export const viewport: Viewport = landingRedesignEnabled ? { viewportFit: "cover" } : {};

export { generateMetadata } from "@/components/site/pages/support-programs/support-program-detail-page";
export { default } from "@/components/site/pages/support-programs/support-program-detail-page";
