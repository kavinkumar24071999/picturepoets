import Link from "next/link";
import { kinds, stories, storiesOf } from "@/data/site";

export function KindNav({ current }: { current?: string }) {
  return (
    <nav className="kind-nav" aria-label="Stories by event">
      <Link href="/stories" aria-current={current ? undefined : "page"}>
        All ({stories.length})
      </Link>
      {kinds
        .filter((kind) => storiesOf(kind.id).length)
        .map((kind) => (
          <Link
            key={kind.id}
            href={`/events/${kind.id}`}
            aria-current={current === kind.id ? "page" : undefined}
          >
            {kind.label} ({storiesOf(kind.id).length})
          </Link>
        ))}
    </nav>
  );
}
