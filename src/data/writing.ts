import type { Article, ContentBlock } from "./content";

// Notes and articles live at /writing and /writing/[slug].
// These are original pieces written for this site; edit or delete freely.

export const articles: Article[] = [
  {
    slug: "building-this-portfolio",
    title: "How I built this portfolio with Next.js 16",
    accent: "portfolio",
    description:
      "A tour of the design system, component architecture and small details that make this site fast, accessible and easy to update.",
    date: "2026-12-30",
    tags: ["Next.js", "React", "Tailwind CSS", "Portfolio"],
    sections: [
      {
        id: "start-with-content",
        title: "Start with the content",
        blocks: [
          {
            type: "paragraph",
            text: "The most useful decision I made was to keep nearly all of the site's copy in typed data files before building any sections. Profile details, projects, services, packages, process steps, FAQs, experience, education and certifications live in `src/data/portfolio.ts`. Case studies and articles each get their own file, and every section simply maps over the data it needs.",
          },
          {
            type: "paragraph",
            text: "That makes updates boring in the best way: changing a job title or adding a certification happens in one place, and the home page, résumé, command palette, terminal and structured data all update together. It also forces the content model to be honest — if a credential needs a verification link, the type says so.",
          },
        ],
      },
      {
        id: "design-tokens",
        title: "Design tokens instead of one-off colours",
        blocks: [
          {
            type: "paragraph",
            text: "The theme is a small set of CSS custom properties in `globals.css`. `:root` holds the dark palette — near-black surfaces, off-white ink and a lime accent — and `html.light` overrides the same variables for the light theme. Tailwind's `@theme inline` maps them to utility classes like `bg-background` and `text-muted`, so components never hardcode a colour except for the always-dark terminal and code panels.",
          },
          {
            type: "paragraph",
            text: "A tiny inline script in the root layout reads the saved preference before first paint, which avoids a flash of the wrong theme. Everything else is just a class on `<html>`.",
          },
          {
            type: "code",
            language: "css",
            code: `:root {
  --background: #07080a;
  --accent: #c8f56a;
}

html.light {
  --background: #f2ecdf;
  --accent: #4f6414;
}`,
          },
        ],
      },
      {
        id: "server-first",
        title: "Server first, client where it counts",
        blocks: [
          {
            type: "paragraph",
            text: "This is a Next.js 16 App Router project with React 19. Most sections are server components: Hero, Projects list shell, Services, Packages, Process and FAQ, About, Certifications, Writing cards and the footer ship as HTML with almost no JavaScript. Only the pieces that genuinely need state are client components — the command palette, terminal, scrollspy navigation, project filter, theme toggle, timeline scrubber and the GitHub stats fallback.",
          },
          {
            type: "paragraph",
            text: "The GitHub section is a good example of the split. The server fetches the profile, recent repositories and contribution calendar inside a cached function using `\"use cache\"` and `cacheLife(\"hours\")`, so the page arrives complete with no loading skeleton. If that server request fails, the client component can retry from the browser and shows a friendly error card instead of an empty box.",
          },
          {
            type: "code",
            language: "ts",
            code: `export async function getGitHubData(username: string) {
  "use cache";
  cacheLife("hours");

  const [userResponse, contributionsResponse, reposResponse] =
    await Promise.all([
      fetch(\`https://api.github.com/users/\${username}\`),
      fetch(\`https://github-contributions-api.jogruber.de/v4/\${username}?y=last\`),
      fetch(\`https://api.github.com/users/\${username}/repos?per_page=100&sort=pushed\`),
    ]);

  // ...parse and return typed data
}`,
          },
        ],
      },
      {
        id: "motion",
        title: "Motion with an off switch",
        blocks: [
          {
            type: "paragraph",
            text: "The site uses a handful of effects: scroll reveals, a magnetic pull on primary buttons, a spotlight on project cards, a scroll-linked timeline and a typewriter in the hero. They add personality, but none of them should be required to read the page.",
          },
          {
            type: "list",
            items: [
              "CSS transitions and animations are disabled under `prefers-reduced-motion: reduce`.",
              "The reveal wrapper renders visible immediately when the visitor prefers reduced motion.",
              "Smooth scrolling checks `matchMedia` before scrolling, so jumps stay instant when requested.",
              "Pointer-only effects such as the cursor glow are hidden on touch devices.",
            ],
          },
        ],
      },
      {
        id: "product-details",
        title: "The details that feel like product",
        blocks: [
          {
            type: "paragraph",
            text: "Beyond the main sections, a few extra pieces make the site feel considered:",
          },
          {
            type: "list",
            items: [
              "A command palette (Ctrl / ⌘ + K) for jumping to sections, opening profiles and copying the email address.",
              "A working terminal easter egg with help, projects, certifications, packages, writing, theme and sudo hire-me.",
              "A résumé page at `/resume` that prints to a two-page A4 PDF with clickable verification links, generated by a headless Chrome script.",
              "Social cards rendered at build time with `next/og` for the home page, résumé, case studies and articles.",
            ],
          },
          {
            type: "callout",
            title: "Keep the content honest",
            text: "Placeholder testimonials, invented metrics and dead project links cost more trust than they add polish. If something isn't ready yet, it's better to leave it out or say so clearly than to fill the gap with something that isn't true.",
          },
        ],
      },
      {
        id: "next",
        title: "What I'd improve next",
        blocks: [
          {
            type: "paragraph",
            text: "The code is public on GitHub and ready to deploy. The next round of work is less about new effects and more about the fundamentals: a live domain, a real contact-form backend, genuine testimonials, analytics to see which projects people actually open, and a fresh round of real project work to add to the grid.",
          },
        ],
      },
    ],
  },
  {
    slug: "figma-to-nextjs-checklist",
    title: "Figma to Next.js: the handoff checklist I use",
    accent: "handoff",
    description:
      "The small checks that stop a design from drifting during implementation — from spacing tokens to focus states and real-world QA.",
    date: "2026-12-30",
    tags: ["Figma", "Next.js", "Workflow", "UI"],
    sections: [
      {
        id: "before-code",
        title: "Before writing any component",
        blocks: [
          {
            type: "paragraph",
            text: "It's tempting to open a Figma file and start building the hero immediately. I've learned to spend the first pass reading the whole design instead. The goal is to understand the system before reproducing individual screens.",
          },
          {
            type: "list",
            items: [
              "Identify the desktop and mobile frames, plus any tablet in between.",
              "Note the container width, grid and spacing steps the designer actually used.",
              "List every text style and colour token, and check whether they match a scale.",
              "Export or locate every asset — logos, photos, icons, illustrations — at the right resolution.",
              "Find the states that aren't shown: hover, focus, disabled, loading, empty and error.",
            ],
          },
        ],
      },
      {
        id: "tokens-first",
        title: "Translate tokens before building sections",
        blocks: [
          {
            type: "paragraph",
            text: "Once the tokens exist as CSS variables or Tailwind theme values, every component gets easier to build and the result is consistent by default. If a measurement doesn't fit the spacing scale, it usually means the design has a one-off value that's worth confirming rather than guessing.",
          },
          {
            type: "code",
            language: "css",
            code: `@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-line: var(--line);
  --color-accent: var(--accent);
}`,
          },
        ],
      },
      {
        id: "skeleton",
        title: "Build the skeleton with real content",
        blocks: [
          {
            type: "paragraph",
            text: "Structure comes before polish. I start with semantic landmarks — header, main, section, article — and get the responsive flow working with real copy. Long headings, long names and the longest list item are what break layouts; lorem ipsum hides those problems.",
          },
          {
            type: "list",
            items: [
              "Use grid and flex for layout, not absolute positioning, except for decorative elements.",
              "Let text wrap naturally; avoid fixed heights on cards and sections.",
              "Size type and spacing with fluid values where it helps, and check the awkward widths around 768px and 1024px.",
              "Keep one H1 per page and a sensible heading order.",
            ],
          },
        ],
      },
      {
        id: "states",
        title: "States are part of the design",
        blocks: [
          {
            type: "paragraph",
            text: "A designer rarely shows every state, but users will find all of them. Buttons need hover, active and visible keyboard focus styles. Forms need validation messages tied to their fields with `aria-describedby`. Lists and data sections need a plan for loading, empty and error.",
          },
          {
            type: "callout",
            title: "Keyboard pass",
            text: "Tab through the whole page before calling it done. Focus should be visible on every control, the order should match the visual order, and nothing should trap focus except a deliberate modal.",
          },
        ],
      },
      {
        id: "qa",
        title: "QA on real viewports",
        blocks: [
          {
            type: "paragraph",
            text: "Before handing a build over, I check it at a few widths — 360px and 390px for phones, 768px for tablets, and 1280px or wider for desktop — with the browser's device toolbar and a quick console check.",
          },
          {
            type: "code",
            language: "js",
            code: `// Paste in the console: 0 means nothing is overflowing sideways
document.documentElement.scrollWidth - window.innerWidth`,
          },
          {
            type: "list",
            items: [
              "Check horizontal overflow at each width, including long words, code blocks and tables.",
              "Zoom the browser to 200% and make sure content is still usable.",
              "Run a Lighthouse pass on the production build rather than the dev server.",
              "Test the primary flow end to end — navigation, forms, links and the mobile menu if there is one.",
            ],
          },
        ],
      },
      {
        id: "handover",
        title: "Handover notes",
        blocks: [
          {
            type: "paragraph",
            text: "A clean handoff is part of the work. I include a short README with where the content lives, how to run and deploy the project, which environment variables are needed and what was intentionally left out. The next person — or future me — should be able to update copy without reverse-engineering the components.",
          },
        ],
      },
    ],
  },
  {
    slug: "react-state-checklist",
    title: "Five questions I ask before adding state to a React app",
    accent: "state",
    description:
      "Local state, URL state, server state or a store — a quick checklist for picking the simplest tool that works.",
    date: "2026-12-30",
    tags: ["React", "Redux", "Next.js", "Architecture"],
    sections: [
      {
        id: "one-component",
        title: "1. Can this state live in one component?",
        blocks: [
          {
            type: "paragraph",
            text: "Most state belongs close to where it's used. A filter tab, an open menu, a draft input — these are local concerns. On this portfolio, the project filter in `Projects.tsx` is a single `useState` value, and the visible list is derived from it. No store, no context, no persistence.",
          },
          {
            type: "paragraph",
            text: "Keeping state local makes it obvious what can change a view, and it deletes itself when the component unmounts.",
          },
        ],
      },
      {
        id: "url",
        title: "2. Should the URL own it?",
        blocks: [
          {
            type: "paragraph",
            text: "If a visitor would want to share, bookmark or reload the view and get the same result, the URL is often the right home for that state. Filters, search queries, tabs and pagination are common examples. Search params also survive refreshes for free.",
          },
          {
            type: "paragraph",
            text: "The trade-off is that URL state is visible and public, so it needs sensible defaults and shouldn't hold anything sensitive or noisy like keystrokes.",
          },
        ],
      },
      {
        id: "server-state",
        title: "3. Is it really server state?",
        blocks: [
          {
            type: "paragraph",
            text: "Data that comes from an API — profiles, products, posts — isn't owned by the client at all. Treating it as plain client state usually leads to duplicated loading flags, stale copies and effect chains. In Next.js I prefer fetching on the server and caching there; in a single-page React app, a data-fetching library or a small custom hook handles caching and retries.",
          },
          {
            type: "paragraph",
            text: "The question to ask: is this value something the UI owns, or a copy of something the server owns? If it's the latter, keep the server as the source of truth.",
          },
        ],
      },
      {
        id: "shared",
        title: "4. Is it shared across distant branches?",
        blocks: [
          {
            type: "paragraph",
            text: "Some state genuinely spans the app. In Lyrikss, the search query, results and selected track are used by several components, so Redux kept them in one predictable store. In Boat Headphones, the cart has to stay consistent across the product listing, detail pages and cart view — another natural fit for a store.",
          },
          {
            type: "paragraph",
            text: "When I do reach for a store, I keep it small: only shared state goes in, components derive what they need from it, and form inputs stay local until submission.",
          },
        ],
      },
      {
        id: "simplest",
        title: "5. What's the simplest way to reset and test it?",
        blocks: [
          {
            type: "paragraph",
            text: "Before adding a piece of state, I ask how it gets reset and how I'd test it. State derived during render doesn't need syncing. A key prop can reset a whole subtree. A pure reducer is easy to test without rendering anything.",
          },
          {
            type: "code",
            language: "tsx",
            code: `// Derived during render — nothing extra to keep in sync
const visible =
  filter === "All"
    ? projects
    : projects.filter((project) => project.filters.includes(filter));`,
          },
          {
            type: "callout",
            title: "The rule of thumb",
            text: "Start local. Lift it when two siblings need it. Put it in the URL when it should be shareable. Leave server data on the server. Reach for a store only when ownership spans distant parts of the app.",
          },
        ],
      },
    ],
  },
];

export type { ContentBlock };

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
