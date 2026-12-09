import { landingEntryAttribution } from "@/server/landing-attribution";
import { HomeTemplate } from "@/components/site/templates/home-template";
import { landingRedesignEnabled } from "@/config/landing-redesign";

export default async function HomePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (!landingRedesignEnabled) return <HomeTemplate selectedUpdates redirectLoggedIn />;
  return <HomeTemplate selectedUpdates redesign redirectLoggedIn attribution={await landingEntryAttribution(await searchParams)} />;
}
