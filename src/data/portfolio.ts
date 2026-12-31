// ---------------------------------------------------------------------------
// All of the content on this site lives in this file.
// Edit it to update the portfolio — no component changes needed.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Ajay Dalvi",
  fullName: "Ajay Uttam Dalvi",
  shortName: "Ajay",
  initials: "AD",
  role: "Front-End Developer",
  // Roles cycled by the typewriter in the hero. The first one is shown statically
  // for reduced-motion users and before the animation starts.
  roles: [
    "Front-End Developer",
    "React.js Developer",
    "Next.js Developer",
    "UI Engineer",
  ],
  location: "Satara, Maharashtra, India",
  // Used by the live GitHub activity section (GitHub REST API + contribution calendar).
  githubUsername: "dalvi-ajay",
  email: "ajjudalvi7@gmail.com",
  phone: "+918805400969",
  phoneDisplay: "+91 88054 00969",
  phoneAlt: "+919284580696",
  phoneAltDisplay: "+91 92845 80696",
  // WhatsApp number in international format without "+" or spaces.
  // Set to "" to hide every WhatsApp link on the site.
  whatsapp: "918805400969",
  address: {
    street: "At.post-Nidhal, Tel-Khatav, Dist-Satara",
    locality: "Nidhal, Satara",
    region: "Maharashtra",
    postalCode: "415023",
    country: "IN",
  },
  availability: "Open to full-time roles & freelance projects",
  headline: "I build fast, responsive websites that feel effortless.",
  intro:
    "I'm a Front-End Developer with 2+ years of experience turning designs into responsive, high-performance websites and web apps. I work with React.js, Next.js, Redux, JavaScript and Tailwind CSS, and I care about the details that make an interface fast, accessible and a joy to use.",
  // Résumé PDF (generated from /resume with `npm run resume`) — set to "#" to hide résumé links.
  resumeUrl: "/resume.pdf",
  // "Book a call" button in Contact, the command palette, and the terminal.
  // Set to a Cal.com / Calendly link to enable it, or "#" to hide it (Contact then shows a Call button instead).
  bookingUrl: "#",
  socials: [
    { label: "GitHub", url: "https://github.com/dalvi-ajay", icon: "github" as const },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ajay-dalvi-77a50412a/",
      icon: "linkedin" as const,
    },
    { label: "Twitter", url: "https://twitter.com/ajjudalvi007", icon: "twitter" as const },
    {
      label: "Instagram",
      url: "https://www.instagram.com/mh11_ajju_007/",
      icon: "instagram" as const,
    },
    {
      label: "Facebook",
      url: "https://www.facebook.com/ajay.dalvi.944",
      icon: "facebook" as const,
    },
    { label: "Email", url: "mailto:ajjudalvi7@gmail.com", icon: "mail" as const },
  ],
};

export const about = [
  "I'm Ajay Uttam Dalvi, a Front-End Developer from Nidhal, Satara (Maharashtra), currently working at Starlink Technology. Over the last 2+ years I've helped startups, agencies and 50+ happy clients turn their ideas and designs into polished, responsive websites.",
  "My core stack is React.js, Next.js, Redux, JavaScript, HTML, CSS and Tailwind CSS. Whether it's a landing page, a Figma-to-code build, a template integration or an e-commerce storefront, I focus on clean markup, smooth interactions and pages that load fast on every screen.",
  "When I'm not coding, I'm usually exploring new UI patterns, trying out the latest developer tools or building another side project to learn something new.",
];

export const stats = [
  { value: "2+", label: "Years of experience" },
  { value: "50+", label: "Happy clients" },
  { value: "7", label: "Featured projects" },
  { value: "100%", label: "Curiosity" },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    title: "Design & Integration",
    items: [
      "Figma Design",
      "UI Design",
      "Template Integration",
      "Responsive Design",
      "Web Development",
    ],
  },
  {
    title: "Tools & Services",
    items: [
      "Vercel",
      "Netlify",
      "GitHub",
      "VS Code",
      "Stack Overflow",
      "RapidAPI",
      "Stripe",
    ],
  },
];

export const marqueeSkills = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Tailwind CSS",
  "Redux",
  "Vite",
  "HTML5",
  "CSS",
  "Figma",
  "Stripe",
];

