import { AppointmentForm } from "@/components/AppointmentForm";
import { Icons } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { clinic } from "@/data/clinic";

const steps = [
  "Send your preferred date and treatment",
  "We call within 2 working hours to fix a time",
  "Walk in. No waiting, no surprises on the bill",
];

export function BookingSection() {
  return (
    <section id="book" aria-labelledby="book-heading" className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="book-heading"
            eyebrow="Book an appointment"
            title="Pick a day. We'll take care of the rest."
          />
          <ol className="mt-8 space-y-5">
            {steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint font-semibold text-brand-dark">
                  {i + 1}
                </span>
                <span className="pt-1.5 text-ink/85">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-3xl bg-brand p-6 text-white">
            <h3 className="font-semibold">In pain right now?</h3>
            <p className="mt-1 text-white/85">Call us and we&apos;ll fit you in the same day.</p>
            <a
              href={`tel:${clinic.phone.e164}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-brand-dark hover:bg-mint"
            >
              <Icons.Phone className="size-5" /> {clinic.phone.display}
            </a>
          </div>
        </div>

        <AppointmentForm />
      </div>
    </section>
  );
}
