import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { company, site } from "@/lib/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Product engineering partner`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company in Gandhinagar",
    "software development company in Ahmedabad",
    "custom software development India",
    "product engineering services",
    "web app development",
    "mobile app development Flutter",
    "Java Spring Boot development",
    "React and Next.js development",
    "data engineering and Power BI",
    "AI integration services",
    "clinical trial software development",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  category: "technology",
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", url: site.url },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  email: site.email,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  foundingDate: String(company.founded),
  address: { "@type": "PostalAddress", addressLocality: "Gandhinagar", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: ["Gandhinagar", "Ahmedabad", "India", "United States", "United Kingdom", "United Arab Emirates", "Germany", "Australia"],
  knowsAbout: ["Product engineering", "Mobile app development", "Java", "Spring Boot", "React", "Next.js", "Flutter", "Data engineering", "Power BI", "Snowflake", "AWS", "Azure", "AI integration"],
  sameAs: [site.social.linkedin, site.social.github],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="min-h-dvh bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Loader />
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
