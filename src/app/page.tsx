import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { Logo } from "@/components/Logo";
import { StoryGrid } from "@/components/StoryGrid";
import {
  heroPhoto,
  kinds,
  peek,
  recentStories,
  steps,
  stories,
  storiesOf,
  storyLabel,
  studio,
  whatsappGreeting,
  whatsappLink,
} from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero-full" id="top">
        <div className="hero-media">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 34%" }}
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-caption">
          <h1 aria-label={studio.name}>
            <Logo size="hero" />
          </h1>
          <p className="hero-lead">{studio.tagline}</p>
          <p className="hero-place">Wedding photographers in {studio.towns.join(" and ")}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#peek">
              Take a peek
            </a>
            <a className="button button-ghost" href="#book">
              Book a date
            </a>
          </div>
        </div>
      </section>

      <section className="manifesto" aria-label="Studio note">
        <p>
          We photograph the wedding as it is lived: the look across a room, the gold in a palm, the laugh
          that breaks the pose. Then we edit it until it reads straight through.
        </p>
      </section>

      <section className="peek" id="peek" aria-labelledby="peek-title">
        <div className="section-head">
          <p className="eyebrow">Our work</p>
          <h2 id="peek-title">Take a peek</h2>
          <p>Ten favourites. Open one to see the rest of that day.</p>
        </div>
        <ul className="peek-grid">
          {peek.map(({ photo, story }) => (
            <li key={photo.src} className={photo.width > photo.height ? "is-wide" : undefined}>
              <Link href={`/stories/${story.slug}`} aria-label={`${story.title}. ${photo.alt}`}>
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes={
                    photo.width > photo.height
                      ? "(max-width: 860px) 100vw, 50vw"
                      : "(max-width: 860px) 50vw, 25vw"
                  }
                  style={{ objectFit: "cover", objectPosition: "center 25%" }}
                />
                <span>{storyLabel(story)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="section-head">
          <p className="eyebrow">Stories</p>
          <h2 id="work-title">Recent stories</h2>
          <p>Open a name to see that day from the first frame to the last.</p>
        </div>
        <StoryGrid stories={recentStories} />
        <p className="event-end">
          <Link className="button button-ink" href="/stories">
            All stories ({stories.length})
          </Link>
        </p>
      </section>

      <section className="band sessions" aria-labelledby="sessions-title">
        <div className="section-head">
          <p className="eyebrow">Sessions</p>
          <h2 id="sessions-title">What we photograph</h2>
        </div>
        <div className="offerings">
          {kinds.map((item) => (
            <article key={item.id}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
              {storiesOf(item.id).length ? (
                <p>
                  <Link href={`/events/${item.id}`}>See {item.label.toLowerCase()}</Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="band" id="approach" aria-labelledby="approach-title">
        <div className="section-head">
          <p className="eyebrow">Approach</p>
          <h2 id="approach-title">How a wedding day goes</h2>
        </div>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.n}>
              <span className="step-n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="book" id="book" aria-labelledby="book-title">
        <div className="book-intro">
          <p className="eyebrow">Book</p>
          <h2 id="book-title">Begin with a date</h2>
          <p>Tell us the day, the place, and who will be in the pictures. We reply personally.</p>
          <div className="contact-actions">
            <a className="button button-ink" href={whatsappLink(whatsappGreeting)}>
              WhatsApp us
            </a>
            <a className="button button-line" href={`tel:${studio.phone}`}>
              Call {studio.phoneLabel}
            </a>
          </div>
        </div>
        <InquiryForm />
      </section>
    </>
  );
}
