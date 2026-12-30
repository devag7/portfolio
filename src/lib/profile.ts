/**
 * Single source of truth for me.devshipit.com: the page, JSON-LD, llms.txt and the Markdown twin all read from here.
 * Every fact comes from Dev's LinkedIn profile or from devshipit.com. Keep it that way: no invented numbers.
 */

export const SITE = "https://me.devshipit.com";
export const MAIN = "https://devshipit.com";
export const PERSON_ID = `${SITE}/#person`;
export const EMAIL = "hello@devshipit.com";
export const AEOLEDGER = "https://aeoledger.com";

export const LINKS = {
  github: "https://github.com/devag7",
  linkedin: "https://www.linkedin.com/in/devagarwalla",
  x: "https://x.com/DevAgarwalla",
  npm: "https://www.npmjs.com/package/linkedin-mcp-tools",
  npmUser: "https://www.npmjs.com/~devag7",
  devto: "https://dev.to/devag7",
  glama: "https://glama.ai/mcp/servers/@devag7",
  cal: "https://cal.com/dev-ag",
  crunchbase: "https://www.crunchbase.com/person/dev-agarwalla",
  newsletter: "https://www.linkedin.com/newsletters/mern-to-ai-7464255331230121984/",
  devshipit: MAIN,
  aeoledger: `${AEOLEDGER}/`,
};

export const PROFILE = {
  name: "Dev Agarwalla",
  role: "Founder, AEOLedger",
  location: "Bengaluru, India",
  now: "Founder of AEOLedger, an answer engine optimization (AEO) agency for B2B SaaS",
  title: "Dev Agarwalla | Founder of AEOLedger, full-stack AI engineer",
  description:
    "Dev Agarwalla founded AEOLedger, an answer engine optimization agency for B2B SaaS. Full-stack AI engineer in Bengaluru who built JantaHR, RentWise and Stoop.",
  intro:
    "Founder of AEOLedger: answer engine optimization (AEO) for B2B SaaS. I'm a full-stack and applied AI engineer in Bengaluru, and I ship my own products as DevShipIt.",
  study: "Studying for an MSc in Data Science and AI at BITS Pilani.",
};

/** Hero strip. Each figure is on devshipit.com or the LinkedIn profile. */
export const STATS = [
  { value: "5", label: "products shipped solo" },
  { value: "60", label: "tools across my two MCP servers on npm" },
  { value: "15k+", label: "LinkedIn followers" },
];

export type Role = { org: string; role: string; when: string; year: string; summary: string };

/** Most recent first. December 2026. */
export const EXPERIENCE: Role[] = [
  {
    org: "AEOLedger",
    role: "Founder",
    when: "Oct 2026 to now",
    year: "2026",
    summary:
      "An answer engine optimization (AEO) agency for B2B SaaS, at aeoledger.com. I measure how often ChatGPT, Claude, Perplexity and Gemini name a company for real buyer questions, then fix why they don't: crawler access, rendering, structured data and the pages they cite.",
  },
  {
    org: "Cyber Secure India",
    role: "Full-stack Developer Intern",
    when: "Jan to Jun 2025",
    year: "2025",
    summary:
      "Shipped three MERN applications to production and built 15+ REST APIs with JWT authentication and role-based access. Cut API latency by about 30% with query indexing, caching and modular routes.",
  },
  {
    org: "GDSC",
    role: "Student Developer",
    when: "Sep 2023 to Aug 2024",
    year: "2023",
    summary: "Ran technical workshops and coding sessions, and built frontend projects with other student developers.",
  },
  {
    org: "Bobble AI",
    role: "Data Annotator Intern",
    when: "Jun to Sep 2021",
    year: "2021",
    summary: "Prepared conversational datasets for the NLP models behind an AI keyboard.",
  },
];

export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  stack: string[];
  caseStudy?: string;
  live?: { label: string; href: string };
  source?: string;
  image?: { src: string; alt: string; w: number; h: number };
};

