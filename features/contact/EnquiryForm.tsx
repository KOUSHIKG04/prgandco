"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "./actions";
import type { EnquiryField, EnquiryState } from "./schema";

const statusMessages: Partial<Record<EnquiryState["status"], string>> = {
  sent: "Thank you. Your message has been sent.",
  disabled: "The enquiry form is not accepting messages at present. Nothing was sent.",
  "rate-limited": "Too many messages have been sent from your connection. Please try again later. Nothing was sent.",
  rejected: "Your message could not be accepted. Please wait a moment and try again. Nothing was sent.",
  error: "Your message could not be delivered because of a technical problem. Nothing was sent. Please try again later.",
  invalid: "Please correct the highlighted fields.",
};

export function EnquiryForm({ enabled }: { enabled: boolean }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === "sent") formRef.current?.reset();
  }, [state]);

  const errors = state.status === "invalid" ? state.errors : {};
  const message = statusMessages[state.status];
  const success = state.status === "sent";

  return (
    <form
      ref={formRef}
      action={formAction}
      // With JavaScript, submit manually so React does not clear the fields on a validation error.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      noValidate
      className="max-w-xl"
    >
      {!enabled && (
        <p className="mb-6 border border-rule bg-mist px-4 py-3 text-sm leading-relaxed text-charcoal">
          <strong className="font-semibold text-navy">The enquiry form is not yet active.</strong> Messages cannot be
          sent through this website at present.
        </p>
      )}

      <fieldset disabled={!enabled || pending} className="space-y-6 disabled:opacity-70">
        <legend className="sr-only">General enquiry</legend>

        <Field name="name" label="Name" autoComplete="name" required error={errors.name} />
        <Field name="email" label="Email" type="email" autoComplete="email" required error={errors.email} />
        <Field
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          optional
          error={errors.phone}
        />

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-navy">
            Message
          </label>
          <p id="message-hint" className="mt-1 text-sm text-slate">
            Please do not include PAN, Aadhaar, bank details, passwords or other sensitive information.
          </p>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={2000}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`message-hint${errors.message ? " message-error" : ""}`}
            className={inputClass(!!errors.message)}
          />
          {errors.message && <FieldError id="message-error" text={errors.message} />}
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-1 size-4 shrink-0 accent-navy"
            />
            <label htmlFor="consent" className="text-sm leading-relaxed text-charcoal">
              I have read the{" "}
              <Link href="/privacy" className="link">
                privacy notice
              </Link>{" "}
              and agree that the details above may be used to respond to this enquiry.
            </label>
          </div>
          {errors.consent && <FieldError id="consent-error" text={errors.consent} />}
        </div>

        {/* Spam prevention: hidden from people, often filled by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />

        <button
          type="submit"
          className="inline-flex min-h-12 items-center bg-navy px-7 text-sm font-medium tracking-wide text-white transition-colors hover:bg-navy-soft disabled:cursor-not-allowed disabled:bg-slate"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </fieldset>

      <div aria-live="polite" role="status" className="mt-6 min-h-6 text-sm">
        {message && (
          <p className={success ? "text-navy" : "text-[#9b2c2c]"}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return `mt-2 block w-full border bg-white px-3.5 py-3 text-base text-charcoal transition-colors focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:bg-mist ${
    invalid ? "border-[#9b2c2c]" : "border-[#8a95a3]"
  }`;
}

function FieldError({ id, text }: { id: string; text: string }) {
  return (
    <p id={id} className="mt-2 text-sm text-[#9b2c2c]">
      {text}
    </p>
  );
}

function Field({
  name,
  label,
  type = "text",
  autoComplete,
  required,
  optional,
  error,
}: {
  name: EnquiryField;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-navy">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <FieldError id={`${name}-error`} text={error} />}
    </div>
  );
}
