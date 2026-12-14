import { startupIntegratedNoticeGuide } from "./startup-integrated-notice";
import type { GuidePage } from "./types";

export const GUIDE_PAGES: GuidePage[] = [startupIntegratedNoticeGuide];

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}

export function findGuidePage(slug: string) {
  return GUIDE_PAGES.find((guide) => guide.slug === slug);
}