export type Service = {
  icon: "code" | "palette" | "server" | "gauge" | "layers";
  title: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    icon: "code",
    title: "Web App Design",
    description:
      "Fast, interactive web applications built with React.js, Next.js and Redux — from the first screen to production.",
    points: ["React.js & Next.js", "Redux state management", "Reusable components"],
  },
  {
    icon: "gauge",
    title: "Responsive Website Design",
    description:
      "Websites that look sharp and work flawlessly on every screen — mobile, tablet and desktop.",
    points: ["Mobile-first layouts", "Cross-browser tested", "Fast-loading pages"],
  },
  {
    icon: "layers",
    title: "Template Integration",
    description:
      "Have a template or design ready? I'll turn it into a complete, production-ready website with clean code.",
    points: ["HTML / CSS / JS integration", "Landing pages", "API & content wiring"],
  },
  {
    icon: "palette",
    title: "Figma Design",
    description:
      "Clean, modern UI design in Figma — from wireframes and design systems to polished, developer-friendly handoff.",
    points: ["Wireframes & prototypes", "Design systems", "Figma to code"],
  },
];

/** Pre-filled WhatsApp chat link built from profile.whatsapp (or "#" when unset). */
export const whatsappUrl = profile.whatsapp
  ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
      "Hi Ajay, I'd like to discuss a project."
    )}`
  : "#";

/** Plain wa.me link without a pre-filled message (used in the terminal). */
export const whatsappPlainUrl = profile.whatsapp
  ? `https://wa.me/${profile.whatsapp}`
  : "#";

export type Package = {
  icon: Service["icon"];
  name: string;
  tagline: string;
  /** Pricing label. Edit to e.g. "From ₹15,000" once you have rates. */
  price: string;
  billing: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
};

// Freelance starting points. Prices are intentionally "Custom quote" —
// update `price` / `billing` with real numbers only when you're ready to
// publish them.
export const packages: Package[] = [
  {
    icon: "gauge",
    name: "Landing Page",
    tagline: "One page, built to convert.",
    price: "Custom quote",
    billing: "Scope & timeline agreed up front",
    description:
      "A focused, fast landing page for a product, service or campaign — designed and built to turn visitors into enquiries.",
    features: [
      "Figma-to-code or a fresh page design",
      "Mobile-first responsive build",
      "Contact form or enquiry CTA wiring",
      "On-page SEO and performance pass",
      "Deploy and handover walkthrough",
    ],
  },
  {
    icon: "layers",
    name: "Business Website",
    tagline: "A complete site for your brand.",
    price: "Custom quote",
    billing: "Milestone-based, scoped per project",
    highlighted: true,
    badge: "End-to-end",
    description:
      "A multi-page website that gives visitors everything they need to trust your business and get in touch.",
    features: [
      "Multi-page structure and navigation",
      "Reusable components and design system",
      "Responsive layouts for every section",
      "SEO metadata, sitemap and social cards",
      "Clean, documented handover",
    ],
  },
  {
    icon: "code",
    name: "Web App Front End",
    tagline: "Interactive product UI, built properly.",
    price: "Custom quote",
    billing: "Scoped per feature or milestone",
    description:
      "A React.js or Next.js front end for your product — working from your Figma file or an idea in progress and wired to your API.",
    features: [
      "React.js / Next.js component architecture",
      "State management with Redux or React state",
      "REST API integration and error states",
      "Accessibility and reduced-motion support",
      "Production build, deploy and source handover",
    ],
  },
];

export type ProcessStep = {
  title: string;
  description: string;
  deliverables: string[];
};

