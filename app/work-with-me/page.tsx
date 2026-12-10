import type { Metadata } from "next";
import WorkWithMe from "@/components/WorkWithMe";

const TITLE = "Saurabh Chaudhari — Freelance Full-Stack Developer in Pune";
const DESCRIPTION =
  "Websites, web apps, SaaS products and custom business software (billing, GST, inventory), built end to end. Free quote, fixed scope and price.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work-with-me" },
  openGraph: {
    url: "https://saurabhbuilds.co.in/work-with-me",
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
  return <WorkWithMe />;
}
