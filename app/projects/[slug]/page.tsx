import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { caseStudies, caseStudyBySlug } from "@/lib/projects";

const BASE = "https://saurabhbuilds.co.in";

type Params = { params: Promise<{ slug: string }> };

// Only the listed case studies exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudyBySlug(slug);
  if (!p) return {};
  const title = `${p.name.en} · Case study · Saurabh Chaudhari`;
  const description = p.desc.en;
  const image = { url: `/og/case-${p.slug}.png`, width: 1200, height: 630, alt: `${p.name.en}, a case study by Saurabh Chaudhari` };
  return {
    title,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      url: `${BASE}/projects/${p.slug}`,
      siteName: "Saurabh Chaudhari",
      title,
      description,
      type: "article",
      locale: "en_IN",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const p = caseStudyBySlug(slug);
  if (!p) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: p.name.en,
      description: p.desc.en,
      url: `${BASE}/projects/${p.slug}`,
      image: `${BASE}/og/case-${p.slug}.png`,
      keywords: p.stack.join(", "),
      author: { "@type": "Person", name: "Saurabh Chaudhari", url: BASE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Saurabh Chaudhari", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: p.short, item: `${BASE}/projects/${p.slug}` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((data) => (
        <script key={data["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <CaseStudyPage slug={p.slug} />
    </>
  );
}
