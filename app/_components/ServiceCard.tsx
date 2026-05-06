import Image from "next/image";
import Link from "next/link";
import { IMAGE_ALT_CLINIC, type Service } from "@/app/_lib/site";

export default function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const delay = (index % 3) + 1;
  return (
    <article
      id={service.slug}
      className={`reveal reveal-delay-${delay} group lift relative overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] flex flex-col gap-0`}
    >
      <span
        aria-hidden
        className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[color:var(--color-gold)]/8 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
      />
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={`${service.title} · ${IMAGE_ALT_CLINIC}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-surface)] via-transparent to-transparent opacity-90"
        />
      </div>
      <div className="relative p-7 flex flex-col gap-4 flex-1">
        <h3 className="font-display text-xl text-foreground leading-tight">
          {service.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed">{service.short}</p>
        <Link
          href={`/servicios#${service.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[color:var(--color-gold-light)] transition-all duration-300 group-hover:gap-3"
        >
          Conocer más
          <ArrowIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}
