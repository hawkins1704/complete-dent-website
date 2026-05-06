import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/app/_components/PageHero";
import { CLINIC, IMAGE_ALT_CLINIC, SITE_IMAGES } from "@/app/_lib/site";

export const metadata: Metadata = {
  title: "Reserva tu cita online",
  description:
    "Agenda tu cita en Complete Dent en pocos clics. Elige el día y la hora que mejor te acomode con nuestros especialistas.",
  alternates: { canonical: "/reserva" },
};

const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL ?? "";

export default function ReservaPage() {
  return (
    <>
      <PageHero
        eyebrow="Reserva tu cita"
        title="Agenda en línea, en minutos."
        description="Selecciona el horario que mejor te convenga. Te enviaremos la confirmación al correo y a tu WhatsApp."
        image={SITE_IMAGES.reservaHero}
        imageAlt={IMAGE_ALT_CLINIC}
      />

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-[1.5fr_1fr] gap-8">
          <div className="reveal rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] overflow-hidden min-h-[640px]">
            {CALENDLY_URL ? (
              <iframe
                title="Reserva tu cita en Complete Dent"
                src={CALENDLY_URL}
                className="w-full h-[720px] border-0"
                loading="lazy"
              />
            ) : (
              <div className="h-full grid place-items-center text-center p-10">
                <div className="space-y-5 max-w-md">
                  <span className="inline-grid place-items-center w-14 h-14 rounded-full bg-gold-gradient text-background mx-auto">
                    <CalendarIcon className="w-7 h-7" />
                  </span>
                  <h2 className="font-display text-2xl">Reserva por WhatsApp mientras activamos el calendario</h2>
                  <p className="text-muted text-sm">
                    Estamos integrando el calendario online. Por ahora, escríbenos por WhatsApp y un asesor confirmará tu cita.
                  </p>
                  <a
                    href={CLINIC.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.02] transition-transform duration-300"
                  >
                    Reservar por WhatsApp
                  </a>
                  <p className="text-xs text-muted">
                    O llámanos al{" "}
                    <a href={`tel:+51${CLINIC.phone}`} className="text-[color:var(--color-gold-light)]">
                      {CLINIC.phoneFormatted}
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>

          <aside className="reveal reveal-delay-1 space-y-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
              <Image
                src={SITE_IMAGES.reservaAside}
                alt={IMAGE_ALT_CLINIC}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"
              />
            </div>
            <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7">
              <h3 className="font-display text-xl mb-3">Antes de tu cita</h3>
              <ul className="space-y-3 text-sm text-foreground/85">
                <Tip>Llega 10 min antes para registrarte.</Tip>
                <Tip>Trae tus radiografías recientes si las tienes.</Tip>
                <Tip>Cuéntanos sobre alergias o medicamentos.</Tip>
                <Tip>Si necesitas reagendar, avísanos con anticipación.</Tip>
              </ul>
            </div>

            <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7">
              <h3 className="font-display text-xl mb-3">Información de la clínica</h3>
              <dl className="space-y-3 text-sm">
                <Row k="Dirección" v={CLINIC.address} />
                <Row k="Horario" v={CLINIC.hoursLabel} />
                <Row k="Teléfono" v={CLINIC.phoneFormatted} />
                <Row k="WhatsApp" v="Atención inmediata" />
              </dl>
            </div>

            <div className="rounded-3xl border border-[color:var(--color-border)] bg-gold-gradient text-background p-7">
              <h3 className="font-display text-xl mb-2">¿Primera visita?</h3>
              <p className="text-sm opacity-90">
                Tu primera evaluación incluye revisión clínica completa y plan de tratamiento personalizado, sin compromiso.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[color:var(--color-gold-light)] shrink-0" />
      <span>{children}</span>
    </li>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right text-foreground">{v}</dd>
    </div>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25m10.5-2.25V5.25m-13.5 3.75h16.5M5.25 21h13.5A1.5 1.5 0 0 0 20.25 19.5V6.75A1.5 1.5 0 0 0 18.75 5.25H5.25A1.5 1.5 0 0 0 3.75 6.75V19.5A1.5 1.5 0 0 0 5.25 21z" />
    </svg>
  );
}
