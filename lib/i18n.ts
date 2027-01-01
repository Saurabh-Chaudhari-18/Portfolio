// Minimal i18n layer: a single dictionary keyed by dot-path. The site ships in
// English only; the per-language leaf shape is kept so a second language can
// be added later by extending `Lang` and adding a key to every leaf.
export type Lang = "en";

export const LANGUAGES: Lang[] = ["en"];
export const DEFAULT_LANG: Lang = "en";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).en === "string";
}

export const DICT = {
  picker: {
    season: { en: "Theme" },
    language: { en: "Language" },
  },
  seasons: {
    monsoon: { en: "Monsoon" },
    summer: { en: "Summer" },
    winter: { en: "Winter" },
    diwali: { en: "Diwali" },
  },
  nav: {
    aria: { en: "Sections" },
    home: { en: "Home" },
    stack: { en: "Stack" },
    experience: { en: "Experience" },
    proof: { en: "Track record" },
    project: { en: "Project" },
    design: { en: "Design work" },
    contact: { en: "Contact" },
  },
  header: {
    availability: { en: "Open to Full Stack / Java Roles" },
  },
  hero: {
    greeting: { en: "$ whoami" },
    roleLine: { en: "Java Backend / Full Stack Engineer." },
    tagline: {
      en: "Spring Boot, secure REST APIs and SQL tuning by day; multi-tenant SaaS built end to end after hours.",
    },
    meta: { en: "2 years of experience · Pune · open to roles anywhere in India" },
    cv: { en: "Download CV" },
    hire: { en: "Contact me" },
    scroll: { en: "Scroll to explore" },
    keysHint: { en: "· hover over the keys" },
  },
  stack: {
    kicker: { en: "// stack" },
    title: { en: "Tech Stack" },
    hint: { en: "Hover any key on the 3D keyboard to inspect" },
    hintMobile: { en: "The tools I build with." },
  },
  proof: {
    kicker: { en: "// track record" },
    title: { en: "Track record" },
    subtitle: { en: "Counted from live use and the test suites, not estimated." },
  },
  experience: {
    kicker: { en: "// experience" },
    title: { en: "Experience" },
    subtitle: { en: "Where I’ve shipped." },
  },
  education: {
    title: { en: "Education" },
    certificates: { en: "Certificates" },
    view: { en: "View certificate" },
  },
  projects: {
    kicker: { en: "// project" },
    viewMore: { en: "View more" },
    caseStudy: { en: "Read the case study" },
    openSite: { en: "Visit site" },
    viewCode: { en: "View code" },
    close: { en: "Close" },
    stackLabel: { en: "Stack" },
    overview: { en: "Overview" },
  },
  design: {
    kicker: { en: "// frontend & design" },
    title: { en: "Frontend & design work" },
    subtitle: {
      en: "Interfaces I designed and built: an e-commerce storefront, a hotel booking flow and a café site with QR table ordering.",
    },
  },
  contact: {
    kicker: { en: "// contact" },
    title: { en: "Let’s build something." },
    body: {
      en: "Open to backend and full-stack roles anywhere in India. The keyboard is ready for the first message.",
    },
    copyEmail: { en: "Copy email" },
    openMail: { en: "Open mail" },
    github: { en: "GitHub" },
    linkedin: { en: "LinkedIn" },
    emailToast: { en: "Email copied" },
    call: { en: "Call" },
    footer: { en: "© 2026 Saurabh Chaudhari · Saurabh Builds. All rights reserved." },
  },
  keyboard: {
    taglines: {
      openjdk: {
        en: "Home turf. Java 21 for MediCore and PulseOps, Java EE in the enterprise.",
      },
      springboot: { en: "My default for anything that serves an API." },
      springsecurity: { en: "JWT, RBAC and filters that say no by default." },
      hibernate: { en: "ORM that stays fast once you read the SQL it writes." },
      mysql: { en: "The day job’s database. Index first, then paginate." },
      postgresql: { en: "Row-level security on 33 tables. Fail closed." },
      redis: { en: "Celery’s broker and the scheduler’s heartbeat." },
      python: { en: "Second language, first choice for ML and tooling." },
      fastapi: { en: "Async Python APIs, typed end to end." },
      django: { en: "Batteries included, GST invoices out." },
      react: { en: "The UI side of every SaaS I’ve shipped." },
      typescript: { en: "Types on the client, so the API contract holds." },
      nextdotjs: { en: "Routing, SSR and a 20-page service-center dashboard." },
      docker: { en: "Compose files for every stack, from dev to prod." },
      opentelemetry: { en: "If it isn’t traced, it didn’t happen." },
    },
  },
} as const satisfies Record<string, Node>;

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? path;
  return path;
}
