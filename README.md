# Personal Portfolio

A modern, responsive personal portfolio for **Ajay Dalvi** (Ajay Uttam Dalvi), Front-End Developer — built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. All content comes from his real profile, skills, live projects, experience, education, and certifications.

## Features

- **Dark / light theme toggle** with saved preference, no flash on load, and a palette command (`Toggle light / dark theme`)
- **Your portrait** featured in the About section with a glow frame and floating "Open to work" badge
- **Scroll-reveal animations** — sections and cards fade and slide in as they enter the viewport
- **Magnetic buttons** — primary CTAs lean toward the cursor (disabled for touch and reduced-motion users)
- **Services** section — Web App Design, Responsive Website Design, Template Integration, Figma Design
- **Testimonials carousel** — auto-playing, with dots, arrows, pause on hover/focus, and reduced-motion support. It is hidden automatically while `testimonials` is empty (the nav, command palette, terminal, and 404 page omit it too)
- **Working contact form** — client-side validation, optional JSON endpoint, or `mailto:` fallback
- **Animated gradient borders** — a slowly rotating accent ring around the hero code card, portrait, contact form, and GitHub card, plus a hover ring on every project card
- **Custom cursor glow** — a soft spotlight that follows the pointer and swells over interactive elements (fine pointers only)
- **Typewriter roles & live India clock** — the hero cycles through `profile.roles`, and the bottom row shows the current time in India with an "Available" indicator
- **Scrollspy navigation** — the active nav pill slides to whichever section you're reading, with `aria-current="location"`
- **Scroll-linked experience & education timeline** — work history plus MCA, BCA, HSC, and SSC entries; the accent line draws itself down the rail and lights each dot as you scroll
- **Licenses & certifications** — five credentials imported from LinkedIn (Anthropic, Google, Microsoft, House of #EdTech Podcast, OpenAI) with issued/expiry dates, credential IDs, and public verification links, plus a link to the full LinkedIn list
- **GitHub live stats** — profile, repos, followers, contributions, and a full contribution heatmap. Fetched on the server and cached for an hour (`"use cache"` + `cacheLife`), so the section renders with real data and no loading skeleton — with a browser-fetch fallback if the server request fails
- **Résumé page & PDF** — a print-friendly `/resume` page rendered from the same data (summary, experience, education, certifications, projects, toolkit), a generated `public/resume.pdf` download (`npm run resume`), and downloads linked from the hero, contact section, command palette, terminal, and 404 page
- **Contact CTAs** — email, phone call (`tel:` link), and résumé download. A "Book a call" scheduling link can be enabled with `profile.bookingUrl` (it then appears in the contact section, command palette, and terminal)
- **SEO foundation** — `metadataBase`, canonical URLs, Open Graph + Twitter cards, `sitemap.xml`, `robots.txt`, and `ProfilePage` / `Person` JSON-LD
- **Dynamic OG images** — 1200×630 social cards generated at build time with `next/og` (one for the home page, one for `/resume`)
- **Terminal-themed 404 page** — server-rendered `not-found.tsx` with links back to the home page, work, and résumé
- **Terminal easter egg** — press `` ` `` (or use the footer / command palette) to open a working mini terminal with `help`, `whoami`, `projects`, `skills`, `theme`, `open <section>`, `sudo hire-me`, and more
- **Project filter tabs** — filter live work by All / Web App / Template / E-commerce / Game, with animated card transitions and live counts
- Hero with an interactive particle constellation, animated code card, and scrolling skills marquee
- Featured projects grid with real project screenshots, 3D tilt, and a cursor-following spotlight
- Animated stat counters that count up when scrolled into view
- **Command palette** (`Ctrl+K` / `⌘K`) for quick navigation, social links (built from `profile.socials`), call/booking, résumé download, theme switching, "open terminal", and "copy email"
- Scroll progress bar with glowing accent gradient
- About section with stats, toolkit, and portrait
- Experience & education timeline
- Fully responsive down to 390px, respects `prefers-reduced-motion`

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+K` / `⌘K` | Open or close the command palette |
| `↑` / `↓` | Move through results |
| `Enter` | Run the selected command |
| `Esc` | Close the command palette |
| `` ` `` | Open the terminal (ignored while typing in an input) |
| `Esc` | Close the terminal |
| `↑` / `↓` | Browse terminal command history |
| `Tab` | Complete a terminal command name |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> On Windows, if PowerShell blocks `npm` with a script-execution error, use `npm.cmd run dev` instead.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the project with ESLint |
| `npm run resume` | Regenerate `public/resume.pdf` from the running `/resume` page (uses headless Chrome/Edge) |

## Customizing your content

Everything on the page is driven by one file:

**`src/data/portfolio.ts`**

Edit it to update:

- `profile` — name, full legal name, role, location, email, phone numbers, postal address, availability, headline, intro, résumé and booking URLs, and social links (GitHub, LinkedIn, Twitter, Instagram, Facebook, email)
  - `profile.roles` — the list the hero typewriter cycles through (the first one is shown immediately and stays as the static fallback for reduced-motion users)
  - `profile.githubUsername` — the GitHub handle used by the live stats widget (currently `dalvi-ajay`)
  - `profile.resumeUrl` — the PDF résumé (default `/resume.pdf`); set to `"#"` to hide every résumé link
  - `profile.bookingUrl` — a Cal.com / Calendly link shown as **Book a call** in Contact, the command palette, and the terminal. Set to `"#"` (default) to hide it — Contact then shows a phone **Call** button using `profile.phone` instead
- `about` — paragraphs for the About section
- `stats` — quick numbers under About
- `skillGroups` — chips shown in the "My toolkit" card
- `marqueeSkills` — skills in the scrolling strip under the hero
- `projects` — six live projects: title, category, `filters` (e.g. `["Web App"]`), description, tags, `liveUrl` / `sourceUrl` (leave as `"#"` to hide a link), and `image` (a 16:10 screenshot in `public/projects/`). The filter tabs themselves are the `FILTERS` list in `src/components/Projects.tsx`
- `services` — service cards (icon: `"code"`, `"palette"`, `"server"`, `"gauge"`, or `"layers"`)
- `testimonials` — real client quotes for the carousel. Currently empty (`[]`), so the section and all its links are hidden; add entries to turn it on
- `experience` — work history shown first in the timeline
- `education` — MCA, BCA, HSC, and SSC entries shown after experience in the timeline and in the résumé's Education section
- `certifications` — licenses & certifications (title, issuer, `issued`, optional `expires` and `credentialId`, and the public `url` used for "Verify credential"). They power the Certifications section, the résumé, the command palette, the terminal (`certifications` / `certs`), and the JSON-LD `hasCredential` list

### GitHub stats

The **Building in public** section is rendered on the server: `src/lib/github.ts` fetches your public GitHub profile and contribution calendar inside a cached function (`"use cache"` + `cacheLife("hours")`), so every visitor gets fully rendered stats with no loading skeleton and GitHub is only called about once an hour instead of once per visitor:

- `https://api.github.com/users/<githubUsername>`
- `https://github-contributions-api.jogruber.de/v4/<githubUsername>?y=last`

If the server request fails (or the build is offline), the section still builds — the client component falls back to fetching the same endpoints from the browser and shows a friendly error card with a retry button. Make sure `profile.githubUsername` points at your real account; an account with no public activity will show zeros.

### Résumé page & PDF

`/resume` is a print-friendly résumé rendered from `src/data/portfolio.ts` (summary, experience, education, certifications, selected projects, toolkit, highlights, and services) — on a white "paper" sheet regardless of the site theme, with a toolbar for **Back to portfolio**, **Print**, and **Download PDF**. The toolbar and ambient background are hidden in print, and the PDF is sized to A4. Note: the live site's "Download CV" link pointed to a missing local file, so `public/resume.pdf` is generated from this page and should be regenerated whenever content changes.

`public/resume.pdf` is generated from that live page with headless Chrome:

1. Make sure the site is running (`npm run dev`, or `npm run build` then `npm run start`)
2. Run `npm run resume` — it prints `http://localhost:3000/resume` to `public/resume.pdf` using the `scripts/generate-resume.mjs` script
3. Re-run it whenever you change your content

Optional env vars: `RESUME_URL` (page to print), `RESUME_OUT` (output path), `CHROME_PATH` (browser executable, auto-detected on Windows/macOS/Linux).

To hide all résumé links instead, set `profile.resumeUrl: "#"` (the `/resume` page and sitemap entry stay available at their URLs).

### SEO, sharing & the 404 page

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to your real domain (no trailing slash) before deploying — it drives canonical URLs, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD. It is baked in at build time, so rebuild after changing it; without it, the site falls back to `https://ajaydalvi.dev` (`src/lib/site.ts`).

- **Metadata** lives in `src/app/layout.tsx` (`metadataBase`, title template, Open Graph, Twitter card, robots) plus per-page `metadata` exports in `src/app/page.tsx` (canonical `/`, JSON-LD) and `src/app/resume/page.tsx` (canonical `/resume`)
- **Structured data** — `ProfilePage` wrapping a `Person` (name, alternate name, role, email, phone, postal address, employer, universities, certifications via `hasCredential`, skills, and social profiles) is injected from `src/app/page.tsx`; update it if your details differ
- **Social cards** — `src/app/opengraph-image.tsx` and `src/app/resume/opengraph-image.tsx` render 1200×630 PNGs at build time with `next/og` using the shared card in `src/lib/og.tsx`. Change your name, headline, or `NEXT_PUBLIC_SITE_URL` and they follow automatically
- **`/sitemap.xml`** lists `/` and `/resume` (cached with `cacheLife("days")`); **`/robots.txt`** allows everything and points to the sitemap
- **`src/app/not-found.tsx`** is a terminal-styled 404 page with links to home, work, and the résumé — it is server-rendered and returns a real 404 status

### Terminal commands

Open the terminal with the `` ` `` key, the footer **`>_ terminal`** link, or the command palette. Type `help` for the full list.

| Command | What it does |
| --- | --- |
| `help` | List all commands |
| `whoami` | Quick intro, location, status, motto |
| `skills` / `stack` | Your `skillGroups` |
| `projects` / `work` | Featured projects |
| `services` | Service cards |
| `certifications` / `certs` | Licenses & certifications with issuer, dates, and verification links |
| `socials` | Social links |
| `contact` | Email, phone numbers, location, and booking link (if set) |
| `resume` | Open the résumé PDF in a new tab |
| `book` | Open the booking page in a new tab (only when `profile.bookingUrl` is set; otherwise explains it isn't set up) |
| `ls` | List the sections of the site |
| `open <section>` | Close the terminal and scroll to a section (e.g. `open work`) |
| `theme` | Toggle light / dark mode |
| `date` | Current date and time |
| `echo <text>` | Repeat text back |
| `clear` / `cls` | Clear the output |
| `sudo hire-me` | A little surprise that takes you to the contact form |
| `exit` / `quit` | Close the terminal |

### Contact form

By default the form validates the fields and opens the visitor's email app with the message pre-filled, addressed to `profile.email`.

To receive submissions through a form backend instead:

1. Copy `.env.example` to `.env.local`
2. Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to a Formspree / Getform / Basin endpoint (or your own API route) that accepts a JSON `POST` with `{ name, email, subject, message }`
3. Restart the dev server

### Theme

Colors live in `src/app/globals.css` as CSS variables. `:root` holds the dark palette and `html.light` holds the light palette — including the accent (`--accent`), surfaces, borders, and gradients. Change `--accent` in both blocks to re-brand the site.

The saved theme is applied by a tiny inline script in `src/app/layout.tsx` before first paint, and toggled by `src/components/ThemeToggle.tsx` (or the command palette) through `src/lib/theme.ts`.

### Photo & project screenshots

Your portrait lives at `public/images/portrait.jpg` (currently 1000×1250px JPEG, 4:5) and is shown in the About section. Replace that file (keep the same name) to swap in a different photo, or update the `next/image` source in `src/components/About.tsx`. Keep it around 1000×1250px (4:5) and compressed to under ~300KB.

Project cover images live in `public/projects/` as 1280×800 (16:10) JPEGs and are referenced by the `image` field of each project in `src/data/portfolio.ts`. `lyrikss.jpg` and `boat-headphones.jpg` are designed cover images (the Lyrikss API backend is currently offline and the Boat demo deployment returns a 500 error, so its live link is hidden), while the others are screenshots of the live sites.

### Accent icon

The lime accent also lives in the SVG text color in `src/app/icon.svg` (the favicon).

## Project structure

```
public/
  resume.pdf             # Generated from /resume with `npm run resume`
scripts/
  generate-resume.mjs    # Headless-Chrome PDF generator (npm run resume)
src/
  app/
    globals.css          # Tailwind theme, light/dark tokens, paper tokens, print styles
    icon.svg             # Favicon
    layout.tsx           # Fonts, metadata, viewport, theme bootstrap script
    page.tsx             # Home composition, canonical + JSON-LD
    not-found.tsx        # Terminal-themed 404 page
    opengraph-image.tsx  # 1200×630 home social card (next/og)
    robots.ts            # /robots.txt
    sitemap.ts           # /sitemap.xml
    resume/
      page.tsx           # Print-friendly résumé page
      opengraph-image.tsx# 1200×630 résumé social card
  components/
    Nav.tsx              # Sticky glass navigation with scrollspy pill (theme toggle, quick nav)
    ThemeToggle.tsx      # Light / dark switch
    Hero.tsx             # Hero + code card + typewriter + live clock + skills marquee
    Typewriter.tsx       # Cycles through profile.roles in the hero
    LocalTime.tsx        # Live India clock (Asia/Kolkata) with availability dot
    CursorGlow.tsx       # Pointer-following spotlight (fine pointers only)
    ParticleField.tsx    # Interactive constellation canvas (hero background)
    MagneticLink.tsx     # Cursor-attracted link
    Reveal.tsx           # Scroll-reveal wrapper (IntersectionObserver)
    ScrollProgress.tsx   # Top scroll progress bar
    CommandPalette.tsx   # Ctrl/Cmd+K quick navigation, theme switch, terminal, copy email
    CommandTrigger.tsx   # Nav button that opens the palette
    TiltCard.tsx         # 3D tilt + spotlight wrapper for cards
    CountUp.tsx          # Animated stat counters
    Projects.tsx         # Filterable project cards with real screenshot previews
    Services.tsx         # Service cards
    About.tsx            # Bio, portrait, stats, toolkit
    Experience.tsx       # Scroll-linked experience & education timeline
    Certifications.tsx   # Licenses & certifications cards from LinkedIn
    GitHubActivity.tsx   # "Building in public" section wrapper (async, server-fetched)
    GitHubStats.tsx      # GitHub profile, stats, and heatmap (server data + client fallback)
    PrintButton.tsx      # Print button on the /resume page
    Testimonials.tsx     # Auto-playing testimonial carousel
    Contact.tsx          # Contact section with CTA + form
    ContactForm.tsx      # Validated contact form (endpoint or mailto fallback)
    Terminal.tsx         # Interactive terminal easter egg (` key)
    TerminalTrigger.tsx  # Footer button that opens the terminal
    Footer.tsx
    SectionHeading.tsx
    icons.tsx            # Inline SVG icons
  data/
    portfolio.ts         # ← All your content lives here
  lib/
    theme.ts             # Theme get/set/toggle helpers + localStorage persistence
    site.ts              # Public site URL (NEXT_PUBLIC_SITE_URL)
    github.ts            # Cached server-side GitHub fetch (getGitHubData)
    og.tsx               # Shared 1200×630 social card (next/og)
```

## Deploying

The easiest option is [Vercel](https://vercel.com/new): import the repository, and the defaults work with no configuration. Any Node.js host that supports Next.js works as well — run `npm run build` and `npm run start`.

Before going live, set `NEXT_PUBLIC_SITE_URL` to your real domain or deployment URL (see `.env.example`; the current fallback `https://ajaydalvi.dev` is a placeholder), regenerate `public/resume.pdf` with `npm run resume` after your final content edits, and optionally add a booking link (`profile.bookingUrl`) and real testimonials (`testimonials`) in `src/data/portfolio.ts`.
