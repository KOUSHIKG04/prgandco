"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/kgcraft-button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "./actions";
import type { EnquiryField, EnquiryState } from "./schema";

const statusMessages: Partial<Record<EnquiryState["status"], string>> = {
  sent: "Thank you. Your message has been sent.",
  disabled:
    "The enquiry form is not accepting messages at present. Nothing was sent.",
  "rate-limited":
    "Too many messages have been sent from your connection. Please try again later. Nothing was sent.",
  rejected:
    "Your message could not be accepted. Please wait a moment and try again. Nothing was sent.",
  error:
    "Your message could not be delivered because of a technical problem. Nothing was sent. Please try again later.",
  invalid: "Please correct the highlighted fields.",
};

export function EnquiryForm({ enabled }: { enabled: boolean }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, {
    status: "idle",
  });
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
  const disabled = !enabled || pending;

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
        <p className="mb-6 rounded-card border border-rule bg-mist px-4 py-3 text-sm leading-relaxed text-charcoal">
          <strong className="font-semibold text-ink">
            The enquiry form is not yet active.
          </strong>{" "}
          Messages cannot be sent through this website at present.
        </p>
      )}

      <FieldSet disabled={disabled}>
        <legend className="sr-only">General enquiry</legend>

        <TextField
          name="name"
          label="Name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <TextField
          name="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          optional
          error={errors.phone}
        />

        <Field data-invalid={errors.message ? true : undefined}>
          <FieldLabel htmlFor="message" className="text-ink">
            Message
          </FieldLabel>
          <FieldDescription id="message-hint">
            Please do not include PAN, Aadhaar, bank details, passwords or other
            sensitive information.
          </FieldDescription>
          <Textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={2000}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`message-hint${errors.message ? " message-error" : ""}`}
            className="min-h-40"
          />
          {errors.message && (
            <FieldError id="message-error" role={undefined}>
              {errors.message}
            </FieldError>
          )}
        </Field>

        <Field
          orientation="horizontal"
          data-invalid={errors.consent ? true : undefined}
          className="items-start"
        >
          <Checkbox
            id="consent"
            name="consent"
            value="on"
            required
            disabled={disabled}
            aria-labelledby="consent-label"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1"
          />
          <div className="flex flex-col gap-2">
            <FieldLabel
              id="consent-label"
              htmlFor="consent"
              className="block font-normal leading-relaxed text-charcoal"
            >
              I have read the{" "}
              <Link href="/privacy" className="link">
                privacy notice
              </Link>{" "}
              and agree that the details above may be used to respond to this
              enquiry.
            </FieldLabel>
            {errors.consent && (
              <FieldError id="consent-error" role={undefined}>
                {errors.consent}
              </FieldError>
            )}
          </div>
        </Field>

        {/* Spam prevention: hidden from people, often filled by bots. */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="website">Leave this field empty</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <input
          ref={startedRef}
          type="hidden"
          name="startedAt"
          defaultValue=""
        />

        <div>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="h-12 px-7 tracking-wide"
          >
            {pending ? "Sending…" : "Send message"}
          </Button>
        </div>
      </FieldSet>

      <div aria-live="polite" role="status" className="mt-6 min-h-6 text-sm">
        {message && (
          <p className={success ? "text-primary" : "text-destructive"}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

function TextField({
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
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={name} className="text-ink">
        {label}{" "}
        {optional && (
          <span className="font-normal text-muted-foreground">(optional)</span>
        )}
      </FieldLabel>
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className="h-12 px-3.5"
      />
      {error && (
        <FieldError id={`${name}-error`} role={undefined}>
          {error}
        </FieldError>
      )}
    </Field>
  );
}
