"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { siteConfig } from "@/lib/site-config";

type FieldErrors = Partial<
  Record<
    "name" | "company" | "email" | "phone" | "location" | "message" | "consent",
    string
  >
>;

export function ContactForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const hasEndpoint = useMemo(
    () => Boolean(siteConfig.contact.formAction.trim()),
    [],
  );

  function validate(form: FormData): FieldErrors {
    const next: FieldErrors = {};
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const consent = form.get("consent") === "on";

    if (name.length < 2) {
      next.name = "Enter your full name (at least 2 characters).";
    }

    if (company.length < 2) {
      next.company = "Enter your company or organisation name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid work email address.";
    }

    if (phone.length < 7) {
      next.phone = "Enter a valid phone or WhatsApp number.";
    }

    if (location.length < 2) {
      next.location = "Enter your city and country.";
    }

    if (message.length < 10) {
      next.message =
        "Share a brief note on what you would like to discuss (at least 10 characters).";
    }

    if (!consent) {
      next.consent =
        "Please confirm consent so Upstegy can contact you about this enquiry.";
    }

    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(false);

    const form = new FormData(event.currentTarget);
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!hasEndpoint) {
      setSubmitted(true);
      event.currentTarget.reset();
      router.push("/enquiry-received");
      return;
    }

    const response = await fetch(siteConfig.contact.formAction, {
      method: siteConfig.contact.formMethod,
      body: form,
    });

    if (response.ok) {
      setSubmitted(true);
      event.currentTarget.reset();
      router.push("/enquiry-received");
      return;
    }

    setErrors({
      message:
        "Something went wrong. Please try again or email consult@upstegy.com.",
    });
  }

  return (
    <form
      className="space-y-5"
      onSubmit={onSubmit}
      action={hasEndpoint ? siteConfig.contact.formAction : undefined}
      method={hasEndpoint ? siteConfig.contact.formMethod : undefined}
      noValidate
    >
      {submitted ? (
        <div
          role="status"
          className="rounded-2xl border border-white/25 bg-white/10 p-4 text-sm text-white"
        >
          {hasEndpoint
            ? "Thank you — your enquiry has been sent. We will respond shortly."
            : "Thank you — your enquiry details were validated. Email consult@upstegy.com or message us on WhatsApp at +91 98950 11177 for direct assistance."}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-white/90"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={`mt-1 w-full border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
              errors.name
                ? "border-[#fca5a5] focus:border-[#fca5a5]"
                : "border-white/25 focus:border-white"
            }`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            required
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-xs text-[#fca5a5]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-medium text-white/90"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            className={`mt-1 w-full border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
              errors.company
                ? "border-[#fca5a5] focus:border-[#fca5a5]"
                : "border-white/25 focus:border-white"
            }`}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={
              errors.company ? "contact-company-error" : undefined
            }
            required
          />
          {errors.company ? (
            <p
              id="contact-company-error"
              className="mt-1.5 text-xs text-[#fca5a5]"
            >
              {errors.company}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-white/90"
          >
            Work email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={`mt-1 w-full border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
              errors.email
                ? "border-[#fca5a5] focus:border-[#fca5a5]"
                : "border-white/25 focus:border-white"
            }`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            required
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs text-[#fca5a5]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-medium text-white/90"
          >
            Phone or WhatsApp
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 or GCC number"
            className={`mt-1 w-full border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
              errors.phone
                ? "border-[#fca5a5] focus:border-[#fca5a5]"
                : "border-white/25 focus:border-white"
            }`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            required
          />
          {errors.phone ? (
            <p
              id="contact-phone-error"
              className="mt-1.5 text-xs text-[#fca5a5]"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-location"
          className="block text-xs font-medium text-white/90"
        >
          City and country
        </label>
        <input
          id="contact-location"
          name="location"
          type="text"
          placeholder="e.g. Calicut, India or Dubai, UAE"
          className={`mt-1 w-full border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
            errors.location
              ? "border-[#fca5a5] focus:border-[#fca5a5]"
              : "border-white/25 focus:border-white"
          }`}
          aria-invalid={Boolean(errors.location)}
          aria-describedby={
            errors.location ? "contact-location-error" : undefined
          }
          required
        />
        {errors.location ? (
          <p
            id="contact-location-error"
            className="mt-1.5 text-xs text-[#fca5a5]"
          >
            {errors.location}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-white/90"
        >
          What would you like to discuss?
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="A brief note on the business issue, project or decision."
          className={`mt-1 w-full resize-y border-b bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none ${
            errors.message
              ? "border-[#fca5a5] focus:border-[#fca5a5]"
              : "border-white/25 focus:border-white"
          }`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          required
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs text-[#fca5a5]"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-[1.55] text-white/80">
          <input
            type="checkbox"
            name="consent"
            className="checkbox checkbox-xs mt-0.5 rounded border-white/40 bg-transparent checked:border-white checked:bg-white checked:text-[#05074d]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "contact-consent-error" : undefined
            }
            required
          />
          <span>
            I agree to Upstegy contacting me about this enquiry by email, phone
            or WhatsApp. See our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-white underline underline-offset-4 hover:text-[#d3e1ff]"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p
            id="contact-consent-error"
            className="mt-1.5 text-xs text-[#fca5a5]"
          >
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="btn btn-sharp btn-sharp--surface cursor-pointer"
        >
          <span className="btn-sharp__label">Send enquiry</span>
          <span className="btn-sharp__icon" aria-hidden>
            <span className="btn-sharp__icon-stage">
              <span className="btn-sharp__arrow btn-sharp__arrow--exit">
                <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
              </span>
              <span className="btn-sharp__arrow btn-sharp__arrow--enter">
                <HiArrowUpRight className="size-[1.125rem]" aria-hidden />
              </span>
            </span>
          </span>
        </button>
      </div>
    </form>
  );
}
