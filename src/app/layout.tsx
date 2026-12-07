import type { Metadata } from "next";
import { Geist_Mono, Geist_Pixel, Hanken_Grotesk } from "next/font/google";
import { company, site } from "@/lib/content";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import "./globals.css";

const sans = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const pixel = Geist_Pixel({ variable: "--font-geist-pixel", subsets: ["latin"], adjustFontFallback: false });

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
  logo: `${site.url}/logo-mark.svg`,
  image: `${site.url}/opengraph-image`,
  description: site.description,
  foundingDate: String(company.founded),
  address: { "@type": "PostalAddress", addressLocality: "Gandhinagar", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: ["Gandhinagar", "Ahmedabad", "India", "United States", "United Kingdom", "United Arab Emirates", "Germany", "Australia"],
  knowsAbout: ["Product engineering", "Mobile app development", "Java", "Spring Boot", "React", "Next.js", "Flutter", "Data engineering", "Power BI", "Snowflake", "AWS", "Azure", "AI integration"],
  sameAs: [site.social.linkedin],
};

const introScript = `try{if(sessionStorage.getItem("pv-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${geistMono.variable} ${pixel.variable} antialiased`}
    >
      <body className="min-h-dvh bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {/* Runs before first paint: skip the intro cover for returning visitors and reduced motion. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Loader />
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
