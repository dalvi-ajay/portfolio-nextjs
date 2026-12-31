import type { CaseStudy } from "./content";

// Case studies live at /work/[slug].
// Keep every claim here grounded in what was actually built — no invented
// metrics, dates or client names.

export const caseStudies: CaseStudy[] = [
  {
    slug: "portfolio",
    projectTitle: "This Portfolio",
    eyebrow: "Case study · Portfolio",
    headline:
      "A portfolio that shows how I build, not just what I've built.",
    summary:
      "How I designed and built this site with Next.js 16, React 19 and Tailwind CSS v4 — including a working terminal, a command palette, generated social cards and a résumé PDF pipeline.",
    role: "Design & front-end development",
    status:
      "Source code is public on GitHub. Live deployment and a custom domain are the next step.",
    sections: [
      {
        id: "brief",
        title: "The brief",
        blocks: [
          {
            type: "paragraph",
            text: "My previous portfolio was a static HTML site that no longer reflected the work I do today. I wanted one place that speaks to two audiences at once: recruiters and hiring managers looking for a front-end developer, and freelance clients looking for someone who can take a design from Figma to a fast, polished website.",
          },
          {
            type: "paragraph",
            text: "That set a few ground rules before I wrote any UI code:",
          },
          {
            type: "list",
            items: [
              "Every project, certification and skill had to be real and easy to verify.",
              "The site itself should be proof of the craft — fast, responsive, keyboard-friendly and accessible.",
              "Updating content should mean editing data, not hunting through JSX.",
              "It should feel distinctive without getting in the way of the work.",
            ],
          },
        ],
      },
      {
        id: "design",
        title: "Design direction",
        blocks: [
          {
            type: "paragraph",
            text: "The visual language is dark and editorial: near-black backgrounds, warm off-white type, a single lime accent and monospace labels. Geist and Geist Mono give it a developer-tool feel without looking like a clone of a terminal theme. A light theme is available for people who prefer it, driven by the same CSS variables so each section only has to be styled once.",
          },
          {
            type: "paragraph",
            text: "Layouts alternate between wide grids for projects and tighter reading columns for experience, certifications and writing. One rule kept the page coherent: every section has one job, and every section gets a single accent moment — whether that's a verified credential, a highlight on the timeline or the call to action at the end.",
          },
          {
            type: "callout",
            title: "Motion with an off switch",
            text: "Reveal transitions, magnetic buttons, a cursor spotlight, scroll-linked timelines and an animated hero are all disabled or simplified when the visitor prefers `prefers-reduced-motion`, and pointer-only effects are skipped on touch devices.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        blocks: [
          {
            type: "paragraph",
            text: "The site runs on Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS v4. I kept the stack deliberately small. Most sections are server components; client components are only used where there is real interaction, like the command palette, terminal, project filters, theme toggle and GitHub fallback.",
          },
          {
            type: "list",
            items: [
              "`src/data/portfolio.ts` — one typed content file for the profile, projects, services, packages, process, FAQs, experience, education and certifications.",
              "`src/data/case-studies.ts` and `src/data/writing.ts` — longer-form content for case studies and notes.",
              "`src/components` — presentational sections and small interactive islands, with inline SVG icons instead of an icon dependency.",
              "`src/lib` — site URL, theme helpers, cached GitHub fetching and a shared social-card renderer built on `next/og`.",
            ],
          },
          {
            type: "code",
            language: "ts",
            code: `// src/lib/github.ts — fetched once per cache window, not per visitor
export async function getGitHubData(username: string) {
  "use cache";
  cacheLife("hours");
  // ... fetch GitHub profile, recent repositories and contributions
}`,
          },
          {
            type: "paragraph",
            text: "Caching the GitHub calls for an hour means the section renders complete on the server with no loading skeleton, and the page never runs into GitHub's per-visitor rate limit. If a request does fail, the client component falls back to fetching from the browser and shows a retry card instead of breaking the page.",
          },
        ],
      },
      {
        id: "details",
        title: "Details that make it feel alive",
        blocks: [
          {
            type: "paragraph",
            text: "The interaction layer is where most of the personality lives, but each piece had to earn its place:",
          },
          {
            type: "list",
            items: [
              "A command palette (Ctrl / ⌘ + K) that jumps to sections, opens profiles, copies the email address and switches the theme.",
              "An interactive terminal (press the backtick key or use the footer link) with commands for projects, services, certifications, packages, writing, résumé and even sudo hire-me.",
              "A scrollspy navigation pill that follows the section you're reading, with the accent line on the experience timeline drawing itself as you scroll.",
              "Filterable project cards with real screenshots, subtle tilt and a spotlight that follows the cursor.",
              "Generated 1200×630 social cards for the home page, résumé, case studies and articles — all rendered from the same content as the site.",
            ],
          },
        ],
      },
      {
        id: "resume",
        title: "Shipping the résumé",
        blocks: [
          {
            type: "paragraph",
            text: "Instead of maintaining a separate document that slowly drifts out of date, `/resume` is a print-friendly page rendered from the same data as the site. A small Node script opens it in headless Chrome and prints the page to `public/resume.pdf` using the CSS page size, so margins and typography are controlled by the same stylesheet.",
          },
          {
            type: "paragraph",
            text: "Certifications were the tricky part: each credential has a verification link, and showing the full URL made the layout sprawl onto a third page. Compacting each row to title, issuer, dates and a short 'Verify credential' link kept the PDF at two pages while the links stay clickable. The résumé is regenerated with `npm run resume` whenever content changes.",
          },
        ],
      },
      {
        id: "seo",
        title: "SEO and accessibility",
        blocks: [
          {
            type: "paragraph",
            text: "Every page exports its own metadata and canonical URL. The home page ships `ProfilePage` and `Person` structured data — including `hasCredential` entries for each certification — plus `FAQPage` data for the process questions. Case studies and articles are pre-rendered with `generateStaticParams`, listed in the sitemap, and get their own Open Graph images.",
          },
          {
            type: "list",
            items: [
              "Semantic landmarks and a single H1 per page, with labelled interactive controls and visible focus styles.",
              "Colour contrast checked in both dark and light themes.",
              "No horizontal overflow down to 390px, and layouts tested at tablet and desktop widths.",
              "`prefers-reduced-motion` respected in CSS and in smooth-scroll helpers.",
              "A terminal-themed 404 page that returns a real 404 status and offers useful ways back.",
            ],
          },
        ],
      },
      {
        id: "next",
        title: "What's next",
        blocks: [
          {
            type: "paragraph",
            text: "The code is on GitHub and the build is ready to deploy. The next steps are practical rather than flashy:",
          },
          {
            type: "list",
            items: [
              "Deploy to Vercel on a custom domain and set `NEXT_PUBLIC_SITE_URL` so canonical URLs, sitemap and social cards all point to the live site.",
              "Connect the contact form to a real form backend (Formspree, Resend or an API route) so enquiries never depend on the visitor's mail client.",
              "Collect genuine client and colleague testimonials — the carousel is already built and switches on as soon as quotes are added.",
              "Revisit the older project demos and add new work as it ships.",
            ],
          },
          {
            type: "paragraph",
            text: "The source for this site is public. If you'd like to see how a particular piece works, the repository is the best place to start.",
          },
        ],
      },
    ],
  },
  {
    slug: "lyrikss",
    projectTitle: "Lyrikss",
    eyebrow: "Case study · Music web app",
    headline: "Search a song, read the lyrics — without the clutter.",
    summary:
      "A lyrics search app built with React.js, Vite and Redux, powered by the Shazam API through RapidAPI.",
    role: "Front-end development",
    status:
      "The Netlify deployment loads, but the third-party lyrics API it relies on is currently unavailable, so live searches may fail.",
    sections: [
      {
        id: "idea",
        title: "The idea",
        blocks: [
          {
            type: "paragraph",
            text: "Most lyric searches end on cluttered pages full of ads, pop-ups and unrelated links. Lyrikss is a focused alternative: one search field, a list of matching tracks, and a clean view for reading the lyrics.",
          },
          {
            type: "paragraph",
            text: "It was also a chance to build a complete front-end flow around an external API — search, loading and selection — and keep the interface calm while the data moves.",
          },
        ],
      },
      {
        id: "build",
        title: "How it's built",
        blocks: [
          {
            type: "paragraph",
            text: "The app is a single-page React application bootstrapped with Vite and styled with Tailwind CSS. Shazam's music search and lyrics endpoints are accessed through RapidAPI.",
          },
          {
            type: "list",
            items: [
              "React.js for the component structure: search bar, results and lyrics view.",
              "Vite for a fast development loop and a lightweight production build.",
              "Redux to hold the shared search state across components.",
              "Tailwind CSS for the responsive layout and typography.",
              "RapidAPI for the third-party search and lyrics data.",
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Decisions and trade-offs",
        blocks: [
          {
            type: "paragraph",
            text: "The search query, selected track and lyrics response are needed by more than one component, so a global store made sense and Redux kept that flow predictable. Vite kept the setup small, and Tailwind made it quick to iterate on the reading view.",
          },
          {
            type: "callout",
            title: "Third-party dependencies are part of the architecture",
            text: "Relying on a single RapidAPI endpoint made the app quick to build, but it also made the live demo fragile: once that endpoint becomes unavailable, search results stop loading. The lesson is to treat external APIs as replaceable — and to plan a fallback before launch, not after.",
          },
        ],
      },
      {
        id: "next",
        title: "What I'd do next",
        blocks: [
          {
            type: "list",
            items: [
              "Move API calls behind a small serverless function so the API key is never exposed in the client bundle, with short-lived caching on popular searches.",
              "Add a second data provider so a single unavailable API doesn't take the whole demo offline.",
              "Improve empty, error and loading states with a clear retry action.",
              "Deploy the API proxy and restore the live demo.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "boat-headphones",
    projectTitle: "Boat Headphones",
    eyebrow: "Case study · E-commerce storefront",
    headline: "A storefront flow for browsing, choosing and carting headphones.",
    summary:
      "An e-commerce storefront demo built with React.js, Redux and Tailwind CSS — with product listings, product detail pages and a shopping cart flow.",
    role: "Front-end development",
    status:
      "The original demo deployment currently returns a server error, so its live link is hidden until it's redeployed.",
    sections: [
      {
        id: "brief",
        title: "The brief",
        blocks: [
          {
            type: "paragraph",
            text: "Most practice projects stop at a landing page. I wanted to build the parts of an online store that actually need structure: a product listing to browse, a detail view to compare options, and a cart that stays consistent as you move between them.",
          },
          {
            type: "paragraph",
            text: "The product category was headphones — a small, visual catalogue that makes product cards and detail pages easy to evaluate.",
          },
        ],
      },
      {
        id: "build",
        title: "How it's built",
        blocks: [
          {
            type: "paragraph",
            text: "The storefront is a React.js single-page application styled with Tailwind CSS. Product listings, detail pages and the cart view share a common layout and move between views on the client.",
          },
          {
            type: "list",
            items: [
              "Product listing with cards that present each headphone's key details.",
              "Product detail pages with more information and a clear add-to-cart action.",
              "A shopping cart view for reviewing and adjusting selected items.",
              "React.js for the UI and routing between views.",
              "Redux to keep cart state in sync across the listing, detail and cart views.",
              "Tailwind CSS for responsive layouts on mobile and desktop.",
            ],
          },
        ],
      },
      {
        id: "decisions",
        title: "Decisions and trade-offs",
        blocks: [
          {
            type: "paragraph",
            text: "Cart state is the natural test of a global store: the cart icon, product pages and cart view all need the same source of truth. Redux gave that flow a single, inspectable state tree and kept components focused on rendering rather than synchronising local copies.",
          },
          {
            type: "paragraph",
            text: "Because the catalogue is static demo data, the project stays focused on front-end behaviour — product browsing and cart interactions — rather than checkout, accounts or payments.",
          },
          {
            type: "callout",
            title: "Demo status",
            text: "The original deployment is offline at the moment. Before relaunching it, I'd start with a fresh build and a working deployment so the storefront can be shared again.",
          },
        ],
      },
      {
        id: "next",
        title: "What I'd do next",
        blocks: [
          {
            type: "list",
            items: [
              "Redeploy the demo on a reliable host and add it back to the portfolio.",
              "Move the product catalogue into a real data source so new items don't require a code change.",
              "Add a checkout step and connect a payment provider such as Stripe.",
              "Persist the cart between visits and add empty, error and loading states.",
            ],
          },
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
