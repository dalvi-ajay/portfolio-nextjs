import { services, type Service } from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  CodeIcon,
  GaugeIcon,
  LayersIcon,
  PaletteIcon,
  ServerIcon,
} from "./icons";

const serviceIcons: Record<Service["icon"], typeof CodeIcon> = {
  code: CodeIcon,
  palette: PaletteIcon,
  server: ServerIcon,
  gauge: GaugeIcon,
  layers: LayersIcon,
};

export default function Services() {
  return (
    <section id="services" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Services"
        spec="grid · 4 cols"
        dev={`<section id="services" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Services"
              title="What I can do for you."
              description="From a Figma file or template to a fast, responsive website — here's how I can help you ship on the web."
            />
            <p className="hidden shrink-0 font-mono text-xs text-subtle md:block">
              {String(services.length).padStart(2, "0")} services
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <Reveal
                key={service.title}
                delay={index * 90}
                className="h-full"
              >
                <article className="inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card-hover hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-subtle">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line-soft pt-5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm text-muted"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
