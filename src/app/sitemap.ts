import type { MetadataRoute } from "next";
import { notes } from "@/data/notes";
import { site } from "@/data/site";
import { projects } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: 0.8 })),
    ...notes.map((n) => ({ url: `${site.url}/notes/${n.slug}`, lastModified: n.dateTime, priority: 0.6 })),
  ];
}
