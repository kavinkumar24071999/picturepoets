import type { Metadata } from "next";
import Link from "next/link";
import { KindNav } from "@/components/KindNav";
import { StoryGrid } from "@/components/StoryGrid";
import { stories, studio } from "@/data/site";

export const metadata: Metadata = {
  title: "All stories",
  description: `Weddings, engagements, maternity, puberty functions, and baptisms photographed by ${studio.name} in ${studio.towns.join(", ")}, and nearby towns.`,
};

export default function StoriesPage() {
  return (
    <div className="event-page">
      <header className="section-head">
        <h1>All stories</h1>
        <p>Pick an event, or open a name to see that day.</p>
      </header>
      <KindNav />
      <StoryGrid stories={stories} />
      <p className="event-end">
        <Link className="button button-ink" href="/#book">
          Book a date
        </Link>
      </p>
    </div>
  );
}
