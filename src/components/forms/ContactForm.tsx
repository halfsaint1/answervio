"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { CONTACT_EMAIL } from "@/content/site";
import {
  type ContactInput,
  type ContactResponse,
  type FieldErrors,
  LIMITS,
  contactTopics,
  contactTrades,
  validateContact,
} from "@/lib/contact";

type Status = "idle" | "submitting" | "success" | "error";

const fieldOrder: (keyof ContactInput)[] = ["name", "email", "phone", "business", "trade", "topic", "message"];
const labels: Record<keyof ContactInput, string> = {
  name: "Your name",
  email: "Email address",
  phone: "Phone number",
  business: "Business name",
  trade: "Trade",
  topic: "What's it about?",
  message: "Your message",
};

export function ContactForm({ initialTopic = "Something else" }: { initialTopic?: (typeof contactTopics)[number] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const [startedAt] = useState(() => Date.now());
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const read = (form: HTMLFormElement): ContactInput => {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "");
    return {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      business: get("business"),
      trade: get("trade"),
      topic: get("topic"),
      message: get("message"),
    };
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const input = read(form);
    const clientErrors = validateContact(input);
    setServerMessage("");

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: String(new FormData(form).get("website") ?? ""), startedAt }),
      });
      const result = (await res.json().catch(() => null)) as ContactResponse | null;
      if (result?.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (result && result.code === "invalid") setErrors(result.errors);
      else setServerMessage(result && "message" in result ? result.message : `Your message wasn't sent. Please email ${CONTACT_EMAIL}.`);
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    } catch {
      setServerMessage(`We couldn't reach the server, so your message wasn't sent. Check your connection and try again, or email ${CONTACT_EMAIL}.`);
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[var(--radius-l)] border border-[var(--rule)] bg-[var(--sheet)] p-6 sm:p-8" role="status">
        <span className="stamp">
          <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
          Sent
        </span>
        <h2 ref={successRef} tabIndex={-1} className="h3 mt-5 outline-none">
          Thanks, your message is on its way.
        </h2>
        <p className="mt-3 text-[var(--ink-2)]">
          We&rsquo;ll reply to the email address you gave us. If it&rsquo;s urgent, you can also email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn-outline btn-sm mt-6"
          onClick={() => {
            setStatus("idle");
            setErrors({});
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const errorList = fieldOrder.filter((k) => errors[k]);
  const describedBy = (k: keyof ContactInput, hint?: boolean) =>
    [hint ? `${k}-hint` : "", errors[k] ? `${k}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6" aria-busy={status === "submitting"}>
      {status === "error" && (errorList.length > 0 || serverMessage) ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-m)] border-2 border-[var(--danger)] bg-[var(--sheet)] p-5 outline-none"
        >
          {serverMessage ? (
            <>
              <h2 className="h4 text-[var(--danger)]">Your message wasn&rsquo;t sent</h2>
              <p className="mt-2">{serverMessage}</p>
              <p className="mt-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
                  Email {CONTACT_EMAIL}
                </a>
              </p>
            </>
          ) : (
            <>
              <h2 className="h4 text-[var(--danger)]">Please check {errorList.length === 1 ? "one thing" : `${errorList.length} things`}</h2>
              <ul className="mt-2 grid gap-1">
                {errorList.map((k) => (
                  <li key={k}>
                    <a href={`#field-${k}`} className="underline underline-offset-4">
                      {labels[k]}: {errors[k]}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="field-name">{labels.name}</label>
          <input
            id="field-name"
            name="name"
            className="input"
            autoComplete="name"
            maxLength={LIMITS.name}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          {errors.name ? <p id="name-error" className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="field-email">{labels.email}</label>
          <input
            id="field-email"
            name="email"
            type="email"
            inputMode="email"
            className="input"
            autoComplete="email"
            maxLength={LIMITS.email}
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          {errors.email ? <p id="email-error" className="field-error">{errors.email}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="field-phone">
            {labels.phone} <span className="font-[450] text-[var(--ink-3)]">(optional)</span>
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            className="input"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
          />
          {errors.phone ? <p id="phone-error" className="field-error">{errors.phone}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="field-business">
            {labels.business} <span className="font-[450] text-[var(--ink-3)]">(optional)</span>
          </label>
          <input
            id="field-business"
            name="business"
            className="input"
            autoComplete="organization"
            maxLength={LIMITS.business}
            aria-invalid={errors.business ? true : undefined}
            aria-describedby={describedBy("business")}
          />
          {errors.business ? <p id="business-error" className="field-error">{errors.business}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="field-trade">
            {labels.trade} <span className="font-[450] text-[var(--ink-3)]">(optional)</span>
          </label>
          <select
            id="field-trade"
            name="trade"
            className="input"
            defaultValue=""
            aria-invalid={errors.trade ? true : undefined}
            aria-describedby={describedBy("trade")}
          >
            <option value="">Choose your trade</option>
            {contactTrades.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.trade ? <p id="trade-error" className="field-error">{errors.trade}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="field-topic">{labels.topic}</label>
          <select
            id="field-topic"
            name="topic"
            className="input"
            defaultValue={initialTopic}
            aria-invalid={errors.topic ? true : undefined}
            aria-describedby={describedBy("topic")}
          >
            {contactTopics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.topic ? <p id="topic-error" className="field-error">{errors.topic}</p> : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="field-message">{labels.message}</label>
        <p id="message-hint" className="hint">
          For example, your trade, how many calls you get and what you&rsquo;d like Answervio to handle.
        </p>
        <textarea
          id="field-message"
          name="message"
          className="input"
          rows={6}
          maxLength={LIMITS.message}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message", true)}
        />
        {errors.message ? <p id="message-error" className="field-error">{errors.message}</p> : null}
      </div>

      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="field-website">Leave this field empty</label>
        <input id="field-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[44ch] text-[0.875rem] text-[var(--ink-3)]">
          We use your details only to reply to this message. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            privacy notice
          </Link>
          .
        </p>
        <button type="submit" className="btn btn-dark" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status === "submitting" ? "Sending your message." : ""}
      </p>
    </form>
  );
}