/** Featured work. Case studies live on devshipit.com so the two sites never duplicate each other. */
export const PROJECTS: Project[] = [
  {
    slug: "jantahr",
    name: "JantaHR",
    status: "Live",
    summary: "HR and payroll for Indian companies. PF, ESI, professional tax, LWF and TDS every month, files ready to upload, and every due date on a calendar. Free for small teams, open source.",
    stack: ["NestJS", "Next.js", "PostgreSQL", "Supabase", "Razorpay"],
    caseStudy: `${MAIN}/work/jantahr/`,
    live: { label: "Open JantaHR", href: "https://jantahr.devshipit.com" },
    source: "https://github.com/devag7/jantahr",
    image: { src: "/images/work/jantahr-payroll.webp", alt: "A JantaHR payroll run with gross pay, deductions, net pay and employer contributions", w: 1400, h: 875 },
  },
  {
    slug: "indian-option-mcp",
    name: "Indian Option MCP",
    status: "On npm",
    summary: "NSE's own MCP has no option chain. This one does: live chains, Greeks, max pain, IV rank and 34 strategies in Claude, Cursor or any AI assistant. 36 tools, free and open source.",
    stack: ["TypeScript", "Node.js", "MCP"],
    caseStudy: `${MAIN}/work/indian-option-mcp/`,
    live: { label: "View on npm", href: "https://www.npmjs.com/package/indian-option-mcp" },
    source: "https://github.com/devag7/Indian-Option-MCP",
    image: { src: "/images/work/indian-option-mcp-chain.webp", alt: "Indian Option MCP showing a live NIFTY option chain with ATM IV, realised volatility and India VIX", w: 1400, h: 700 },
  },
  {
    slug: "linkedin-mcp",
    name: "linkedin-mcp",
    status: "On npm",
    summary: "A LinkedIn MCP server with 24 tools for profiles, jobs, companies, feed and inbox. It runs on your own computer, and writes stay off until you turn them on.",
    stack: ["Node.js", "TypeScript", "MCP"],
    caseStudy: `${MAIN}/work/linkedin-mcp/`,
    live: { label: "View on npm", href: LINKS.npm },
    source: "https://github.com/devag7/linkedin-mcp",
    image: { src: "/images/work/linkedin-mcp-code.webp", alt: "Source code of the linkedin-mcp tool registry", w: 580, h: 760 },
  },
  {
    slug: "rentwise",
    name: "RentWise",
    status: "Live",
    summary: "Flats for rent in Bangalore, with the usual rent for similar flats beside each one. Check a rent, see rent by area, or list a flat free.",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "PostgreSQL", "Supabase"],
    live: { label: "Open RentWise", href: "https://rentwise.devshipit.com" },
    caseStudy: `${MAIN}/work/rentwise/`,
    source: "https://github.com/devag7/rentwise",
    image: { src: "/images/work/rentwise-areas.webp", alt: "RentWise rent by area page with the median rent for each flat size and the cheapest and most expensive areas for a 2BHK", w: 1374, h: 810 },
  },
  {
    slug: "stoop",
    name: "Stoop",
    status: "Live, in beta",
    summary: "An open-source Slack alternative: channels, threads, huddles, shared docs and an assistant that asks before it changes anything. Free to host yourself.",
    stack: ["Next.js", "tRPC", "PostgreSQL", "Yjs", "MCP"],
    live: { label: "Open Stoop", href: "https://stoop.devshipit.com" },
    caseStudy: `${MAIN}/work/stoop/`,
    source: "https://github.com/devag7/Stoop",
    image: { src: "/images/work/stoop-channel.webp", alt: "A Stoop channel with messages, reactions and an open thread", w: 1400, h: 875 },
  },
];

/** Everything else worth listing, shown as rows. */
export const MORE_PROJECTS: Project[] = [
  {
    slug: "isp-evidence",
    name: "ISP Evidence",
    status: "Not released",
    summary: "Android app that logs connection drops, latency and jitter, then exports a PDF report for an ISP complaint.",
    stack: ["Android"],
    caseStudy: `${MAIN}/work/isp-evidence/`,
  },
  {
    slug: "pastyy",
    name: "Pastyy",
    status: "Live",
    summary: "Collaborative cloud storage and file sharing with team folders and Google sign-in, built with two other developers.",
    stack: ["Next.js", "MongoDB", "Google OAuth"],
    live: { label: "Open Pastyy", href: "https://pastyy.run.place/" },
  },
];

export type Article = { title: string; url: string; date: string; blurb: string };

