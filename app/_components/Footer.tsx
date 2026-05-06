import Link from "next/link";
import Logo from "@/app/_components/Logo";
import { CLINIC, SERVICES } from "@/app/_lib/site";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-[color:var(--color-surface)] border-t border-[color:var(--color-border)]">
      <div className="absolute -top-px left-0 right-0 shine-line" aria-hidden />

      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo size="lg" />
          <p className="text-sm text-muted max-w-xs">
            {CLINIC.motto}. Todas las especialidades odontológicas para tu familia, con cálido trato personal.
          </p>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[color:var(--color-gold-light)]" aria-hidden>★★★★★</span>
            <span className="text-muted">{CLINIC.rating.toFixed(1)} · {CLINIC.reviewsCount} reseñas Google</span>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-gold-light)] mb-5">Navegación</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">Inicio</Link></li>
            <li><Link href="/nosotros" className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">Nosotros</Link></li>
            <li><Link href="/servicios" className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">Servicios</Link></li>
            <li><Link href="/contacto" className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">Contacto</Link></li>
            <li><Link href="/reserva" className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">Reserva tu cita</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-gold-light)] mb-5">Especialidades</h3>
          <ul className="space-y-3 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios#${s.slug}`} className="text-foreground/80 hover:text-[color:var(--color-gold-light)] transition">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-gold-light)] mb-5">Contacto</h3>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li className="flex gap-3">
              <PinIcon className="w-4 h-4 mt-0.5 text-[color:var(--color-gold-light)] shrink-0" />
              <span>{CLINIC.address}</span>
            </li>
            <li>
              <a href={`tel:+51${CLINIC.phone}`} className="flex gap-3 hover:text-[color:var(--color-gold-light)] transition">
                <PhoneIcon className="w-4 h-4 mt-0.5 text-[color:var(--color-gold-light)] shrink-0" />
                {CLINIC.phoneFormatted}
              </a>
            </li>
            <li>
              <a href={CLINIC.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-[color:var(--color-gold-light)] transition">
                <WhatsAppIcon className="w-4 h-4 mt-0.5 text-[color:var(--color-gold-light)] shrink-0" />
                WhatsApp
              </a>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="w-4 h-4 mt-0.5 text-[color:var(--color-gold-light)] shrink-0" />
              <span>{CLINIC.hoursLabel}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--color-border)]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-6 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-muted">
          <p>© {new Date().getFullYear()} Complete Dent · Todos los derechos reservados.</p>
          <p>Pueblo Libre, Lima — Perú</p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 0 1-1.173.078A20.317 20.317 0 0 1 5.59 9.527a.75.75 0 0 1 .078-1.173l1.293-.97c.362-.271.527-.733.417-1.173L6.272 1.788A1.125 1.125 0 0 0 5.18.937H3.75A2.25 2.25 0 0 0 1.5 3.187v3.563Z" />
    </svg>
  );
}
function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.157 5.335 5.492 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l.36.572-1.001 3.66 3.755-.985.864.514zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.521-.074-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}
