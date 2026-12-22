import type { Metadata } from "next";
import NichePage from "@/components/NichePage";
import { CAFE, nicheJsonLd } from "@/lib/niches";

const TITLE = "Café & Restaurant Websites with QR Menu and WhatsApp Ordering in Pune · Saurabh Builds";
const DESCRIPTION =
  "A café website with a searchable menu, a QR code on every table, and orders and table bookings sent to your WhatsApp. No app for guests, no commission on regulars. Saurabh Builds, Pune.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cafe-website" },
  openGraph: {
    url: "https://saurabhbuilds.co.in/cafe-website",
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

export default function Page() {
  return (
    <>
      {nicheJsonLd(CAFE).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <NichePage content={CAFE} />
    </>
  );
}
