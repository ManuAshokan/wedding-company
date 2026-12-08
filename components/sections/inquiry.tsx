"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { inquiry, site } from "@/lib/content";
import { mailtoHref } from "@/lib/utils";
import { SectionLabel } from "@/components/ui/section-label";
import { Magnetic } from "@/components/ui/magnetic";
import { ArrowUpRight, Check, Copy } from "@/components/ui/icons";

type Values = {
  name: string;
  email: string;
  date: string;
  location: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

type Draft = {
  href: string;
  text: string;
};

const emptyValues: Values = {
  name: "",
  email: "",
  date: "",
  location: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function InquiryForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeout.current) window.clearTimeout(copyTimeout.current);
    };
  }, []);

  const update =
    (field: keyof Values) =>
    (
      event: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
    ) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Errors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Please tell us your names.";
    }
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = "A valid email address, so we can reply.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "A sentence or two is plenty.";
    }

    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`inquiry-${firstInvalid}`)?.focus();
      return;
    }

    const subject = `Wedding inquiry — ${values.name.trim()}${
      values.date ? ` · ${values.date}` : ""
    }`;

    const text = [
      `Names: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.date ? `Wedding date: ${values.date}` : null,
      values.location ? `Location or venue: ${values.location.trim()}` : null,
      "",
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const href = mailtoHref({ to: site.email, subject, body: text });
    setDraft({ href, text });
    setCopied(false);
    window.location.href = href;
  };

  const copyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopied(true);
      if (copyTimeout.current) window.clearTimeout(copyTimeout.current);
      copyTimeout.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="inquire" className="relative border-t border-line py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel index="07">Inquire</SectionLabel>

            <h2 className="section-title mt-6 max-w-[13ch] text-ink md:mt-8">
              Tell us
              <br />
              about <em className="script text-clay">your day.</em>
            </h2>

            <p className="mt-9 max-w-[48ch] text-[0.94rem] leading-[1.8] text-ink-soft">
              {inquiry.intro}
            </p>

            {draft ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-10 border border-line bg-surface/70 p-6 md:p-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay text-[#f8f2e8]">
                  <Check />
                </span>
                <h3 className="mt-5 font-display text-2xl font-light tracking-[-0.02em] text-ink">
                  Your draft is ready.
                </h3>
                <p className="mt-3 max-w-[46ch] text-[0.86rem] leading-[1.75] text-ink-soft">
                  Your email app should have opened with the details filled in.
                  If it did not, open the draft below or copy the message and
                  send it to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="link-line text-ink"
                  >
                    {site.email}
                  </a>
                  .
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href={draft.href} className="btn btn-filled">
                    Open email draft
                    <ArrowUpRight />
                  </a>
                  <button type="button" onClick={copyDraft} className="btn">
                    {copied ? <Check /> : <Copy />}
                    {copied ? "Copied" : "Copy message"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraft(null)}
                    className="link-line text-[0.66rem] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2"
              >
                <div>
                  <label htmlFor="inquiry-name" className="field-label">
                    {inquiry.fields.name}
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                    className="field mt-2"
                    placeholder="Elena & Theo"
                  />
                  {errors.name && (
                    <p
                      id="inquiry-name-error"
                      className="mt-2 text-[0.72rem] text-[#b4472f]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="field-label">
                    {inquiry.fields.email}
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={update("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "inquiry-email-error" : undefined
                    }
                    className="field mt-2"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="inquiry-email-error"
                      className="mt-2 text-[0.72rem] text-[#b4472f]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inquiry-date" className="field-label">
                    {inquiry.fields.date}
                  </label>
                  <input
                    id="inquiry-date"
                    name="date"
                    type="date"
                    value={values.date}
                    onChange={update("date")}
                    className="field mt-2"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-location" className="field-label">
                    {inquiry.fields.location}
                  </label>
                  <input
                    id="inquiry-location"
                    name="location"
                    type="text"
                    value={values.location}
                    onChange={update("location")}
                    className="field mt-2"
                    placeholder="Santa Ynez, or somewhere we should know"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="inquiry-message" className="field-label">
                    {inquiry.fields.message}
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={update("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? "inquiry-message-error"
                        : "inquiry-message-hint"
                    }
                    className="field mt-2"
                    placeholder="A garden in late September, sixty of our favourite people, and no speeches longer than five minutes…"
                  />
                  <p
                    id="inquiry-message-hint"
                    className="mt-2 text-[0.72rem] text-muted"
                  >
                    {inquiry.messageHint}
                  </p>
                  {errors.message && (
                    <p
                      id="inquiry-message-error"
                      className="mt-2 text-[0.72rem] text-[#b4472f]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start gap-5 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[36ch] text-[0.7rem] leading-relaxed text-muted">
                    This opens your email app with the message ready to send.
                    Nothing is submitted automatically.
                  </p>
                  <Magnetic>
                    <button type="submit" className="btn btn-filled">
                      Compose inquiry
                      <ArrowUpRight />
                    </button>
                  </Magnetic>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-line pt-6">
              <p className="eyebrow">Prefer to write directly?</p>
              <a
                href={`mailto:${site.email}`}
                className="link-line mt-4 inline-block font-display text-[1.45rem] font-light tracking-[-0.02em] text-ink"
              >
                {site.email}
              </a>

              <dl className="mt-9 space-y-5 border-t border-line pt-6 text-[0.8rem]">
                <div className="flex justify-between gap-6">
                  <dt className="text-muted">Studio</dt>
                  <dd className="text-right text-ink-soft">{site.location}</dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-muted">Response</dt>
                  <dd className="text-right text-ink-soft">
                    {site.responseTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-muted">Availability</dt>
                  <dd className="text-right text-ink-soft">
                    {site.availability}
                  </dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-muted">Telephone</dt>
                  <dd className="text-right text-ink-soft">{site.phone}</dd>
                </div>
              </dl>

              <div className="relative mt-10 aspect-[4/5] w-full overflow-hidden bg-surface">
                <Image
                  src={inquiry.image}
                  alt={inquiry.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 92vw, 28vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_65%,rgba(18,12,8,0.25))]" />
              </div>
              <p className="mt-3 text-[0.56rem] uppercase tracking-[0.22em] text-muted">
                Gardens, kitchens, and the occasional mountain — {site.region}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
