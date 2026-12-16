/**
 * Appointment validation, shared by the client form and the API route.
 *
 * The browser uses it for instant feedback; the server runs exactly the same
 * rules again because anything coming from the client can be tampered with.
 * The file has no Node- or browser-only imports so it works in both places.
 */

import { serviceSlugs } from "@/data/services";

export const CLINIC_TIME_ZONE = "Asia/Kolkata";
/** How far ahead a patient may book. */
export const MAX_DAYS_AHEAD = 90;

export type AppointmentField = "name" | "phone" | "date" | "service" | "message";

/** Raw values as typed by the user. */
export type AppointmentInput = Record<AppointmentField, string>;

/** Cleaned values, safe to store. */
export type AppointmentData = {
  name: string;
  /** 10 digits, no prefix */
  phone: string;
  /** YYYY-MM-DD */
  date: string;
  service: string;
  message: string;
};

export type FieldErrors = Partial<Record<AppointmentField, string>>;

export type ValidationResult =
  | { success: true; data: AppointmentData }
  | { success: false; errors: FieldErrors };

const NAME_PATTERN = /^[\p{L}][\p{L} .'-]{1,59}$/u;
const MOBILE_PATTERN = /^[6-9]\d{9}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MESSAGE_MAX = 500;

/**
 * Today's date in IST as YYYY-MM-DD.
 * Vercel servers run in UTC, so "today" must be computed in the clinic's time
 * zone; otherwise between 00:00 and 05:30 IST the server would think it is
 * still yesterday.
 */
export function todayInClinicTz(now: Date = new Date()): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: CLINIC_TIME_ZONE }).format(now);
}

/** Adds whole days to a YYYY-MM-DD string. */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Strips spaces, dashes and an optional +91 / 91 / 0 prefix. */
export function normalisePhone(raw: string): string {
  const digits = raw.replace(/[\s()-]/g, "").replace(/^\+/, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

/** True if the string is a real calendar date (rejects 2026-02-30). */
function isRealDate(isoDate: string): boolean {
  if (!DATE_PATTERN.test(isoDate)) return false;
  const d = new Date(`${isoDate}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === isoDate;
}

function isSunday(isoDate: string): boolean {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay() === 0;
}

export function validateAppointment(
  input: Partial<Record<AppointmentField, unknown>>,
  now: Date = new Date(),
): ValidationResult {
  const errors: FieldErrors = {};
  // Coerce anything that isn't a string (e.g. a number or object sent by a
  // script) to an empty string so it fails the "required" checks cleanly.
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const name = str(input.name).replace(/\s+/g, " ");
  const phone = normalisePhone(str(input.phone));
  const date = str(input.date);
  const service = str(input.service);
  const message = str(input.message);

  if (!name) errors.name = "Please enter your name.";
  else if (!NAME_PATTERN.test(name))
    errors.name = "Name should be 2–60 letters (spaces, . ' and - allowed).";

  if (!phone) errors.phone = "Please enter your mobile number.";
  else if (!MOBILE_PATTERN.test(phone))
    errors.phone = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";

  const today = todayInClinicTz(now);
  if (!date) errors.date = "Please choose a preferred date.";
  else if (!isRealDate(date)) errors.date = "Please choose a valid date.";
  // YYYY-MM-DD strings sort the same way as dates, so string comparison works.
  else if (date < today) errors.date = "The date can't be in the past.";
  else if (date > addDays(today, MAX_DAYS_AHEAD))
    errors.date = `Please choose a date within the next ${MAX_DAYS_AHEAD} days.`;
  else if (isSunday(date)) errors.date = "We're closed on Sundays. Please pick another day.";

  if (!service) errors.service = "Please choose a service.";
  else if (!serviceSlugs.includes(service)) errors.service = "Please choose a service from the list.";

  if (message.length > MESSAGE_MAX)
    errors.message = `Message must be ${MESSAGE_MAX} characters or fewer.`;

  if (Object.keys(errors).length > 0) return { success: false, errors };
  return { success: true, data: { name, phone, date, service, message } };
}
