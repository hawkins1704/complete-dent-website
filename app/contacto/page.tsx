import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/app/_components/PageHero";
import { CLINIC, IMAGE_ALT_CLINIC, SITE_IMAGES } from "@/app/_lib/site";

export const metadata: Metadata = {
  title: "Contacto — Clínica Dental en Pueblo Libre",
  description:
    "Comunícate con Complete Dent: WhatsApp, teléfono y formulario directo. Estamos en Av. Simón Bolívar 524, Pueblo Libre, Lima.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos de tu sonrisa"
        description="Resolvemos tus dudas y te asesoramos sin compromiso. Escríbenos por WhatsApp o llámanos directamente."
        image={SITE_IMAGES.contactoHero}
        imageAlt={IMAGE_ALT_CLINIC}
      />

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 space-y-10">
          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            <div className="reveal rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 space-y-6 flex flex-col">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)] mb-2">
                  Dirección
                </p>
                <p className="font-display text-xl">{CLINIC.address}</p>
                <p className="text-muted text-sm mt-1">{CLINIC.city}, {CLINIC.country}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)] mb-2">
                  Horario
                </p>
                <p className="font-display text-xl">{CLINIC.hoursLabel}</p>
                <p className="text-muted text-sm mt-1">Atención con cita previa.</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)] mb-3">
                  Llámanos / Escríbenos
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={`tel:+51${CLINIC.phone}`}
                    className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl border border-[color:var(--color-border)] hover:border-[color:var(--color-gold-light)] transition-colors"
                  >
                    <PhoneIcon className="w-5 h-5 text-[color:var(--color-gold-light)]" />
                    <span className="font-medium">{CLINIC.phoneFormatted}</span>
                  </a>
                  <a
                    href={CLINIC.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl border border-[color:var(--color-border)] hover:border-[#25D366] hover:text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    <span className="font-medium">WhatsApp</span>
                  </a>
                </div>
              </div>
              <div className="pt-2 flex flex-col gap-3 mt-auto">
                <Link
                  href="/reserva"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.02] transition-transform duration-300"
                >
                  Reservar cita online
                </Link>
                <a
                  href={CLINIC.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-sm text-muted hover:text-[color:var(--color-gold-light)] transition"
                >
                  Cómo llegar →
                </a>
              </div>
            </div>

            <div className="reveal reveal-delay-1 rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 flex flex-col">
              <h2 className="font-display text-3xl mb-2">Escríbenos</h2>
              <p className="text-muted mb-6 text-sm">
                Cuéntanos qué necesitas y te responderemos a la brevedad.
              </p>
              <ContactForm />
            </div>
          </div>

          <div className="reveal reveal-delay-2 w-full rounded-3xl overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-surface)] relative aspect-[16/7] min-h-[260px] max-h-[min(560px,70vh)]">
            <iframe
              title="Ubicación Complete Dent"
              src={CLINIC.mapsEmbed}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const message = "Hola Complete Dent, me gustaría agendar una cita.";
  const action = `https://wa.me/51${CLINIC.phone}`;
  return (
    <form
      action={action}
      method="get"
      target="_blank"
      className="grid gap-4"
    >
      <input type="hidden" name="text" value={message} />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Nombre" name="nombre" required />
        <Field label="Teléfono" name="telefono" type="tel" required />
      </div>
      <Field label="Correo (opcional)" name="email" type="email" />
      <FieldSelect
        label="Especialidad de interés"
        name="especialidad"
        options={[
          "Consulta general",
          "Ortodoncia",
          "Estética dental",
          "Implantes",
          "Endodoncia",
          "Odontopediatría",
          "Otro",
        ]}
      />
      <FieldTextarea label="Mensaje" name="mensaje" />
      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.02] transition-transform duration-300"
      >
        Enviar por WhatsApp
      </button>
      <p className="text-xs text-muted text-center">
        Al enviar abriremos WhatsApp con tu mensaje listo. No almacenamos tus datos.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="text-muted">{label}{required && " *"}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="px-4 py-3 rounded-xl bg-background border border-[color:var(--color-border)] focus:outline-none focus:border-[color:var(--color-gold-light)] transition-colors"
      />
    </label>
  );
}
function FieldTextarea({ label, name }: { label: string; name: string }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="text-muted">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="px-4 py-3 rounded-xl bg-background border border-[color:var(--color-border)] focus:outline-none focus:border-[color:var(--color-gold-light)] transition-colors resize-y"
      />
    </label>
  );
}
function FieldSelect({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="text-muted">{label}</span>
      <select
        name={name}
        className="px-4 py-3 rounded-xl bg-background border border-[color:var(--color-border)] focus:outline-none focus:border-[color:var(--color-gold-light)] transition-colors"
        defaultValue=""
      >
        <option value="" disabled>Selecciona una opción</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 0 1-1.173.078A20.317 20.317 0 0 1 5.59 9.527a.75.75 0 0 1 .078-1.173l1.293-.97c.362-.271.527-.733.417-1.173L6.272 1.788A1.125 1.125 0 0 0 5.18.937H3.75A2.25 2.25 0 0 0 1.5 3.187v3.563Z" />
    </svg>
  );
}
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.157 5.335 5.492 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l.36.572-1.001 3.66 3.755-.985.864.514z" />
    </svg>
  );
}
