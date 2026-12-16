"use client";

import { useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from "react";

import { services } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import type { AppointmentResponse } from "@/lib/types";
import {
  MAX_DAYS_AHEAD,
  addDays,
  todayInClinicTz,
  validateAppointment,
  type AppointmentField,
  type AppointmentInput,
  type FieldErrors,
} from "@/lib/validation";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const noopSubscribe = () => () => {};

const emptyForm: AppointmentInput = { name: "", phone: "", date: "", service: "", message: "" };

const inputClass =
  "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink shadow-sm outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-2 focus:ring-brand/25 disabled:opacity-60";

export function AppointmentForm() {
  const [values, setValues] = useState<AppointmentInput>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  // A ref (not state) so a fast double-click is blocked even before React
  // re-renders with the button disabled.
  const inFlight = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  // The page is pre-rendered at build time, so "today" must come from the
  // browser, not the build (a build-time date would go stale and cause a
  // hydration mismatch). useSyncExternalStore renders "" on the server and
  // during hydration, then the real date. The date picker's min/max is only
  // a convenience; the real check is validateAppointment on both sides.
  const today = useSyncExternalStore(noopSubscribe, todayInClinicTz, () => "");
  const dateBounds = today ? { min: today, max: addDays(today, MAX_DAYS_AHEAD) } : undefined;

  const submitting = status.state === "submitting";

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const field = e.target.name as AppointmentField;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    // Clear a field's error as soon as the user starts fixing it.
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function focusFirstError(fieldErrors: FieldErrors) {
    const first = Object.keys(fieldErrors)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;

    const result = validateAppointment(values);
    if (!result.success) {
      setErrors(result.errors);
      setStatus({ state: "idle" });
      focusFirstError(result.errors);
      return;
    }

    inFlight.current = true;
    setStatus({ state: "submitting" });

    const honeypot = new FormData(e.currentTarget).get("website");

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot ?? "" }),
      });
      const data = (await res.json()) as AppointmentResponse;

      if (data.ok) {
        setStatus({ state: "success", message: data.message });
        setValues(emptyForm);
        setErrors({});
        trackEvent("generate_lead", { form: "appointment", service: result.data.service });
      } else {
        if (data.errors) {
          setErrors(data.errors);
          focusFirstError(data.errors);
        }
        setStatus({ state: "error", message: data.message });
      }
    } catch {
      setStatus({
        state: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    } finally {
      inFlight.current = false;
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-mint text-2xl text-brand">
          ✓
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Request received</h3>
        <p className="mt-3 leading-relaxed text-muted">{status.message}</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-6 rounded-full border border-ink/15 px-6 py-3 font-semibold text-ink hover:border-brand hover:text-brand"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  const fieldProps = (field: AppointmentField) => ({
    id: `appt-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange,
    disabled: submitting,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `appt-${field}-error` : undefined,
    className: `${inputClass} ${errors[field] ? "border-coral" : "border-line"}`,
  });

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className="rounded-3xl bg-white p-6 shadow-lg sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="appt-name" className="text-sm font-semibold text-ink">
            Full name <span className="text-coral">*</span>
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" placeholder="e.g. Priya Kulkarni" required />
          <FieldError field="name" message={errors.name} />
        </div>

        <div>
          <label htmlFor="appt-phone" className="text-sm font-semibold text-ink">
            Mobile number <span className="text-coral">*</span>
          </label>
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98765 43210"
            maxLength={16}
            required
          />
          <FieldError field="phone" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="appt-date" className="text-sm font-semibold text-ink">
            Preferred date <span className="text-coral">*</span>
          </label>
          <input {...fieldProps("date")} type="date" min={dateBounds?.min} max={dateBounds?.max} required />
          <FieldError field="date" message={errors.date} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="appt-service" className="text-sm font-semibold text-ink">
            Service <span className="text-coral">*</span>
          </label>
          <select {...fieldProps("service")} required>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
          <FieldError field="service" message={errors.service} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="appt-message" className="text-sm font-semibold text-ink">
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            {...fieldProps("message")}
            rows={3}
            maxLength={500}
            placeholder="Anything we should know? e.g. tooth pain since 2 days, prefer evening slot"
          />
          <FieldError field="message" message={errors.message} />
        </div>
      </div>

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="appt-website">Website</label>
        <input id="appt-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.state === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-semibold text-white shadow-md shadow-brand/20 transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <span
              className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
            Sending…
          </>
        ) : (
          "Request appointment"
        )}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        We&apos;ll call you to confirm the time. Your details are only used for this booking.
      </p>
    </form>
  );
}

function FieldError({ field, message }: { field: AppointmentField; message?: string }) {
  if (!message) return null;
  return (
    <p id={`appt-${field}-error`} className="mt-1.5 text-sm font-medium text-coral">
      {message}
    </p>
  );
}
