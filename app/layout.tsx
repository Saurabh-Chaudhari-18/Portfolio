import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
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

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabhbuilds.co.in"),
  alternates: {
    canonical: "/",
  },
  title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
  description:
    "Portfolio of Saurabh Chaudhari, Java backend and full-stack engineer in Pune: Spring Boot, Kafka and PostgreSQL, plus multi-tenant SaaS built end to end.",
  authors: [{ name: "Saurabh Chaudhari" }],
  openGraph: {
    url: "https://saurabhbuilds.co.in",
    title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
    description:
      "Spring Boot, Kafka, PostgreSQL and multi-tenant SaaS: PulseOps, OmniPost and a GST billing platform.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
    description:
      "Spring Boot, Kafka, PostgreSQL and multi-tenant SaaS: PulseOps, OmniPost and a GST billing platform.",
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
  worksFor: { "@type": "Organization", name: "TRUEBLUE IT Consulting Services" },
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Centre for Development of Advanced Computing (C-DAC)" },
    { "@type": "CollegeOrUniversity", name: "R C Patel Institute of Technology, Shirpur" },
  ],
  knowsAbout: [
    "Java", "Spring Boot", "Spring Security", "Hibernate", "Apache Kafka",
    "PostgreSQL", "Row-level security", "Python", "FastAPI", "Django REST Framework",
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
