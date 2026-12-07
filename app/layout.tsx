import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FrozenBackground from "@/components/FrozenBackground";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticTargets from "@/components/MagneticTargets";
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
  title: "Saurabh Chaudhari — Java Backend / Full Stack Engineer",
  description:
    "Portfolio of Saurabh Chaudhari, Java backend and full-stack engineer in Pune: Spring Boot, Kafka and PostgreSQL, plus multi-tenant SaaS built end to end.",
  authors: [{ name: "Saurabh Chaudhari" }],
  openGraph: {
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
  themeColor: "#071518",
  colorScheme: "dark",
};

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
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <SeasonProvider>
            <FrozenBackground />
            <ScrollProgress />
            {children}
            <CustomCursor />
            <MagneticTargets />
          </SeasonProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
