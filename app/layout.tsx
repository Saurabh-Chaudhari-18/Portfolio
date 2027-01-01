import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FrozenBackground from "@/components/FrozenBackground";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticTargets from "@/components/MagneticTargets";
import TrackClicks from "@/components/TrackClicks";
import SeasonProvider, {
  SEASON_BOOT_SCRIPT,
} from "@/components/SeasonProvider";
import LanguageProvider, {
  LANG_BOOT_SCRIPT,
} from "@/components/LanguageProvider";

// Fonts are bundled from npm (@fontsource-variable, SIL OFL) instead of
// next/font/google, so builds never depend on downloading from Google.
const sora = localFont({
  src: "../node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabhbuilds.co.in"),
  alternates: {
    canonical: "/",
  },
  title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
  description:
    "Portfolio of Saurabh Chaudhari, Java backend and full-stack engineer with 2 years of experience, based in Pune and open to roles anywhere in India: Spring Boot, secure REST APIs, PostgreSQL and multi-tenant SaaS.",
  authors: [{ name: "Saurabh Chaudhari" }],
  openGraph: {
    url: "https://saurabhbuilds.co.in",
    title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
    description:
      "Spring Boot, secure REST APIs and PostgreSQL: MediCore, a hospital management system, PulseOps, and ServiceHub, a GST billing SaaS in daily use.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
    description:
      "Spring Boot, secure REST APIs and PostgreSQL: MediCore, a hospital management system, PulseOps, and ServiceHub, a GST billing SaaS in daily use.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b1e",
  colorScheme: "dark",
};

// Structured data for search engines: who this site is about and where else
// they appear, so a search for the name can show a rich result.
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saurabh Chaudhari",
  url: "https://saurabhbuilds.co.in",
  image: "https://saurabhbuilds.co.in/opengraph-image.png",
  jobTitle: "Java Backend / Full Stack Engineer",
  email: "mailto:saurabh@saurabhbuilds.co.in",
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "XELENTIX SOLUTIONS PVT LTD" },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Centre for Development of Advanced Computing (C-DAC)" },
    { "@type": "CollegeOrUniversity", name: "R C Patel Institute of Technology, Shirpur" },
  ],
  knowsAbout: [
    "Java", "Spring Boot", "Spring Security", "Hibernate", "REST APIs",
    "PostgreSQL", "MySQL", "Row-level security", "Python", "FastAPI", "Django REST Framework",
    "React", "TypeScript", "Next.js", "Docker", "OpenTelemetry",
  ],
  sameAs: [
    "https://github.com/Saurabh-Chaudhari-18",
    "https://www.linkedin.com/in/saurabh-chaudhari18",
  ],
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-V3P9ERCYD1";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Run synchronously before hydration to apply the user's stored
            season + language — avoids a flash of the default values. */}
        <script dangerouslySetInnerHTML={{ __html: SEASON_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <LanguageProvider>
          <SeasonProvider>
            <FrozenBackground />
            <ScrollProgress />
            {children}
            <CustomCursor />
            <MagneticTargets />
            <TrackClicks />
          </SeasonProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
