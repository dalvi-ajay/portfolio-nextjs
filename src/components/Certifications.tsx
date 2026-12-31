import { certifications, profile } from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowUpRightIcon, AwardIcon, LinkedinIcon } from "./icons";

const linkedin = profile.socials.find((social) => social.icon === "linkedin");

const cardClass =
  "inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card-hover hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)]";

const footerLinkClass =
  "mt-auto flex w-full items-center justify-between gap-3 border-t border-line-soft pt-4 text-sm font-medium text-foreground transition-colors group-hover:text-accent";

const footerIconClass =
  "grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-card text-subtle transition-all duration-300 group-hover:border-accent/40 group-hover:text-accent";

/** Licenses & certifications imported from LinkedIn. */
export default function Certifications() {
  return (
    <section
      id="certifications"
      className="inspect-frame relative py-28 sm:py-32"
    >
      <InspectFrame
        name="Certifications"
        spec="grid · 3 cols · credential cards"
        dev={`<section id="certifications" className="grid gap-5 lg:grid-cols-3">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Licenses & certifications"
              title="Credentials that keep me sharp."
              description="Recent certifications in AI-assisted development and generative AI from Anthropic, Google, Microsoft, OpenAI and House of #EdTech Podcast."
            />
            <p className="hidden shrink-0 font-mono text-xs text-subtle md:block">
              {String(certifications.length).padStart(2, "0")} credentials
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 80} className="h-full">
              <article className={cardClass}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <AwardIcon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-accent/20 bg-accent/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    Certified
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {cert.issuer}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {cert.title}
                </h3>

                <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px]">
                  <div className="flex gap-1.5">
                    <dt className="text-subtle">Issued</dt>
                    <dd className="text-muted">{cert.issued}</dd>
                  </div>
                  {cert.expires ? (
                    <div className="flex gap-1.5">
                      <dt className="text-subtle">Expires</dt>
                      <dd className="text-muted">{cert.expires}</dd>
                    </div>
                  ) : null}
                </dl>

                {cert.credentialId ? (
                  <p className="mt-2 break-all font-mono text-[10.5px] leading-relaxed text-subtle">
                    <span className="uppercase tracking-[0.12em]">ID</span>{" "}
                    <span className="text-muted">{cert.credentialId}</span>
                  </p>
                ) : null}

                <div className="mt-auto pt-6">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title} credential from ${cert.issuer} (opens in a new tab)`}
                    className={footerLinkClass}
                  >
                    <span>Verify credential</span>
                    <span aria-hidden="true" className={footerIconClass}>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}

          {linkedin ? (
            <Reveal delay={certifications.length * 80} className="h-full">
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-line-strong bg-transparent p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-card text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                  <LinkedinIcon className="h-5 w-5" />
                </span>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                  LinkedIn
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  See all licenses &amp; certifications
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The full, always up-to-date list lives on my LinkedIn
                  profile.
                </p>

                <span className={footerLinkClass}>
                  View LinkedIn profile
                  <span aria-hidden="true" className={footerIconClass}>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </span>
                </span>
              </a>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
