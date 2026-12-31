import { profile, whatsappUrl } from "@/data/portfolio";
import ContactForm from "./ContactForm";
import InspectFrame from "./InspectFrame";
import MagneticLink from "./MagneticLink";
import Reveal from "./Reveal";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  DownloadIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
  socialIcons,
} from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="inspect-frame relative py-28 sm:py-32">
      <InspectFrame
        name="Contact"
        spec="card · split 0.95fr / 1.05fr"
        dev={`<section id="contact" className="grid lg:grid-cols-[0.95fr_1.05fr]">`}
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="inspect-outline relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-b from-card-hover to-card px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
          <div className="pointer-events-none absolute -top-28 right-0 h-64 w-[36rem] rounded-full bg-accent/[0.12] blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <Reveal>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-6 bg-accent/60" />
                Get in touch
              </p>

              <h2 className="mt-5 max-w-xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
                Hiring, or have a project in mind?{" "}
                <em className="accent-serif text-accent">Let&apos;s talk.</em>
              </h2>

              <p className="mt-5 max-w-lg leading-relaxed text-muted">
                I&apos;m open to full-time front-end roles and freelance
                projects. Whether you&apos;re building a team or shipping a
                product, tell me what you&apos;re working on — I usually reply
                within 1–2 days.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticLink
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast"
                >
                  <MailIcon className="h-4 w-4" />
                  {profile.email}
                </MagneticLink>

                {whatsappUrl !== "#" ? (
                  <MagneticLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-card-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-accent" />
                    WhatsApp
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticLink>
                ) : null}

                {profile.bookingUrl !== "#" ? (
                  <MagneticLink
                    href={profile.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
                  >
                    <CalendarIcon className="h-4 w-4 text-accent" />
                    Book a call
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </MagneticLink>
                ) : (
                  <MagneticLink
                    href={`tel:${profile.phone}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
                  >
                    <PhoneIcon className="h-4 w-4 text-accent" />
                    {profile.phoneDisplay}
                  </MagneticLink>
                )}

                {profile.resumeUrl !== "#" ? (
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
                  >
                    <DownloadIcon className="h-4 w-4 text-accent" />
                    Résumé
                  </a>
                ) : null}
              </div>

              <div className="mt-8 flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  Find me on
                </span>
                <span className="h-px w-6 bg-line" />
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target={
                        social.url.startsWith("mailto:") ? undefined : "_blank"
                      }
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-muted transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
