import Image from "next/image";
import Link from "next/link";
import { CLINIC, SITE_IMAGES } from "@/app/_lib/site";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-20">
        <div className="reveal relative rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-8 py-14 md:px-14 md:py-16 overflow-hidden">
          <div
            aria-hidden
            className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-[color:var(--color-gold)]/15 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-16 w-[320px] h-[320px] rounded-full bg-[color:var(--color-gold-dark)]/15 blur-3xl"
          />
          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
                Reserva ahora
              </p>
              <h3 className="font-display text-3xl md:text-5xl leading-tight">
                Tu próxima sonrisa empieza con una llamada.
              </h3>
              <p className="text-muted max-w-xl">
                Agenda tu evaluación con nuestros especialistas. Resolvemos tus dudas y diseñamos un plan a tu medida.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[16/10] max-h-40 rounded-2xl overflow-hidden border border-[color:var(--color-border)] md:max-h-none md:aspect-auto md:h-44">
                <Image
                  src={SITE_IMAGES.testimonials}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-[color:var(--color-surface)] via-[color:var(--color-surface)]/20 to-transparent md:from-[color:var(--color-surface)]/80"
                />
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href="/reserva"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.03] transition-transform duration-300"
                >
                  Reservar mi cita
                </Link>
                <a
                  href={CLINIC.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full border border-[color:var(--color-border)] text-foreground hover:border-[color:var(--color-gold-light)] hover:text-[color:var(--color-gold-light)] transition-colors"
                >
                  <span>WhatsApp</span>
                  <span className="text-muted text-sm">{CLINIC.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
