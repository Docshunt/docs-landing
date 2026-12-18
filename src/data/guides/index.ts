import { earlyStartupPackageGuide } from "./early-startup-package";
import { exportSupportProgramsGuide } from "./export-support-programs";
import { exportVoucherGuide } from "./export-voucher";
import { globalCorporateCollaborationGuide } from "./global-corporate-collaboration";
import { globalStrongSmesGuide } from "./global-strong-smes";
import { manufacturingRobotAutomation2027Guide } from "./manufacturing-robot-automation-2027";
import { regionalStartupPackageGuide } from "./regional-startup-package";
import { restartSuccessPackageGuide } from "./restart-success-package";
import { smartFactory2027Guide } from "./smart-factory-2027";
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
  regionalStartupPackageGuide,
  exportSupportProgramsGuide,
  exportVoucherGuide,
  globalStrongSmesGuide,
  globalCorporateCollaborationGuide,
  smartFactory2027Guide,
  manufacturingRobotAutomation2027Guide,
];

export function guidePath(slug: string) {
  return `/guides/${slug}`;
}

export function findGuidePage(slug: string) {
  return GUIDE_PAGES.find((guide) => guide.slug === slug);
}
