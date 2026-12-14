import type { MetadataRoute } from "next";
import { paths, siteOrigin } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(paths).map((path) => ({ url: `${siteOrigin}${path}` }));
}
