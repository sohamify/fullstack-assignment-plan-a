import Image from "next/image";

import { Icons } from "@/components/Icons";
import { clinic } from "@/data/clinic";
import heroImage from "@/assets/hero-clinic.jpg";

const highlights = ["Painless, single-sitting RCT", "Evening slots till 9 PM", "Transparent pricing"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-20 lg:gap-16">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-sm font-medium text-brand-dark">
            <Icons.MapPin className="size-4" /> Paud Road, Kothrud, Pune
          </p>
          <h1 className="font-display text-[2.1rem] leading-[1.1] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
            Gentle dental care in Kothrud, for the whole family
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            From routine check-ups to implants and clear aligners, {clinic.doctorName} and her team
            make every visit calm, clear and comfortable. No surprises on the bill.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-brand/20 transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Book an appointment <Icons.Arrow className="size-5" />
            </a>
            <a
              href={`tel:${clinic.phone.e164}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <Icons.Phone className="size-5" /> Call {clinic.phone.display}
            </a>
          </div>

          <ul className="mt-8 grid gap-2 text-sm text-ink/80 sm:grid-cols-3 sm:gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Icons.Check className="mt-0.5 size-4 shrink-0 text-brand" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] bg-mint" aria-hidden="true" />
          <Image
            src={heroImage}
            alt="Bright treatment room at Dr. Nilanjana's Dental Care with a modern dental chair"
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 100vw"
            className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg sm:left-6">
            <div className="flex text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Icons.Star key={i} className="size-4" />
              ))}
            </div>
            <p className="text-sm font-semibold text-ink">
              4.9 / 5 <span className="font-normal text-muted">from 600+ patients</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
