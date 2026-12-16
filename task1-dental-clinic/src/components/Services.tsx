import { ServiceIconView } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/services";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Everything your smile needs, under one roof"
          intro="Modern equipment, strict sterilisation and a dentist who explains before she treats."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.slug}
              className="group flex flex-col rounded-3xl border border-line bg-cream p-6 transition-shadow hover:shadow-lg sm:p-7"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-mint text-brand">
                <ServiceIconView name={service.icon} className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink">{service.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{service.description}</p>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="font-semibold text-ink">From {inr.format(service.priceFrom)}</span>
                <span className="text-muted">{service.duration}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
