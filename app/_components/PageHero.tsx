import Image from "next/image";
import { IMAGE_ALT_CLINIC } from "@/app/_lib/site";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = IMAGE_ALT_CLINIC,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-[color:var(--color-background)]/78"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-[color:var(--color-background)]/55 to-[color:var(--color-background)]/88"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[1] hero-glow opacity-[0.35]"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-5 lg:px-8 text-center space-y-5">
          <p className="reveal text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
            {eyebrow}
          </p>
          <h1 className="reveal reveal-delay-1 font-display text-5xl md:text-6xl leading-[1.05] text-[color:var(--color-foreground)]">
            {title}
          </h1>
          {description && (
            <p className="reveal reveal-delay-2 text-lg text-[color:var(--color-muted)] max-w-2xl mx-auto">
              {description}
            </p>
          )}
          <span
            className="reveal reveal-delay-2 mx-auto block w-16 h-px bg-gold-gradient mt-2"
            aria-hidden
          />
        </div>
      </section>
    );
  }

  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
      <div aria-hidden className="absolute inset-0 hero-glow" />
      <div className="relative mx-auto max-w-5xl px-5 lg:px-8 text-center space-y-5">
        <p className="reveal text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
          {eyebrow}
        </p>
        <h1 className="reveal reveal-delay-1 font-display text-5xl md:text-6xl leading-[1.05]">
          {title}
        </h1>
        {description && (
          <p className="reveal reveal-delay-2 text-lg text-muted max-w-2xl mx-auto">
            {description}
          </p>
        )}
        <span
          className="reveal reveal-delay-2 mx-auto block w-16 h-px bg-gold-gradient mt-2"
          aria-hidden
        />
      </div>
    </section>
  );
}
