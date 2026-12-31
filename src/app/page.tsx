import type { Metadata } from "next";
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import CommandPalette from "@/components/CommandPalette";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GitHubActivity from "@/components/GitHubActivity";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Packages from "@/components/Packages";
import PageTransition from "@/components/PageTransition";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import Terminal from "@/components/Terminal";
import Testimonials from "@/components/Testimonials";
import Writing from "@/components/Writing";
import {
  certifications,
  education,
  faqs,
  profile,
  skillGroups,
  testimonials,
} from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const sameAs = profile.socials
  .filter((social) => social.url.startsWith("http"))
  .map((social) => social.url);

const alumniOf = Array.from(
  new Set(education.map((item) => item.university))
).map((name) => ({ "@type": "CollegeOrUniversity", name }));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: `${siteUrl}/`,
  name: `${profile.name} — ${profile.role}`,
  description: profile.intro,
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: profile.fullName,
    url: siteUrl,
    image: `${siteUrl}/images/portrait.jpg`,
    jobTitle: profile.role,
    description: profile.intro,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: profile.address.street,
      addressLocality: profile.address.locality,
      addressRegion: profile.address.region,
      postalCode: profile.address.postalCode,
      addressCountry: profile.address.country,
    },
    worksFor: {
      "@type": "Organization",
      name: "Starlink Technology",
    },
    alumniOf,
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      url: cert.url,
      ...(cert.credentialId ? { identifier: cert.credentialId } : {}),
    })),
    knowsAbout: Array.from(
      new Set(skillGroups.flatMap((group) => group.items))
    ),
    sameAs,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgress />
      <CommandPalette />
      <Terminal />
      <Nav />
      <PageTransition>
        <main className="relative flex-1">
          {/* Ambient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden"
        >
          <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
          <div className="absolute -top-40 left-1/2 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-accent/[0.09] blur-3xl" />
          <div className="absolute left-[8%] top-40 h-72 w-72 rounded-full bg-sky-500/[0.07] blur-3xl" />
          <div className="absolute right-[5%] top-64 h-80 w-80 rounded-full bg-violet-500/[0.07] blur-3xl" />
        </div>

        <Hero />
        <Projects />
        <Services />
        <Packages />
        <HowItWorks />
        <About />
        <Experience />
        <Certifications />
        <GitHubActivity />
        {testimonials.length > 0 ? <Testimonials /> : null}
          <Writing />
          <Contact />
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}
