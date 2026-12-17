import { site } from "@/data/site";

export function instagramLink(): string | undefined {
  return site.instagram
    ? `https://instagram.com/${site.instagram}`
    : undefined;
}