import { earlyStartupPackageGuide } from "./early-startup-package";
import { exportSupportProgramsGuide } from "./export-support-programs";
import { exportVoucherGuide } from "./export-voucher";
import { globalCorporateCollaborationGuide } from "./global-corporate-collaboration";
import { regionalStartupPackageGuide } from "./regional-startup-package";
import { startupIntegratedNoticeGuide } from "./startup-integrated-notice";
import { startupLeapPackageGuide } from "./startup-leap-package";
import type { GuidePage } from "./types";
import { youthStartupAcademyGuide } from "./youth-startup-academy";

export const GUIDE_PAGES: GuidePage[] = [
  startupIntegratedNoticeGuide,
  earlyStartupPackageGuide,
  startupLeapPackageGuide,
  youthStartupAcademyGuide,
  regionalStartupPackageGuide,
  exportSupportProgramsGuide,
  exportVoucherGuide,
  globalCorporateCollaborationGuide,
];

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}

export function findGuidePage(slug: string) {
  return GUIDE_PAGES.find((guide) => guide.slug === slug);
}
