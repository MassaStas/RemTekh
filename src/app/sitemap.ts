import type { MetadataRoute } from "next";
import { getServices } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://remtekh.ru";
  const services = await getServices();
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/prices`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/reviews`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/contacts`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/track`, changeFrequency: "monthly", priority: 0.5 },
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
