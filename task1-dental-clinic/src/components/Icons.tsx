import type { JSX, SVGProps } from "react";

import type { ServiceIcon } from "@/data/services";

/**
 * Small inline SVG icons. Inline SVG avoids an icon library dependency and
 * extra network requests. All are decorative (aria-hidden); the text next to
 * them carries the meaning.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

const Tooth = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7 .5 2.5 1 5.5 2.5 5.5S9.5 17 12 17s2.5 3.5 4 3.5 2-3 2.5-5.5 2-4 2-7c0-2.5-1.5-4.5-4-4.5-2 0-2.5 1-4.5 1s-2.5-1-4.5-1Z" />
  </Svg>
);

const serviceIcons: Record<ServiceIcon, (p: IconProps) => JSX.Element> = {
  checkup: (p) => (
    <Svg {...p}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" />
    </Svg>
  ),
  rootCanal: (p) => (
    <Svg {...p}>
      <path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7 .5 2.5 1 5.5 2.5 5.5S9.5 17 12 17s2.5 3.5 4 3.5 2-3 2.5-5.5 2-4 2-7c0-2.5-1.5-4.5-4-4.5-2 0-2.5 1-4.5 1s-2.5-1-4.5-1Z" />
      <path d="M10 9.5v5M14 9.5v5" />
    </Svg>
  ),
  implant: (p) => (
    <Svg {...p}>
      <path d="M7 3.5h10c0 3-1.5 4.5-5 4.5S7 6.5 7 3.5Z" />
      <path d="M9 10.5h6M9.5 13.5h5M10 16.5h4M11 19.5h2" />
    </Svg>
  ),
  aligner: (p) => (
    <Svg {...p}>
      <path d="M3.5 9c2.5 3 5.5 4.5 8.5 4.5s6-1.5 8.5-4.5" />
      <path d="M6 11.2v-2M9 12.8v-2.6M12 13.5v-3M15 12.8v-2.6M18 11.2v-2" />
    </Svg>
  ),
  whitening: (p) => (
    <Svg {...p}>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  ),
  kids: (p) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 14c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2" />
      <path d="M9 9.5h.01M15 9.5h.01" strokeWidth={2.5} />
    </Svg>
  ),
};

export function ServiceIconView({ name, ...props }: IconProps & { name: ServiceIcon }) {
  const Icon = serviceIcons[name];
  return <Icon {...props} />;
}

export const Icons = {
  Tooth,
  Phone: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z" />
    </Svg>
  ),
  Clock: (p: IconProps) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  ),
  MapPin: (p: IconProps) => (
    <Svg {...p}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  ),
  Check: (p: IconProps) => (
    <Svg {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  ),
  Menu: (p: IconProps) => (
    <Svg {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  ),
  Close: (p: IconProps) => (
    <Svg {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  ),
  Arrow: (p: IconProps) => (
    <Svg {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  ),
  Star: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
      <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  ),
  WhatsApp: (p: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  ),
};
