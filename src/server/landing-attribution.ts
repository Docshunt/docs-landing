import { headers } from "next/headers";
import { attributionFromParams, attributionFromReferrer, attributionFromSearch } from "../components/landing/data/attribution";

export async function landingEntryAttribution(searchParams: Record<string, string | string[] | undefined>) {
  const campaign = attributionFromParams(searchParams);
  if (Object.keys(campaign).length) return campaign;

  const requestHeaders = await headers();
  const referrer = requestHeaders.get("referer");
  if (!referrer) return {};
  try {
    const url = new URL(referrer);
    // Same-site navigation may carry the entry campaign on the referring URL.
    if (url.host === requestHeaders.get("host")) return attributionFromSearch(url.search);
    return attributionFromReferrer(referrer);
  } catch {
    return {};
  }
}