// Editable default workflow — adjust the steps to match how you actually work.
export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    description:
      "We talk through your goals, audience, references and must-haves — and decide what success looks like.",
    deliverables: ["Scope & quote", "Timeline with milestones"],
  },
  {
    title: "Design",
    description:
      "Working from your Figma file or references, I map the pages, sections and key states before writing UI code.",
    deliverables: ["Page structure", "Design review or Figma screens"],
  },
  {
    title: "Build",
    description:
      "I build the front end in React.js, Next.js or clean HTML/CSS, sharing preview links as each section comes together.",
    deliverables: ["Responsive build", "Preview link for feedback"],
  },
  {
    title: "Launch",
    description:
      "We review on real devices, polish the details and ship to your domain with everything handed over cleanly.",
    deliverables: ["Cross-browser QA", "Deploy & source handover"],
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

// Editable FAQ copy — review these answers so they match your real policies
// (timelines, revision rounds, payment schedule) before publishing.
export const faqs: FaqItem[] = [
  {
    question: "Do you work with an existing Figma file or template?",
    answer:
      "Yes. Most projects start from a Figma design, a template or a reference site. I review what you have, flag anything that needs a design decision, and turn it into clean, responsive code.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on the number of pages and how much is already designed. After a short discovery chat I share a timeline with clear milestones, so you know what to expect at each step.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes — I work remotely with clients and teams across time zones, using email, WhatsApp and scheduled calls to stay in sync.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "A short brief, any designs or references you have, and the content for the first pages. If something isn't ready yet, we can plan around it in the scoping conversation.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Feedback is part of the build. I share preview links early so changes stay small, and the number of revision rounds is agreed in the scope before work starts.",
  },
  {
    question: "What about payments and handover?",
    answer:
      "Projects are split into milestone payments agreed before we start. At launch you receive the source code, the deployed build and a short walkthrough of how everything fits together.",
  },
  {
    question: "I'm hiring for a full-time role. Can I see your résumé?",
    answer:
      "Absolutely — download the PDF résumé from this page, or email me for the full CV. I'm open to front-end roles using React.js, Next.js and Tailwind CSS.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
};

// No client testimonials yet — the section, nav/palette links and terminal
// section listing are hidden automatically while this array is empty.
// Add real quotes here and they will show up across the site.
export const testimonials: Testimonial[] = [];

export type Project = {
  title: string;
  category: string;
  /** Filter tabs this project belongs to (see `FILTERS` in Projects.tsx). */
  filters: string[];
  description: string;
  tags: string[];
  liveUrl: string;
  sourceUrl: string;
  /** 16:10 screenshot in public/projects/ */
  image: string;
  /** Slug of a detailed case study in src/data/case-studies.ts (/work/[slug]). */
  caseStudy?: string;
};

export const projects: Project[] = [
  {
    title: "This Portfolio",
    category: "Web App · Portfolio",
    filters: ["Web App"],
    description:
      "The site you're reading — an editorial portfolio with a dark studio theme and a paper light edition, built with Next.js 16, React 19 and Tailwind CSS v4. Command palette, terminal, annotated case studies, Design/Dev inspect mode and a résumé PDF pipeline.",
    tags: ["Next.js", "React 19", "Tailwind CSS v4", "TypeScript"],
    // Live deployment comes next; the source is public on GitHub.
    liveUrl: "#",
    sourceUrl: "https://github.com/dalvi-ajay/portfolio-nextjs",
    image: "/projects/portfolio.jpg",
    caseStudy: "portfolio",
  },
  {
    title: "Lyrikss",
    category: "Web App · Music",
    filters: ["Web App"],
    description:
      "A lyrics search app built with React.js, Vite and Redux — search any song and read its lyrics, powered by the Shazam API through RapidAPI.",
    tags: ["React.js", "Vite", "Redux", "Tailwind CSS", "RapidAPI"],
    liveUrl: "https://lyriks-aj.netlify.app",
    sourceUrl: "#",
    image: "/projects/lyrikss.jpg",
    caseStudy: "lyrikss",
  },
  {
    title: "Photography Site",
    category: "Template · Portfolio",
    filters: ["Template"],
    description:
      "A clean, image-first photography portfolio template with a full-screen intro, gallery sections and smooth navigation, built with HTML, CSS and jQuery.",
    tags: ["HTML", "CSS", "jQuery", "Responsive"],
    liveUrl: "https://photography-ajay.netlify.app/",
    sourceUrl: "https://github.com/dalvi-ajay/photography",
    image: "/projects/photography.jpg",
  },
  {
    title: "University Site",
    category: "Template · Education",
    filters: ["Template"],
    description:
      "A multi-page university website template covering courses, campus life, facilities and blog pages with a modern, responsive layout.",
    tags: ["HTML", "CSS", "Responsive"],
    liveUrl: "https://university-ajay.netlify.app/",
    sourceUrl: "https://github.com/dalvi-ajay/University-Site",
    image: "/projects/university.jpg",
  },
  {
    title: "Metaversus",
    category: "Web App · Landing Page",
    filters: ["Web App"],
    description:
      "A modern metaverse landing page with a bold hero, scroll and layout animations and a fully responsive build using Next.js and Tailwind CSS.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://metaverse-gray.vercel.app/",
    sourceUrl: "#",
    image: "/projects/metaversus.jpg",
  },
  {
    title: "Boat Headphones",
    category: "E-commerce · Storefront",
    filters: ["E-commerce"],
    description:
      "A headphones e-commerce storefront demo with product listings, product detail pages and a shopping cart flow, built with React.js, Redux and Tailwind CSS.",
    tags: ["React.js", "Redux", "Tailwind CSS", "E-commerce"],
    // The original Vercel deployment currently returns a 500 error, so the
    // live link is hidden until it is redeployed. Set liveUrl to re-enable it.
    liveUrl: "#",
    sourceUrl: "#",
    image: "/projects/boat-headphones.jpg",
    caseStudy: "boat-headphones",
  },
  {
    title: "Snake Game",
    category: "Game · Vanilla JS",
    filters: ["Game"],
    description:
      "A classic Snake game reimagined with a fun theme — “SnakeMania: Ek Gaming Katha” — built from scratch with vanilla JavaScript, HTML and CSS.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://snake-game-1-0.vercel.app/",
    sourceUrl: "#",
    image: "/projects/snake-game.jpg",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Front-End Developer",
    company: "Starlink Technology",
    period: "2020 — Present",
    description:
      "Building responsive, high-performance web interfaces for clients — turning designs and ideas into production-ready websites.",
    highlights: [
      "Developed responsive websites and web apps with React.js, Next.js, Redux and Tailwind CSS",
      "Converted Figma designs and templates into pixel-perfect, cross-browser interfaces",
      "Worked with designers and backend teams to ship features on schedule",
    ],
    tags: ["React.js", "Next.js", "Redux", "Tailwind CSS", "JavaScript"],
  },
];

export type EducationItem = {
  qualification: string;
  institution: string;
  university: string;
  period: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    qualification: "MCA — Masters in Computer Application",
    institution: "Pratibha Institute of Business Management, Chinchwad",
    university: "Savitribai Phule Pune University",
    period: "2020 — 2021",
    score: "67.48%",
  },
  {
    qualification: "BCA — Bachelor of Computer Applications",
    institution: "Dahiwadi College, Dahiwadi",
    university: "Shivaji University, Kolhapur",
    period: "2017 — 2018",
    score: "62.70%",
  },
  {
    qualification: "HSC — Higher Secondary Certificate",
    institution: "Mahatma Gandhi Junior College, Dahiwadi",
    university: "Shivaji University, Kolhapur",
    period: "2014 — 2015",
    score: "59.40%",
  },
  {
    qualification: "SSC — Secondary School Certificate",
    institution: "Hanuman Vidhyalaya, Nidhal",
    university: "Shivaji University, Kolhapur",
    period: "2011 — 2012",
    score: "73.65%",
  },
];

export type CertificationItem = {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  /** Public verification link ("See credential" on LinkedIn). */
  url: string;
};

// Sourced from LinkedIn → Licenses & certifications.
export const certifications: CertificationItem[] = [
  {
    title: "Claude Academy: Claude Code in action",
    issuer: "Anthropic",
    issued: "Dec 2026",
    credentialId: "ffcaf080c5cc7c283b6c55122ab2ba3e",
    url: "https://academy.claude.com/verify/ffcaf080c5cc7c283b6c55122ab2ba3e",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google",
    issued: "Dec 2026",
    credentialId: "30316877",
    url: "https://www.skills.google/public_profiles/52dbaa6c-2718-4871-8215-493961e6ea00/badges/30316877",
  },
  {
    title: "Introduction to generative AI and agents",
    issuer: "Microsoft",
    issued: "Dec 2026",
    url: "https://learn.microsoft.com/api/achievements/share/en-us/AjayDalvi-1653/WQRJDZ5N",
  },
  {
    title: "AI Tools Workshop Certificate",
    issuer: "House of #EdTech Podcast",
    issued: "Nov 2026",
    expires: "Feb 2030",
    credentialId: "a092cd71-6c95-4d9d-9dfb-20dd6e22bad0",
    url: "https://app.aicareeraccelerator.in/certificate/BkRPnQ420zz-kAU",
  },
  {
    title: "AI Foundations",
    issuer: "OpenAI",
    issued: "Dec 2026",
    expires: "Jun 2027",
    credentialId: "203843952",
    url: "https://oaiacademy.credential.net/4d59bf8f-d275-4eef-8481-8ebd33811800",
  },
];
