# Picture Poets

A one-page wedding photography site. The visit opens on the Picture Poets mark, then moves through real wedding stories. Booking is the only task we ask of a visitor.

Built with Next.js so it deploys on Vercel with no extra build settings.

## The idea

Galleries make people hunt. This template asks them to read.

1. Land on one full-screen wedding photograph.
2. Open a couple to read that day in order, with the place and year.
3. See weddings, engagements, and families.
4. Read how a day goes: write, wander, keep.
5. Send a date, or message us on WhatsApp.

The mark is a script wordmark with a camera whose lens is a heart. Swap pictures in `public/photos` and the story titles in `src/data/site.ts`. Change the studio phone, Instagram, and towns in that same file.

## Deploy on Vercel

1. Import `kavinkumar24071999/picturepoets` as a new Vercel project.
2. Leave the framework preset on Next.js. Build command `next build`, output handled by Vercel.
3. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the production URL.

The booking form needs no setup. It opens WhatsApp with the visitor's details filled in, addressed to the studio number in `src/data/site.ts`.

## Local

```bash
npm install
npm run dev
```

Open http://localhost:3000.
