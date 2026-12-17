import { PageDocument } from "@/components/site/layout/page-document";
import { JsonLd } from "@/components/json-ld";
import { HomeLanding } from "@/components/landing/organisms/home/home-landing";
import { LandingLoginRedirect } from "@/components/landing-login-redirect";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, softwareApplicationJsonLd, webPageJsonLd } from "@/seo/metadata";

export function HomeTemplate() {
  return (
    <PageDocument>
      <LandingLoginRedirect />
      <JsonLd data={webPageJsonLd({ name: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/" })} />
      <JsonLd data={softwareApplicationJsonLd()} />
      <HomeLanding />
    </PageDocument>
  );
}
