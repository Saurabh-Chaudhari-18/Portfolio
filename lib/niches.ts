// Content for the industry pages (/service-center-software, /cafe-website).
// Each page is written for one kind of business owner and uses only proof that
// is already on the site: ServiceHub (in daily use) and the Kettle & Crumb demo.
// Prices are deliberately not shown: every project gets a free call and a
// fixed quote in writing.

export type NicheContent = {
  /** Path without the leading slash, also used in data-track names. */
  slug: string;
  /** Mono line above the headline, in the same style as "$ hire --freelance". */
  kicker: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  intro: string;
  trust: string;
  hero: { src: string; alt: string; fit: "contain" | "cover" };
  /** Pre-filled WhatsApp message. */
  whatsappText: string;
  /** Pre-selected option in the enquiry form (must match EnquiryForm's list). */
  projectType: string;
  demo: { url: string; label: string; note: string };
  painsHeading: string;
  pains: { title: string; body: string }[];
  featuresHeading: string;
  features: { title: string; body: string }[];
  featuresNote?: string;
  galleryHeading: string;
  gallery: { src: string; caption: string; fit: "contain" | "cover" }[];
  fitsHeading: string;
  fits: string[];
  steps: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  contactHeading: string;
  contactBody: string;
  /** Used for the page's structured data. */
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
};

export const SERVICE_CENTER: NicheContent = {
  slug: "service-center-software",
  kicker: "$ for --service-centers",
  titleBefore: "Job cards, GST billing and stock for your ",
  titleAccent: "service center",
  titleAfter: ", in one system.",
  intro:
    "ServiceHub is software I built and run for computer and laptop service centers, and it's in daily use at three businesses. I host and maintain it, so you and your staff just log in.",
  trust: "Free demo · I host and maintain it · your data stays yours",
  hero: {
    src: "/projects/servicehub/dashboard.webp",
    alt: "ServiceHub dashboard showing today's jobs, revenue and pending payments",
    fit: "contain",
  },
  whatsappText:
    "Hi Saurabh, I run a service center and I'd like a demo of your billing and job-tracking software.",
  projectType: "Custom business software",
  demo: {
    url: "https://service-center-management.vercel.app",
    label: "Open the live system",
    note: "ServiceHub is live and in daily use. Ask me for a walkthrough on a call or at your shop.",
  },
  painsHeading: "Sound familiar?",
  pains: [
    {
      title: "Lost job slips",
      body: "Jobs live in a register or on paper slips, and nobody can say which laptop is waiting for which part.",
    },
    {
      title: "GST invoices by hand",
      body: "Invoices are typed out one by one, and the CGST, SGST or IGST split has to be checked every time.",
    },
    {
      title: "Stock you can't trust",
      body: "Parts are spread across branches, so items get sold twice or go missing without anyone noticing.",
    },
    {
      title: "No view of the day",
      body: "At closing time you can't see today's jobs, revenue and pending payments in one place.",
    },
  ],
  featuresHeading: "What you get",
  features: [
    {
      title: "Job cards from intake to delivery",
      body: "Customer, device, diagnosis, parts and status on one card, with every job moving through clear stages.",
    },
    {
      title: "GST invoices in one click",
      body: "Automatic CGST, SGST or IGST split, HSN/SAC codes, invoice numbers per branch, and a PDF ready to print or share.",
    },
    {
      title: "Reports for your CA",
      body: "GSTR-1 and GSTR-3B reports, plus Excel exports of your sales and invoices.",
    },
    {
      title: "Stock across branches",
      body: "A parts catalogue with cost and selling price, stock levels for each branch, and transfers between branches.",
    },
    {
      title: "The right access for each person",
      body: "Front desk, technicians and owners each see only what their role needs.",
    },
    {
      title: "Your day at a glance",
      body: "A dashboard with today's jobs, revenue and pending payments.",
    },
  ],
  featuresNote:
    "Customer device passwords are stored encrypted, and each business's data is kept separate. WhatsApp or SMS updates to customers can be added on request.",
  galleryHeading: "See the real system",
  gallery: [
    { src: "/projects/servicehub/dashboard.webp", caption: "Dashboard: today's jobs, quick actions, revenue and pending payments", fit: "contain" },
    { src: "/projects/servicehub/job-card.webp", caption: "Job card: customer, device, diagnosis, parts and status", fit: "contain" },
    { src: "/projects/servicehub/gst-invoice.webp", caption: "GST invoice with HSN/SAC codes, tax and payment summary", fit: "contain" },
    { src: "/projects/servicehub/inventory.webp", caption: "Inventory: parts catalogue, stock levels, cost and selling price", fit: "contain" },
  ],
  fitsHeading: "Made for repair businesses",
  fits: [
    "Computer & laptop service centers",
    "Mobile phone repair",
    "Printer & CCTV service",
    "Electronics & appliance repair",
    "Multi-branch service chains",
  ],
  steps: [
    { title: "Free demo", body: "I show you the system on a call or at your shop, using jobs like yours." },
    { title: "Your plan in writing", body: "Your branches, features and subscription price in writing before you start." },
    { title: "Setup", body: "Your branches, staff, GST details and parts list set up, with your existing customer list brought in where possible." },
    { title: "Training & support", body: "A short session for your staff. I keep the system running and updated, and I'm a message away if something goes wrong." },
  ],
  faq: [
    {
      q: "Do I have to stop using my current billing app?",
      a: "Not on day one. You can move everything at once, or start with job cards and stock and switch billing over later. We decide together after the demo.",
    },
    {
      q: "Does it work with more than one branch?",
      a: "Yes. Stock, invoice numbers and reports are kept per branch, and you can transfer parts from one branch to another.",
    },
    {
      q: "Which GST reports do I get?",
      a: "GSTR-1 and GSTR-3B reports, and Excel exports your CA can work with.",
    },
    {
      q: "Is my data safe?",
      a: "Each business's data is kept separate, staff only see what their role allows, and device passwords your customers give you are stored encrypted.",
    },
    {
      q: "How much does it cost?",
      a: "ServiceHub is a subscription. The price depends on your branches and the features you need, and you get it in writing after a free demo, with no surprise bills.",
    },
    {
      q: "Do I need my own server or an IT person?",
      a: "No. I host and maintain ServiceHub and keep it updated. You and your staff open it in a browser and log in.",
    },
    {
      q: "Can it be changed to fit how my shop works?",
      a: "Yes. Tell me what's different about your workflow on the demo, and I'll tell you what can be set up or added, and what it costs, in writing.",
    },
  ],
  contactHeading: "Want to see it with your own jobs?",
  contactBody:
    "Tell me how many branches and technicians you have. I'll reply with a time for a free demo.",
  serviceName: "ServiceHub: billing and job-tracking software for service centers",
  serviceType: "Subscription business software (SaaS)",
  serviceDescription:
    "Job cards, GST invoicing (CGST/SGST/IGST), GSTR-1 and GSTR-3B reports and branch-wise stock for computer, laptop and mobile repair centers.",
};

