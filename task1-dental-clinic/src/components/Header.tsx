"use client";

import { useEffect, useState } from "react";

import { Icons } from "@/components/Icons";
import { clinic } from "@/data/clinic";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape, and if the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-brand" onClick={close}>
          <Icons.Tooth className="size-7 shrink-0" />
          <span className="font-display text-lg leading-tight font-semibold text-ink sm:text-xl">
            {clinic.shortName}
            <span className="block text-xs font-sans font-medium tracking-wide text-muted">
              Dental Care · Kothrud
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[15px] font-medium text-ink/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-brand">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#book"
            aria-label="Book Appointment"
            className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-5"
          >
            Book<span className="hidden sm:inline"> Appointment</span>
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-sand md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Icons.Close className="size-6" /> : <Icons.Menu className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-cream px-4 pb-5 md:hidden"
      >
        <ul className="flex flex-col py-2 text-base font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close} className="block py-3 hover:text-brand">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#book"
          onClick={close}
          className="block rounded-full bg-brand px-5 py-3 text-center font-semibold text-white"
        >
          Book Appointment
        </a>
      </nav>
    </header>
  );
}
