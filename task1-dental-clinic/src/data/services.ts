/**
 * Services offered by the clinic.
 * The Services section and the appointment form's dropdown both render from
 * this array, and the API validates the submitted `service` against the same
 * slugs, so the three can never drift apart.
 */

export type ServiceIcon =
  | "checkup"
  | "rootCanal"
  | "implant"
  | "aligner"
  | "whitening"
  | "kids";

export type Service = {
  slug: string;
  name: string;
  description: string;
  /** Starting price in INR, shown as "From ₹…" */
  priceFrom: number;
  duration: string;
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    slug: "checkup-cleaning",
    name: "Check-up & Cleaning",
    description:
      "A thorough exam, digital X-rays when needed, and professional scaling and polishing to keep gums healthy.",
    priceFrom: 800,
    duration: "45 min",
    icon: "checkup",
  },
  {
    slug: "root-canal",
    name: "Painless Root Canal",
    description:
      "Single-sitting rotary root canal treatment under local anaesthesia to save an infected tooth.",
    priceFrom: 4500,
    duration: "60–90 min",
    icon: "rootCanal",
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    description:
      "Titanium implants with natural-looking crowns to replace missing teeth for good, planned with 3D scans.",
    priceFrom: 25000,
    duration: "2–3 visits",
    icon: "implant",
  },
  {
    slug: "clear-aligners",
    name: "Braces & Clear Aligners",
    description:
      "Straighten teeth with metal, ceramic or near-invisible clear aligners, with a digital preview of your result.",
    priceFrom: 35000,
    duration: "6–18 months",
    icon: "aligner",
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    description:
      "In-clinic whitening that lifts stains from tea, coffee and age by several shades in a single visit.",
    priceFrom: 6000,
    duration: "60 min",
    icon: "whitening",
  },
  {
    slug: "kids-dentistry",
    name: "Kids' Dentistry",
    description:
      "Friendly, unhurried visits for children: fluoride, sealants, fillings and habit counselling.",
    priceFrom: 600,
    duration: "30 min",
    icon: "kids",
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getServiceName(slug: string): string {
  return services.find((s) => s.slug === slug)?.name ?? slug;
}
