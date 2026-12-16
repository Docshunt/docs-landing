import { earlyStartupPackageGuide } from "./early-startup-package";
import { exportSupportProgramsGuide } from "./export-support-programs";
import { exportVoucherGuide } from "./export-voucher";
import { globalStrongSmesGuide } from "./global-strong-smes";
import { restartSuccessPackageGuide } from "./restart-success-package";
import { startupCentralUniversityGuide } from "./startup-central-university";
import { startupIntegratedNoticeGuide } from "./startup-integrated-notice";
import { startupLeapPackageGuide } from "./startup-leap-package";
import type { GuidePage } from "./types";
import { youthStartupAcademyGuide } from "./youth-startup-academy";

export const GUIDE_PAGES: GuidePage[] = [
  startupIntegratedNoticeGuide,
  earlyStartupPackageGuide,
  startupLeapPackageGuide,
  youthStartupAcademyGuide,
  startupCentralUniversityGuide,
  restartSuccessPackageGuide,
  exportSupportProgramsGuide,
  exportVoucherGuide,
  globalStrongSmesGuide,
];

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}

export function findGuidePage(slug: string) {
  return GUIDE_PAGES.find((guide) => guide.slug === slug);
}
