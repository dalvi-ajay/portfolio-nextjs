import { packages, whatsappUrl, type Package } from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  GaugeIcon,
  LayersIcon,
  PaletteIcon,
  ServerIcon,
  WhatsAppIcon,
} from "./icons";

const packageIcons: Record<Package["icon"], typeof CodeIcon> = {
  code: CodeIcon,
  palette: PaletteIcon,
  server: ServerIcon,
  gauge: GaugeIcon,
  layers: LayersIcon,
};

export default function Packages() {
  return (
    <section id="packages" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Packages"
        spec="grid · 3 cols · highlighted"
        dev={`<section id="packages" className="grid gap-5 lg:grid-cols-3">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Packages"
              title="Ways to work together."
              description="Three starting points for freelance projects. Every quote is scoped to your goals, pages and integrations — and if you're hiring for a full-time role, my résumé is one click away."
            />
            <p className="hidden shrink-0 font-mono text-xs text-subtle md:block">
              {String(packages.length).padStart(2, "0")} ways to start
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {packages.map((item, index) => {
            const Icon = packageIcons[item.icon];

            return (
              <Reveal
                key={item.name}
                delay={index * 90}
                className="h-full"
              >
                <article
                  className={`inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] sm:p-7 ${
                    item.highlighted
                      ? "border-accent/35 bg-gradient-to-b from-accent/[0.07] to-card hover:border-accent/55"
                      : "border-line bg-card hover:border-accent/35 hover:bg-card-hover"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    {item.badge ? (
                      <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-subtle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {item.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <div className="mt-5 border-y border-line-soft py-4">
                    <p className="text-lg font-semibold tracking-tight text-foreground">
                      {item.price}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-subtle">
                      {item.billing}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-snug text-muted"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-7 inline-flex w-full items-center justify-between gap-3 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      item.highlighted
                        ? "bg-accent text-accent-contrast hover:brightness-105"
                        : "border border-line bg-card text-foreground hover:border-accent/40 hover:bg-card-hover"
                    }`}
                  >
                    Request a quote
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line-soft bg-card px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-sm leading-relaxed text-muted">
              Every project starts with a short conversation, so you only pay
              for what you need.{" "}
              <span className="text-subtle">
                Not sure which fits? Send a message and we&apos;ll figure it
                out together.
              </span>
            </p>
            {whatsappUrl !== "#" ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-background/40 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent" />
                Ask on WhatsApp
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
