import { GuidePageTemplate, guideMetadata } from "@/components/site/templates/guides/guide-page-template";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findGuidePage, GUIDE_PAGES } from "@/data/guides";

type GuidePageParams = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageParams): Promise<Metadata> {
  const guide = findGuidePage((await params).slug);
  return guide ? guideMetadata(guide) : {};
}

export default async function GuidePageRoute({ params }: GuidePageParams) {
  const guide = findGuidePage((await params).slug);
  if (!guide) notFound();
  return <GuidePageTemplate guide={guide} />;
}
