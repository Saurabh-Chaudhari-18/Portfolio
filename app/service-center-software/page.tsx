import type { Metadata } from "next";
import NichePage from "@/components/NichePage";
import { SERVICE_CENTER, nicheJsonLd } from "@/lib/niches";

const TITLE = "Billing & Job-Tracking Software for Service Centers in Pune · Saurabh Builds";
const DESCRIPTION =
  "Job cards, GST invoices (CGST/SGST/IGST), GSTR-1 and 3B reports and branch-wise stock for computer, laptop and mobile repair centers. Built by Saurabh Builds in Pune. Free demo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/service-center-software" },
  openGraph: {
    url: "https://saurabhbuilds.co.in/service-center-software",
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
      {nicheJsonLd(SERVICE_CENTER).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
      <NichePage content={SERVICE_CENTER} />
    </>
  );
}
