import { Icons } from "@/components/Icons";
import { clinic, formatTime, fullAddress } from "@/data/clinic";

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-white">
            <Icons.Tooth className="size-7 text-mint" />
            <span className="font-display text-xl font-semibold">{clinic.name}</span>
          </div>
          <p className="mt-4 max-w-sm leading-relaxed">
            Gentle, modern dentistry for families in Kothrud and West Pune.
          </p>
          <h2 id="contact-heading" className="sr-only">
            Contact and opening hours
          </h2>
        </div>

        <div>
          <h3 className="font-semibold text-white">Visit us</h3>
          <address className="mt-4 space-y-3 not-italic">
            <p className="flex gap-3">
              <Icons.MapPin className="mt-0.5 size-5 shrink-0 text-mint" />
              <a href={clinic.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {fullAddress}
              </a>
            </p>
            <p className="flex gap-3">
              <Icons.Phone className="mt-0.5 size-5 shrink-0 text-mint" />
              <a href={`tel:${clinic.phone.e164}`} className="font-semibold text-white hover:underline">
                {clinic.phone.display}
              </a>
            </p>
            <p className="pl-8">
              <a href={`mailto:${clinic.email}`} className="hover:text-white">
                {clinic.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h3 className="font-semibold text-white">Opening hours</h3>
          <ul className="mt-4 space-y-3">
            {clinic.openingHours.map((slot) => (
              <li key={slot.label} className="flex gap-3">
                <Icons.Clock className="mt-0.5 size-5 shrink-0 text-mint" />
                <span>
                  <span className="block text-white">{slot.label}</span>
                  {formatTime(slot.opens)} – {formatTime(slot.closes)}
                </span>
              </li>
            ))}
            <li className="pl-8">{clinic.closedNote}</li>
          </ul>
          <a
            href={`tel:${clinic.phone.e164}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 font-semibold text-brand-dark hover:bg-white"
          >
            <Icons.Phone className="size-5" /> Tap to call
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-white/60 sm:px-6">
          © {clinic.name}. A fictional clinic built for a developer assignment.
        </p>
      </div>
    </footer>
  );
}
