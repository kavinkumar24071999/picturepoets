import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { KindNav } from "@/components/KindNav";
import { StoryGrid } from "@/components/StoryGrid";
import { getKind, kinds, storiesOf, studio } from "@/data/site";

type Props = { params: Promise<{ kind: string }> };

export function generateStaticParams() {
  return kinds.filter((kind) => storiesOf(kind.id).length).map((kind) => ({ kind: kind.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const kind = getKind((await params).kind);
  const stories = kind ? storiesOf(kind.id) : [];
  if (!kind || !stories.length) return {};
  return {
    title: `${kind.search} in ${studio.towns.join(" and ")}`,
    description: `${kind.text} Picture Poets photographs in ${studio.towns.join(", ")}, and nearby towns in ${studio.region}.`,
    openGraph: { images: [{ url: stories[0].cover.src, alt: stories[0].cover.alt }] },
  };
}

export default async function EventPage({ params }: Props) {
  const kind = getKind((await params).kind);
  const stories = kind ? storiesOf(kind.id) : [];
  if (!kind || !stories.length) notFound();

  return (
    <div className="event-page">
      <header className="section-head">
        <p className="eyebrow">
          {studio.towns.join(" · ")} · {studio.region}
        </p>
        <h1>{kind.label}</h1>
        <p>{kind.text}</p>
      </header>
      <KindNav current={kind.id} />
      <StoryGrid stories={stories} />
      <p className="event-end">
        <Link className="button button-ink" href="/#book">
          Book a date
        </Link>
      </p>
    </div>
  );
}