export const CAFE: NicheContent = {
  slug: "cafe-website",
  kicker: "$ for --cafes",
  titleBefore: "A café website that takes ",
  titleAccent: "orders and bookings",
  titleAfter: " on WhatsApp.",
  intro:
    "Your menu online, a QR code on every table, and orders and table bookings that arrive straight on your WhatsApp. Guests don't download anything, and you pay no commission on your regulars.",
  trust: "Free quote · fixed price in writing · you own the website and domain",
  hero: {
    src: "/projects/kettle-and-crumb/shot-1.webp",
    alt: "Kettle & Crumb demo café website home page",
    fit: "cover",
  },
  whatsappText:
    "Hi Saurabh, I run a café / restaurant and I'd like a website like Kettle & Crumb.",
  projectType: "Business website",
  demo: {
    url: "https://kettle-and-crumb-cafe.vercel.app/",
    label: "Try the café demo",
    note: "Kettle & Crumb is a demo café I built to show the setup. Open it on your phone and order or book exactly as a guest would.",
  },
  painsHeading: "Sound familiar?",
  pains: [
    {
      title: "Commission on regulars",
      body: "Customers who already know you still order through delivery apps, and you pay commission on every order.",
    },
    {
      title: "Bookings by phone",
      body: "Table bookings come in as phone calls during your busiest hours.",
    },
    {
      title: "A menu nobody can read",
      body: "Your menu is a photo on Google or Instagram that's hard to read and often out of date.",
    },
    {
      title: "Waiting to order",
      body: "Guests sit and wait for a server just to place their order.",
    },
  ],
  featuresHeading: "What you get",
  features: [
    {
      title: "A menu that's easy to use",
      body: "Categories, search, photos and veg / non-veg marks, easy to read on any phone.",
    },
    {
      title: "A QR code on every table",
      body: "Each code opens your menu with the table number already filled in.",
    },
    {
      title: "Orders on WhatsApp",
      body: "Guests build their order and send it to your WhatsApp, with the table number and notes for the kitchen.",
    },
    {
      title: "Dine-in or takeaway",
      body: "Guests choose whether the order is for their table or for takeaway, and pay at the counter as usual.",
    },
    {
      title: "Table booking",
      body: "Booking requests arrive on your WhatsApp, so you confirm with one reply.",
    },
    {
      title: "QR cards ready to print",
      body: "Print a QR card for every table straight from the website.",
    },
  ],
  galleryHeading: "Try the demo café",
  gallery: [
    { src: "/projects/kettle-and-crumb/shot-1.webp", caption: "Home page with buttons to see the menu or book a table", fit: "cover" },
    { src: "/projects/kettle-and-crumb/shot-2.webp", caption: "Menu with categories, search, veg marks and a running total", fit: "cover" },
    { src: "/projects/kettle-and-crumb/shot-3.webp", caption: "Order cart with table number and kitchen note, sent on WhatsApp", fit: "cover" },
    { src: "/projects/kettle-and-crumb/shot-4.webp", caption: "Table QR codes your staff can print, one for each table", fit: "cover" },
  ],
  fitsHeading: "Made for",
  fits: ["Cafés", "Restaurants", "Bakeries", "Cloud kitchens", "Juice & dessert bars"],
  steps: [
    { title: "Free call", body: "Tell me about your café, your menu and how you take orders today." },
    { title: "Fixed quote", body: "What's included, the timeline and the price in writing before any work starts." },
    { title: "Built with your menu", body: "Your menu, photos, prices and branding, with a link to try it before launch." },
    { title: "Launch", body: "Your domain set up, QR cards ready to print, and fixes included for the period stated in your quote." },
  ],
  faq: [
    {
      q: "Do guests need to download an app?",
      a: "No. They scan the QR code on the table and the menu opens in their phone's browser.",
    },
    {
      q: "Should I stop using Swiggy and Zomato?",
      a: "No. Keep them for new customers. Your own website is for regulars, dine-in and takeaway, where no commission is taken.",
    },
    {
      q: "How do orders reach me?",
      a: "When a guest places an order, WhatsApp opens on their phone with the items, total, table number and notes, ready to send to your number. They pay at the counter as usual.",
    },
    {
      q: "Can I change items and prices later?",
      a: "Yes. Small menu updates are part of support after launch. If your menu changes often, we can plan a simple editor for you in the quote.",
    },
    {
      q: "How long does it take, and what does it cost?",
      a: "A café website usually takes one to three weeks. After a free call you get a fixed price in writing, and you'll never get a surprise bill.",
    },
    {
      q: "Do I own the website?",
      a: "Yes. Once the final payment is made, the website, domain and accounts are yours.",
    },
  ],
  contactHeading: "Want a website like this for your café?",
  contactBody:
    "Tell me your café's name, area and how you take orders today. I'll reply with ideas and a free quote.",
  serviceName: "Café and restaurant websites with QR menu and WhatsApp ordering",
  serviceType: "Website design and development",
  serviceDescription:
    "Café and restaurant websites with a searchable menu, table QR codes, and orders and table bookings sent to WhatsApp.",
};

const BASE = "https://saurabhbuilds.co.in";

/** Structured data for an industry page: the service offered and its FAQ. */
export function nicheJsonLd(c: NicheContent) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.serviceName,
      serviceType: c.serviceType,
      description: c.serviceDescription,
      url: `${BASE}/${c.slug}`,
      areaServed: ["Pune", "Pimpri-Chinchwad", "Mumbai", "India"],
      provider: {
        "@type": "ProfessionalService",
        name: "Saurabh Builds",
        url: `${BASE}/work-with-me`,
        telephone: "+91-79726-37505",
        email: "mailto:saurabh@saurabhbuilds.co.in",
        address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}
