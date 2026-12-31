import { faqs, processSteps, profile } from "@/data/portfolio";
import InspectFrame from "./InspectFrame";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CheckIcon,
} from "./icons";

export default function HowItWorks() {
  return (
    <section id="process" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Process + FAQ"
        spec="steps 4 · FAQ split 0.8fr / 1.2fr"
        dev={`<section id="process" className="grid lg:grid-cols-[0.8fr_1.2fr]">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="How I work"
              title="From first message to launch."
              description="A simple, predictable process — you always know what's happening, what's next and what you'll get at each step."
            />
            <p className="hidden shrink-0 font-mono text-xs text-subtle md:block">
              {String(processSteps.length).padStart(2, "0")} steps ·{" "}
              {String(faqs.length).padStart(2, "0")} answers
            </p>
          </div>
        </Reveal>

        {/* Process steps */}
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 90} className="h-full">
              <li className="inspect-outline group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:bg-card-hover">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-line-strong transition-colors group-hover:bg-accent/50"
                  />
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

                <div className="mt-5 border-t border-line-soft pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    You get
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* FAQ */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-6 bg-accent/60" />
                FAQ
              </p>
              <h3 className="mt-5 max-w-sm text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
                Questions,{" "}
                <em className="accent-serif text-accent">answered.</em>
              </h3>
              <p className="mt-5 max-w-md leading-relaxed text-muted">
                The things clients usually ask before we start. Have something
                else in mind? Ask directly — I usually reply within 1–2 days.
              </p>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Question about a project"
                )}`}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-card-hover"
              >
                {profile.email}
                <ArrowUpRightIcon className="h-4 w-4 text-accent" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="inspect-outline divide-y divide-line-soft overflow-hidden rounded-3xl border border-line bg-card">
              {faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-medium text-foreground transition-colors hover:text-accent sm:px-6 [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-background/40 text-subtle transition-all duration-300 group-open:rotate-180 group-open:border-accent/40 group-open:text-accent"
                    >
                      <ChevronDownIcon className="h-3.5 w-3.5" />
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