/** Long-form posts by Dev on LinkedIn (MERN to AI newsletter). Titles and dates as published; newest first. */
export const WRITING: Article[] = [
  {
    title: "Your React app might be an empty page to AI crawlers. Here's a 2-minute check.",
    url: "https://www.linkedin.com/pulse/your-react-app-might-empty-page-ai-crawlers-heres-check-dev-agarwalla-h65af/",
    date: "2026-11-15",
    blurb: "Why ChatGPT and other AI crawlers often see a blank page on client-rendered sites, and how to test yours.",
  },
  {
    title: "How to check whether ChatGPT recommends your SaaS (and what to do when it doesn't)",
    url: "https://www.linkedin.com/pulse/how-check-whether-chatgpt-recommends-your-saas-what-do-dev-agarwalla-ktqaf/",
    date: "2026-11-12",
    blurb: "A repeatable way to measure whether AI assistants name your product for real buyer questions.",
  },
  {
    title: "Five full-stack habits that matter more, not less, when AI writes half your code",
    url: "https://www.linkedin.com/pulse/5-mern-stack-mistakes-costing-you-job-offers-dev-agarwalla--xblmc",
    date: "2026-05-24",
    blurb: "The engineering habits that still separate good full-stack work when an assistant writes the first draft.",
  },
];

export const SKILLS = [
  { title: "Frontend", items: ["React and Next.js", "TypeScript", "Tailwind CSS", "Accessibility and SEO"] },
  { title: "Backend", items: ["Node.js, NestJS and Express", "PostgreSQL, MongoDB and Redis", "REST APIs with JWT and roles", "Supabase and Prisma"] },
  { title: "AI and delivery", items: ["MCP servers for AI assistants", "Requirements and product specs", "MVP scoping", "Docker and Vercel"] },
];

export const FAQ = [
  {
    q: "Who is Dev Agarwalla?",
    a: "Dev Agarwalla is the founder of AEOLedger, an answer engine optimization (AEO) agency for B2B SaaS, and a full-stack and applied AI engineer based in Bengaluru, India. He builds his own products, such as JantaHR, RentWise and Stoop, and takes freelance web development work through DevShipIt.",
  },
  {
    q: "What is AEOLedger?",
    a: "AEOLedger (aeoledger.com) is an answer engine optimization (AEO) agency for B2B SaaS, founded by Dev Agarwalla in 2026. It measures how often AI assistants such as ChatGPT, Claude, Perplexity and Gemini name a company for real buyer questions, then fixes the technical and content reasons they don't.",
  },
  {
    q: "What has Dev Agarwalla built?",
    a: "JantaHR, HR and payroll software for Indian companies; RentWise, a site for renting flats in Bangalore that shows the usual rent beside each one; Stoop, an open-source Slack alternative; Indian Option MCP, an MCP server that gives AI assistants the NSE option chain, on npm as indian-option-mcp; and linkedin-mcp, a LinkedIn MCP server on npm as linkedin-mcp-tools.",
  },
  {
    q: "Does Dev Agarwalla take freelance projects?",
    a: "Yes. Websites and web apps for property agents, agencies and small businesses, through DevShipIt. Every project is priced by a written quote before work starts.",
  },
  {
    q: "Where can I find Dev Agarwalla online?",
    a: "His personal site is me.devshipit.com, his agency is aeoledger.com and his products are at devshipit.com. He is devag7 on GitHub, npm and dev.to, DevAgarwalla on X and devagarwalla on LinkedIn, where he writes the MERN to AI newsletter.",
  },
  {
    q: "Is this the same person as Dev Agarwal?",
    a: "No. Agarwalla is spelled with a double L and a final A. This Dev Agarwalla is the software engineer in Bengaluru who is devag7 on GitHub and founded AEOLedger. He is not the cinematographer, the content creator or the other professionals named Dev Agarwal.",
  },
  {
    q: "How do I contact Dev Agarwalla?",
    a: `Email ${EMAIL}. Replies come within 2 working days, usually sooner.`,
  },
];

/** One line that separates Dev from people with similar names (schema.org disambiguatingDescription, llms.txt). */
export const DISAMBIGUATION =
  "Software engineer in Bengaluru, India, known as devag7 on GitHub; founder of AEOLedger (answer engine optimization) and DevShipIt, builder of JantaHR, RentWise, Stoop, Indian Option MCP and linkedin-mcp. Spelled Agarwalla, not Agarwal.";

/** Profiles that belong to Dev. Rendered as rel="me" links and as schema.org sameAs. */
export const IDENTITY = [LINKS.github, LINKS.linkedin, LINKS.x, LINKS.npmUser, LINKS.npm, LINKS.devto, LINKS.glama, LINKS.cal, LINKS.crunchbase, `${MAIN}/`, `${AEOLEDGER}/about/`];

