export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex flex-col gap-4 max-w-2xl ${
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
      }`}
    >
      {eyebrow && (
        <span className="reveal text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
          {eyebrow}
        </span>
      )}
      <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl leading-tight">
        {title}
      </h2>
      {description && (
        <p className="reveal reveal-delay-2 text-muted text-base md:text-lg max-w-xl">
          {description}
        </p>
      )}
      <span className="reveal reveal-delay-2 block w-16 h-px bg-gold-gradient mt-2" aria-hidden />
    </div>
  );
}
