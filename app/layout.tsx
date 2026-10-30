import type { Metadata, Viewport } from "next";
import { Jacques_Francois, Raleway } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import { site } from "@/lib/content";
import { img } from "@/lib/images";
import "./globals.css";

const jacques = Jacques_Francois({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jacques",
  display: "swap",
});

const raleway = Raleway({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Maitreya Heartfulness | Meditation Retreats in Ubud, Bali",
    template: "%s | Maitreya Heartfulness",
  },
  description: site.description,
  openGraph: {
    title: "Maitreya Heartfulness | Rising in Love",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [{ url: img.hero.src, width: img.hero.width, height: img.hero.height }],
    type: "website",
  },
  icons: { icon: "/brand/mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#f2f3ee",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}${img.hero.src}`,
  telephone: site.phones.map((p) => p.label),
  priceRange: "150 USD",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  sameAs: Object.values(site.social),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jacques.variable} ${raleway.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
