import { galleryStories } from "./galleryStories";

export const studio = {
  name: "Picture Poets",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://picturepoets.vercel.app",
  phone: "+919489556554",
  phoneLabel: "+91 94895 56554",
  instagram: "https://www.instagram.com/picture._.poets",
  towns: ["Rasipuram", "Salem"],
  region: "Tamil Nadu",
  tagline: "Wedding photographs, kept like a poem.",
  description:
    "Picture Poets photographs weddings, engagements, maternity, puberty functions, and baptisms in Rasipuram, Salem, and nearby towns in Tamil Nadu. The edit is short enough to read from the first frame to the last.",
};

export function whatsappLink(text: string) {
  return `https://wa.me/${studio.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const whatsappGreeting = "Hello Picture Poets, I would like to book a photography session.";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Kind = {
  id: string;
  label: string;
  singular: string;
  search: string;
  text: string;
};

export type Story = {
  slug: string;
  kind: string;
  label?: string;
  title: string;
  place: string;
  when: string;
  line: string;
  cover: Photo;
  photos: Photo[];
};

export function storyLabel(story: Story) {
  return story.label ?? getKind(story.kind)?.singular;
}

export function storyMeta(story: Story) {
  return [storyLabel(story), story.place, story.when].filter(Boolean).join(" · ");
}

export function getStory(slug: string) {
  return stories.find((story) => story.slug === slug);
}

export function getKind(id: string) {
  return kinds.find((kind) => kind.id === id);
}

export function storiesOf(kindId: string) {
  return stories.filter((story) => story.kind === kindId);
}

const weddingStories: Story[] = [
  {
    slug: "praveen-rivetha",
    kind: "wedding",
    title: "Praveen & Rivetha",
    place: "Emmanuel Church",
    when: "September 2026",
    line: "A look under the pavilion, then out through the church door.",
    cover: {
      src: "/photos/pr-gaze.jpg",
      alt: "A bride in a white saree looks up at the groom under a pavilion.",
      width: 1567,
      height: 1800,
    },
    photos: [
      {
        src: "/photos/pr-gaze.jpg",
        alt: "A bride in a white saree looks up at the groom under a pavilion.",
        width: 1567,
        height: 1800,
      },
      {
        src: "/photos/pr-veil.jpg",
        alt: "A groom lifts a bride's veil as she smiles.",
        width: 1200,
        height: 1800,
      },
      {
        src: "/photos/pr-door.jpg",
        alt: "A couple walks out of a doorway, the bride holding yellow flowers.",
        width: 1200,
        height: 1800,
      },
      {
        src: "/photos/pr-walk.jpg",
        alt: "A couple in wedding clothes walks in front of Emmanuel Church.",
        width: 1084,
        height: 1800,
      },
      {
        src: "/photos/pr-gold.jpg",
        alt: "A gold heart pendant rests in an open palm above henna-stained hands.",
        width: 1480,
        height: 1800,
      },
    ],
  },
  {
    slug: "sree-srija",
    kind: "wedding",
    title: "Sree & Srija",
    place: "Temple",
    when: "September 2026",
    line: "They stood in front of the temple and let the stone stay in the frame.",
    cover: {
      src: "/photos/ss-hold.jpg",
      alt: "A couple in wedding clothes holds each other in front of a temple.",
      width: 1200,
      height: 1800,
    },
    photos: [
      {
        src: "/photos/ss-bride.jpg",
        alt: "A bride in a turquoise saree stands before a carved temple tower.",
        width: 1200,
        height: 1800,
      },
      {
        src: "/photos/ss-hands.jpg",
        alt: "Two henna-stained hands clasped, a temple tower soft behind them.",
        width: 1451,
        height: 1800,
      },
      {
        src: "/photos/ss-hold.jpg",
        alt: "A couple in wedding clothes holds each other in front of a temple.",
        width: 1200,
        height: 1800,
      },
      {
        src: "/photos/ss-back.jpg",
        alt: "A couple seen from behind, holding hands, with a temple ahead of them.",
        width: 1200,
        height: 1800,
      },
    ],
  },
  {
    slug: "sid-gayu",
    kind: "wedding",
    title: "Sid & Gayu",
    place: "",
    when: "May 2025",
    line: "Garlands first. Then the laugh that would not sit still.",
    cover: {
      src: "/photos/sg-seat.jpg",
      alt: "A couple seated in jasmine garlands at their wedding.",
      width: 1800,
      height: 1200,
    },
    photos: [
      {
        src: "/photos/sg-seat.jpg",
        alt: "A couple seated in jasmine garlands at their wedding.",
        width: 1800,
        height: 1200,
      },
      {
        src: "/photos/sg-hands.jpg",
        alt: "A couple's henna-covered hands held together.",
        width: 1351,
        height: 1800,
      },
      {
        src: "/photos/sg-play.jpg",
        alt: "A bride and groom laugh and gesture during a wedding ritual.",
        width: 1800,
        height: 1200,
      },
    ],
  },
];

export const stories: Story[] = [...weddingStories, ...galleryStories];

export const heroPhoto = stories[0].cover;

export const recentStories = ["praveen-rivetha", "sree-srija", "karmegam-jemima"].flatMap(
  (slug) => getStory(slug) ?? [],
);

// The home page grid is built for eight portrait photos and two wide ones.
export const peek = [
  "ss-hold",
  "ks-garland",
  "pf-henna",
  "kv-look",
  "en-lean",
  "en-palm",
  "bs-look",
  "pr-door",
  "kj-down",
  "bt-cap",
].flatMap((name) => {
  const src = `/photos/${name}.jpg`;
  const story = stories.find((item) => item.photos.some((photo) => photo.src === src));
  const photo = story?.photos.find((item) => item.src === src);
  return story && photo ? [{ story, photo }] : [];
});

export const kinds: Kind[] = [
  {
    id: "wedding",
    label: "Weddings",
    singular: "Wedding",
    search: "Wedding photography",
    text: "The ceremony, the portraits, and the hour after. We stay for the parts people usually miss.",
  },
  {
    id: "engagement",
    label: "Engagements",
    singular: "Engagement",
    search: "Engagement photography",
    text: "The rings, the families, and one true picture of the pair.",
  },
  {
    id: "maternity",
    label: "Maternity and baby showers",
    singular: "Maternity",
    search: "Maternity and baby shower photography",
    text: "A slow hour before everything changes, or the full baby shower with the family around.",
  },
  {
    id: "puberty",
    label: "Puberty functions",
    singular: "Puberty function",
    search: "Puberty function photography",
    text: "The silk, the garlands, and the relatives who came a long way to bless her.",
  },
  {
    id: "kids",
    label: "Baptisms and children",
    singular: "Children",
    search: "Baptism and baby photography",
    text: "Baptisms, birthdays, and the child who will not be posed.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Write",
    text: "Tell us the date, the place, and the people you want remembered.",
  },
  {
    n: "02",
    title: "Wander",
    text: "We photograph the day as it happens. Most weddings are a full day. Portraits are one to two hours.",
  },
  {
    n: "03",
    title: "Keep",
    text: "You receive a short edit, ordered so it can be read from the first frame to the last.",
  },
];

export const occasions = [
  { id: "wedding", label: "A wedding" },
  { id: "engagement", label: "An engagement" },
  { id: "maternity", label: "Maternity or a baby shower" },
  { id: "puberty", label: "A puberty function" },
  { id: "kids", label: "A baptism or children" },
  { id: "other", label: "Something else" },
] as const;
