import Image from "next/image";

import doctorImage from "@/assets/doctor.jpg";
import { Icons } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { clinic } from "@/data/clinic";

const credentials = [
  "BDS, MDS (Prosthodontics) – Pune",
  "14+ years of clinical practice",
  "Certified in implantology & clear aligners",
  "Member, Indian Dental Association",
];

const stats = [
  { value: "14+", label: "Years in practice" },
  { value: "8,000+", label: "Patients treated" },
  { value: "1,200+", label: "Root canals" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <Image
            src={doctorImage}
            alt={`${clinic.doctorName}, lead dentist, smiling in a white coat with a stethoscope`}
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 384px"
            className="aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-xl"
          />
          <div className="absolute -right-2 -bottom-5 rounded-2xl bg-brand px-5 py-4 text-white shadow-lg sm:-right-5">
            <p className="font-display text-2xl font-semibold">Since 2012</p>
            <p className="text-sm text-white/85">caring for Kothrud</p>
          </div>
        </div>

        <div>
          <SectionHeading
            id="about-heading"
            eyebrow="About the doctor"
            title={`Meet ${clinic.doctorName}`}
          />
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Dr. Nilanjana grew up in Kothrud and opened the clinic in 2012 with one idea: nobody
              should be afraid of the dentist. She takes time to show you your X-rays, talks through
              every option and its cost, and only then starts treatment.
            </p>
            <p>
              She specialises in prosthodontics (crowns, bridges and implants) and leads a team of
              three dentists and hygienists trained in pain-free techniques.
            </p>
          </div>

          <h3 className="mt-8 text-lg font-semibold text-ink">Qualifications</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-2 text-ink/85">
                <Icons.Check className="mt-1 size-4 shrink-0 text-brand" /> {c}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="order-first font-display text-2xl font-semibold text-brand sm:text-3xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
