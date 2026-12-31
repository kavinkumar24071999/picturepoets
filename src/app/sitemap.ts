import type { MetadataRoute } from "next";
import { stories, studio } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", studio.url).href },
    ...stories.map((story) => ({ url: new URL(`/stories/${story.slug}`, studio.url).href })),
  ];
}
