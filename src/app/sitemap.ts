import type { MetadataRoute } from "next";

import { getLegalPages, getSite } from "@/lib/data";
import { STATIC_ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, legalPages] = await Promise.all([getSite(), getLegalPages()]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({
      url: absoluteUrl(site, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(site, `/legal/${page.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
