import type { MetadataRoute } from "next";
import { kinds, stories, storiesOf, studio } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", studio.url).href },
    { url: new URL("/stories", studio.url).href },
    ...kinds
      .filter((kind) => storiesOf(kind.id).length)
      .map((kind) => ({ url: new URL(`/events/${kind.id}`, studio.url).href })),
    ...stories.map((story) => ({ url: new URL(`/stories/${story.slug}`, studio.url).href })),
  ];
}
