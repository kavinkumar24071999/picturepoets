import type { Metadata } from "next";
import { Fraunces, Great_Vibes, Outfit } from "next/font/google";
import { Header } from "@/components/Header";
import { studio, whatsappGreeting, whatsappLink } from "@/data/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
});

const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

const title = "Picture Poets · Wedding photographers in Rasipuram and Salem";

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: studio.name,
  description: studio.description,
  url: studio.url,
  image: new URL("/photos/pr-gaze.jpg", studio.url).href,
  telephone: studio.phone,
  sameAs: [studio.instagram],
  address: {
    "@type": "PostalAddress",
    addressLocality: studio.towns[0],
    addressRegion: studio.region,
    addressCountry: "IN",
  },
  areaServed: studio.towns.map((name) => ({ "@type": "City", name })),
};

export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  title: {
    default: title,
    template: "%s · Picture Poets",
  },
  description: studio.description,
  openGraph: {
    title,
    description: studio.description,
    images: [
      {
        url: "/share.jpg",
        width: 1200,
        height: 630,
        alt: "The Picture Poets logo over a photo of a bride looking up at the groom.",
      },
    ],
  },
};

export const viewport = {
  themeColor: "#ffb400",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <footer className="site-footer">
          <p>
            {studio.name} · {studio.towns.join(", ")}, {studio.region}
          </p>
          <p className="footer-links">
            <a href={`tel:${studio.phone}`}>{studio.phoneLabel}</a>
            <a href={studio.instagram}>Instagram</a>
          </p>
        </footer>
        <a className="whatsapp-float" href={whatsappLink(whatsappGreeting)}>
          WhatsApp us
        </a>
      </body>
    </html>
  );
}
