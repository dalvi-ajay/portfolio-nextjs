"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { ArrowRightIcon, CheckIcon, SendIcon } from "./icons";

type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const INPUT_CLASS =
  "w-full rounded-xl border border-line bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-subtle focus:border-accent/60 focus:ring-2 focus:ring-accent/15";

const LABEL_CLASS =
  "mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-subtle";

/**
 * Contact form.
 * - If NEXT_PUBLIC_CONTACT_ENDPOINT is set (e.g. a Formspree/Getform URL or your
 *   own API route), the message is POSTed there as JSON.
 * - Otherwise it validates the fields and opens the visitor's email app with a
 *   pre-filled message addressed to profile.email.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sentName, setSentName] = useState("");
  const [via, setVia] = useState<"form" | "email">("email");

  // Clear a field's error as soon as the visitor starts fixing it.
  const clearError = (field: FieldName) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = "Please tell me your name.";
    if (!email) nextErrors.email = "Please add your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "That email address doesn't look right.";
    }
    if (message.length < 10) {
      nextErrors.message = "Tell me a little more (at least 10 characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (endpoint) {
      setStatus("sending");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject: subject || `Portfolio inquiry from ${name}`,
            message,
          }),
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        setVia("form");
        setSentName(name);
        setStatus("success");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    // Fallback: open the visitor's email app with the message pre-filled.
    const mailSubject = encodeURIComponent(
      subject || `Portfolio inquiry from ${name}`
    );
    const mailBody = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.assign(
      `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`
    );
    setVia("email");
    setSentName(name);
    setStatus("success");
    form.reset();
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="glow-ring glow-ring-subtle flex h-full min-h-[360px] flex-col items-center justify-center rounded-3xl border border-line bg-surface/70 p-8 text-center backdrop-blur"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-contrast">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
          Thanks, {sentName || "friend"}!
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          {via === "form" ? (
            "Your message is on its way — I'll get back to you within 1–2 days."
          ) : (
            <>
              Your email app should now be open with the message ready to send —
              just press send. If nothing opened, email me directly at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
              .
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-line-strong hover:bg-card-hover"
        >
          Send another message
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glow-ring glow-ring-subtle rounded-3xl border border-line bg-surface/70 p-6 text-left shadow-[0_20px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={LABEL_CLASS}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            onChange={() => clearError("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${INPUT_CLASS} ${errors.name ? "border-red-400/60" : ""}`}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            onChange={() => clearError("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${INPUT_CLASS} ${errors.email ? "border-red-400/60" : ""}`}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className={LABEL_CLASS}>
          Subject <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="What's this about?"
          className={INPUT_CLASS}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about your project or the role you're hiring for — timeline, goals and anything you've already prepared…"
          onChange={() => clearError("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${INPUT_CLASS} resize-y ${errors.message ? "border-red-400/60" : ""}`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300"
        >
          Something went wrong while sending your message. Please try again, or
          email me directly at{" "}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-contrast transition-transform hover:scale-[1.015] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <SendIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
