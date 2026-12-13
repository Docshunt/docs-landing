import type { Attribution } from "@/components/landing/data/attribution";
import { PageDocument } from "@/components/site/layout/page-document";
import { JsonLd } from "@/components/json-ld";
import { LandingView } from "@/components/landing/organisms/landing-view";
import { LandingPageClient } from "@/components/landing/pages";
import { LandingLoginRedirect } from "@/components/landing-login-redirect";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, softwareApplicationJsonLd, webPageJsonLd } from "@/seo/metadata";

type HomeTemplateProps = {
  redesign?: boolean;
  attribution?: Attribution;
  selectedUpdates?: boolean;
  redirectLoggedIn?: boolean;
};

export function HomeTemplate({ attribution = {}, redesign = false, selectedUpdates = false, redirectLoggedIn = false }: HomeTemplateProps) {
  return (
    <PageDocument>
      <LandingView />
      {redirectLoggedIn ? <LandingLoginRedirect /> : null}
      <JsonLd data={webPageJsonLd({ name: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" })} />
      <JsonLd data={softwareApplicationJsonLd()} />
      <LandingPageClient attribution={attribution} initialDraft redesign={redesign} selectedUpdates={selectedUpdates} />
    </PageDocument>
  );
}
