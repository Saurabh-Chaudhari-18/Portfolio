import type { Metadata } from "next";
import WorkWithMe from "@/components/WorkWithMe";

const TITLE = "Saurabh Builds — Freelance Full-Stack Developer in Pune · Saurabh Chaudhari";
const DESCRIPTION =
  "Saurabh Builds: websites, web apps, SaaS products and custom business software (billing, GST, inventory), built end to end by Saurabh Chaudhari in Pune. Free quote, fixed scope and price.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work-with-me" },
  openGraph: {
    url: "https://saurabhbuilds.co.in/work-with-me",
    siteName: "Saurabh Builds",
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Structured data for the freelance business, matching the Google Business
// Profile (name, phone, website, service area) so Google can link the two.
const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Saurabh Builds",
  url: "https://saurabhbuilds.co.in/work-with-me",
  image: "https://saurabhbuilds.co.in/work-with-me/opengraph-image.png",
  telephone: "+91-79726-37505",
  email: "mailto:saurabh@saurabhbuilds.co.in",
  description:
    "Websites, web apps and custom business software for small businesses and startups, built end to end.",
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  areaServed: ["Pune", "Pimpri-Chinchwad", "Mumbai"],
  founder: { "@type": "Person", name: "Saurabh Chaudhari", url: "https://saurabhbuilds.co.in" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_JSON_LD) }}
      />
      <WorkWithMe />
    </>
  );
}
