import Image from "next/image";
import Link from "next/link";
import { storyMeta, type Story } from "@/data/site";

export function StoryGrid({ stories }: { stories: Story[] }) {
  return (
    <ul className="story-index">
      {stories.map((story) => (
        <li key={story.slug}>
          <Link className="story-card" href={`/stories/${story.slug}`}>
            <span className="story-card-photo">
              <Image
                src={story.cover.src}
                alt=""
                fill
                sizes="(max-width: 800px) 100vw, 33vw"
                style={{ objectFit: "cover", objectPosition: "center 20%" }}
              />
            </span>
            <h3>{story.title}</h3>
            <p>{storyMeta(story)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
