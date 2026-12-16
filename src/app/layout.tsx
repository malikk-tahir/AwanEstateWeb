import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const title = `${siteConfig.name} | Property Development, Sales & Construction`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Awan Real Estate",
    "real estate",
    "property development",
    "construction",
    "residential property",
    "commercial property",
    "property investment",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [{ url: "/hero-bg-long-1.webp", width: 1920, height: 1060, alt: siteConfig.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/hero-bg-long-1.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#131316",
};

/**
 * Hides elements that animate in until GSAP is ready, but only when motion
 * is allowed. A timeout guarantees content becomes visible if JS fails.
 */
const motionPendingScript = `(function(){try{if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches){var d=document.documentElement;d.classList.add('motion-pending');setTimeout(function(){d.classList.remove('motion-pending')},4000)}}catch(e){}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/awan-logo.png`,
  image: `${siteConfig.url}/hero-bg-long-1.webp`,
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionPendingScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <Header />
        <MotionProvider>
          {children}
          <Footer />
        </MotionProvider>
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  );
}
