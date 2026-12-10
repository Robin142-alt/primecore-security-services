"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { CONTACT_PLACEHOLDERS, type ContactPlaceholder } from "@/data/company";
import {
  sanitizeContactInput,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/contact-validation";

const CONTACT_ICONS: Record<ContactPlaceholder["id"], LucideIcon> = {
  phone: Phone,
  email: Mail,
  address: MapPin,
  whatsapp: MessageCircle,
};

const INITIAL_VALUES: ContactFormValues = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string; isNotConfigured?: boolean };

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  const handleChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (status.state === "success" || status.state === "error") {
      setStatus({ state: "idle" });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const sanitized = sanitizeContactInput(values);
    const validation = validateContactForm(sanitized);

    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus({
        state: "error",
        message: "Please review and correct the highlighted fields.",
      });
      return;
    }

    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sanitized),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: ContactFormErrors;
      } | null;

      if (response.ok && payload?.ok === true) {
        setValues(INITIAL_VALUES);
        setStatus({
          state: "success",
          message:
            payload.message ||
            "Thank you. Your enquiry has been accepted by Primecore Security Services.",
        });
        return;
      }

      if (payload?.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      setStatus({
        state: "error",
        isNotConfigured: payload?.code === "SERVICE_NOT_CONFIGURED",
        message:
          payload?.message ||
          "Your enquiry could not be submitted. Please check your connection or contact channel availability.",
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "Unable to reach the enquiry service right now. Please try again shortly.",
      });
    }
  };

  const isSubmitting = status.state === "submitting";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#DDE3EA] bg-[#F4F6F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71869B]">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-[#193653] sm:text-3xl"
          >
            Contact Primecore Security Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#273444]">
            Connect with our team in Zambia to discuss tailored security support for your premises, personnel, or business operations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#DDE3EA] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#193653]">
                Company Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#71869B]">
                Official contact details below are reserved as placeholders until supplied by Primecore Security Services.
              </p>

              <dl className="mt-6 space-y-5">
                {CONTACT_PLACEHOLDERS.map((item) => {
                  const Icon = CONTACT_ICONS[item.id];
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 border-b border-[#F4F6F8] pb-5 last:border-b-0 last:pb-0"
                    >
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DDE3EA] bg-[#F4F6F8] text-[#193653]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71869B]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[#193653]">
                          {item.placeholder}
                        </dd>
                        <dd className="mt-0.5 text-xs text-[#71869B]">
                          {item.note}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#DDE3EA] bg-white p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#193653]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#71869B]">
                All fields are required so we can respond accurately to your enquiry.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-medium text-[#193653]"
                    >
                      Full name <span className="text-[#71869B]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "contact-fullName-error" : undefined
                      }
                      placeholder="Enter your full name"
                      className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#273444] placeholder:text-[#71869B]/70 transition-colors ${
                        errors.fullName
                          ? "border-red-600 focus:border-red-600"
                          : "border-[#DDE3EA] focus:border-[#193653]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-fullName-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#193653]"
                    >
                      Email address <span className="text-[#71869B]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="name@company.com"
                      className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#273444] placeholder:text-[#71869B]/70 transition-colors ${
                        errors.email
                          ? "border-red-600 focus:border-red-600"
                          : "border-[#DDE3EA] focus:border-[#193653]"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#193653]"
                    >
                      Phone number <span className="text-[#71869B]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "contact-phone-error" : undefined
                      }
                      placeholder="+260 ..."
                      className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#273444] placeholder:text-[#71869B]/70 transition-colors ${
                        errors.phone
                          ? "border-red-600 focus:border-red-600"
                          : "border-[#DDE3EA] focus:border-[#193653]"
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-[#193653]"
                    >
                      Subject <span className="text-[#71869B]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={values.subject}
                      onChange={(e) => handleChange("subject", e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? "contact-subject-error" : undefined
                      }
                      placeholder="How can we assist you?"
                      className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#273444] placeholder:text-[#71869B]/70 transition-colors ${
                        errors.subject
                          ? "border-red-600 focus:border-red-600"
                          : "border-[#DDE3EA] focus:border-[#193653]"
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#193653]"
                  >
                    Message <span className="text-[#71869B]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Please share details about your security requirements or enquiry."
                    className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#273444] placeholder:text-[#71869B]/70 transition-colors ${
                      errors.message
                        ? "border-red-600 focus:border-red-600"
                        : "border-[#DDE3EA] focus:border-[#193653]"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.state === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <p>{status.message}</p>
                  </div>
                )}

                {status.state === "error" && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`flex items-start gap-3 rounded-md border p-4 text-sm ${
                      status.isNotConfigured
                        ? "border-[#DDE3EA] bg-[#F4F6F8] text-[#193653]"
                        : "border-red-200 bg-red-50 text-red-900"
                    }`}
                  >
                    <AlertCircle
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        status.isNotConfigured ? "text-[#193653]" : "text-red-700"
                      }`}
                      aria-hidden="true"
                    />
                    <p>{status.message}</p>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#193653] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#12283E] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {isSubmitting && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    {isSubmitting ? "Submitting Enquiry..." : "Submit Enquiry"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
