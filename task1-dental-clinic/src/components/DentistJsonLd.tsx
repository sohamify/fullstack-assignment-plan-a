import { clinic, siteUrl } from "@/data/clinic";
import { services } from "@/data/services";

/**
 * schema.org Dentist structured data, built from the same clinic config the
 * page renders, so the schema always matches what users see.
 * Reviews are deliberately not marked up as AggregateRating: Google treats
 * ratings a business publishes about itself as "self-serving" and ignores or
 * penalises them for LocalBusiness types.
 */
export function DentistJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${siteUrl}/#dentist`,
    name: clinic.name,
    description: clinic.description,
    url: siteUrl,
    telephone: clinic.phone.e164,
    email: clinic.email,
    image: `${siteUrl}/og-image.jpg`,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.street,
      addressLocality: `${clinic.address.locality}, ${clinic.address.city}`,
      addressRegion: clinic.address.region,
      postalCode: clinic.address.postalCode,
      addressCountry: clinic.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.geo.latitude,
      longitude: clinic.geo.longitude,
    },
    hasMap: clinic.mapUrl,
    openingHoursSpecification: clinic.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days.map((d) => `https://schema.org/${d}`),
      opens: slot.opens,
      closes: slot.closes,
    })),
    founder: { "@type": "Person", name: clinic.doctorName, jobTitle: "Dentist (BDS, MDS)" },
    availableService: services.map((s) => ({
      "@type": "MedicalProcedure",
      name: s.name,
      description: s.description,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops a value containing "</script>" from breaking out
      // of the tag (recommended in the Next.js JSON-LD guide).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
