/**
 * Single source of truth for clinic details.
 * Used by the header, footer, JSON-LD schema, metadata and WhatsApp button,
 * so a phone number or address only ever needs changing in one place.
 * All details are fictional.
 */

export type OpeningHours = {
  /** schema.org day names, e.g. "Monday" */
  days: string[];
  /** Human-readable label for the footer, e.g. "Mon – Sat" */
  label: string;
  /** 24h "HH:MM" */
  opens: string;
  closes: string;
};

export const clinic = {
  name: "Dr. Nilanjana's Dental Care",
  shortName: "Dr. Nilanjana's",
  doctorName: "Dr. Nilanjana Deshmukh",
  description:
    "Gentle, modern dental care in Kothrud, Pune: check-ups, painless root canals, implants and aligners by Dr. Nilanjana Deshmukh. Book online today.",
  // Placeholder number in the reserved fictional 98765 range.
  phone: {
    display: "+91 98765 43210",
    e164: "+919876543210",
    whatsapp: "919876543210",
  },
  email: "hello@drnilanjanadental.example",
  address: {
    street: "2nd Floor, Sai Sharanam Complex, Paud Road",
    locality: "Kothrud",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411038",
    country: "IN",
  },
  // Approximate coordinates of Kothrud, Pune.
  geo: { latitude: 18.5074, longitude: 73.8077 },
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      label: "Mon – Sat (morning)",
      opens: "10:00",
      closes: "14:00",
    },
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      label: "Mon – Sat (evening)",
      opens: "17:00",
      closes: "21:00",
    },
  ] satisfies OpeningHours[],
  closedNote: "Sunday closed (emergencies by phone)",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Kothrud%2C+Pune",
} as const;

/** Full address on one line, for the footer and schema. */
export const fullAddress = [
  clinic.address.street,
  clinic.address.locality,
  `${clinic.address.city} ${clinic.address.postalCode}`,
  clinic.address.region,
].join(", ");

/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL in Vercel to the production
 * domain. VERCEL_PROJECT_PRODUCTION_URL is set automatically by Vercel and is
 * used as a fallback so canonical/OG/sitemap URLs are correct on first deploy.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Pre-filled WhatsApp chat link. */
export const whatsappUrl = `https://wa.me/${clinic.phone.whatsapp}?text=${encodeURIComponent(
  "Hi Dr. Nilanjana's Dental Care, I'd like to book an appointment.",
)}`;

/** Formats "17:00" as "5:00 PM". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${suffix}`;
}
