type SectionHeadingProps = {
  /** id of the H2, referenced by the section's aria-labelledby */
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
};

/** Consistent eyebrow + H2 + intro used by every section. */
export function SectionHeading({ id, eyebrow, title, intro, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold tracking-[0.14em] text-coral uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
