import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/tools", "/atlas", "/method", "/founder"];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "" ? "monthly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
