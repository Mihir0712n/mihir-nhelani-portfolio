"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import type { ContactConfig } from "@/types/portfolio";

interface ContactProps {
  data: ContactConfig;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ data }: ContactProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateClient = (values: FormState) => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.subject.trim().length > 0 && values.subject.trim().length < 2) {
      nextErrors.subject = "Subject must be at least 2 characters.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please enter at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clientErrors = validateClient(form);

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Partial<Record<keyof FormState, string>>;
      };

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          result.error ?? "Something went wrong. Please try again or email directly."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        result.message ??
          "Thank you for your message. I will get back to you shortly."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending. You can also reach out directly via email or WhatsApp."
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-canvas py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: CTA Headline & Direct Channels */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs tracking-widest text-muted">
                  ({data.sectionIndex})
                </span>
                <span className="h-px w-8 bg-rule" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {data.sectionLabel}
                </span>
              </div>

              <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem]">
                {data.headline}{" "}
                <em className="block font-serif text-[1.06em] font-normal italic text-accent">
                  {data.headlineEmphasis}
                </em>
              </h2>

              <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
                {data.subheadline}
              </p>
            </Reveal>

            {/* Direct Contact Channels */}
            <Reveal delay={0.1} className="mt-10">
              <div className="divide-y divide-rule border-t border-b border-rule">
                {/* Email */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${data.email}`}
                      className="mt-1 block truncate text-sm font-medium text-ink transition-colors hover:text-accent sm:text-base"
                    >
                      {data.email}
                    </a>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-9 items-center gap-1.5 border border-rule bg-surface px-3 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${data.email}`}
                      aria-label="Send email"
                      className="inline-flex h-9 w-9 items-center justify-center border border-rule bg-canvas text-ink transition-colors hover:border-ink"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <a
                  href={data.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      LinkedIn
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink transition-colors group-hover:text-accent sm:text-base">
                      {data.linkedinHandle}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center border border-rule transition-colors group-hover:border-ink">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>

                {/* WhatsApp */}
                <a
                  href={data.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      WhatsApp
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink transition-colors group-hover:text-accent sm:text-base">
                      {data.phone}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center border border-rule transition-colors group-hover:border-ink">
                    <MessageCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-105" />
                  </span>
                </a>
              </div>

              <p className="mt-4 font-mono text-[11px] text-muted">
                {data.location} · {data.responseExpectation}
              </p>
            </Reveal>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-rule bg-surface p-6 sm:p-10"
              >
                <div className="mb-7 flex items-center justify-between border-b border-rule pb-4">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink">
                    Send an Inquiry
                  </p>
                  <span className="font-mono text-[11px] text-muted">
                    Direct Message
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                    >
                      Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-2 w-full border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none ${
                        errors.name ? "border-red-600" : "border-rule"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                    >
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none ${
                        errors.email ? "border-red-600" : "border-rule"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                  >
                    Project / Topic
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) {
                        setErrors((prev) => ({ ...prev, subject: undefined }));
                      }
                    }}
                    placeholder="Frontend role, Next.js build, WordPress site..."
                    aria-invalid={Boolean(errors.subject)}
                    className={`mt-2 w-full border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none ${
                      errors.subject ? "border-red-600" : "border-rule"
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share a brief overview of your timeline, requirements, or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-2 w-full resize-y border bg-canvas px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none ${
                      errors.message ? "border-red-600" : "border-rule"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status Alert */}
                <div aria-live="polite" className="mt-5">
                  {status === "success" && (
                    <div className="border border-accent/40 bg-accent/5 px-4 py-3 text-sm text-ink">
                      <p className="font-medium text-accent">Message sent</p>
                      <p className="mt-0.5 text-xs text-ink/80">{feedback}</p>
                    </div>
                  )}

                  {status === "error" && feedback && (
                    <div
                      role="alert"
                      className="border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800"
                    >
                      {feedback}
                    </div>
                  )}
                </div>

                {/* Submit Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2.5 border border-ink bg-ink px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-300 hover:border-accent hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${data.email}?subject=${encodeURIComponent(
                      form.subject || "Portfolio Inquiry"
                    )}`}
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-ink"
                  >
                    Or open mail app
                  </a>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
