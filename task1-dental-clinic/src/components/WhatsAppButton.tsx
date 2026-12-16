import { Icons } from "@/components/Icons";
import { whatsappUrl } from "@/data/clinic";

/** Floating button that opens WhatsApp with a pre-filled booking message. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#1f8f4e] text-white shadow-xl transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f8f4e] sm:right-6 sm:bottom-6"
    >
      <Icons.WhatsApp className="size-7" />
    </a>
  );
}
