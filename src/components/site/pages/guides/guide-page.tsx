import { GuidePageTemplate } from "@/components/site/templates/guides/guide-page-template";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { findGuidePage, GUIDE_PAGES, guidePath } from "@/data/guides";
import { buildPageMetadata } from "@/seo/metadata";

type GuidePageParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GUIDE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageParams): Promise<Metadata> {
  const guide = findGuidePage((await params).slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.title,
    description: guide.description,
    path: guidePath(guide.slug),
    type: "article",
    keywords: guide.keywords,
  });
}

export default async function GuidePage({ params }: GuidePageParams) {
  const guide = findGuidePage((await params).slug);
  if (!guide) notFound();
  return <GuidePageTemplate guide={guide} />;
}
