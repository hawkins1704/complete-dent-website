import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/_components/PageHero";
import CtaBand from "@/app/_components/CtaBand";
import Counter from "@/app/_components/Counter";
import { CLINIC, IMAGE_ALT_CLINIC, SITE_IMAGES } from "@/app/_lib/site";

export const metadata: Metadata = {
  title: "Nosotros — Clínica Dental en Pueblo Libre",
  description:
    "Conoce a Complete Dent: un equipo de especialistas comprometidos con tu salud oral. Profesionalismo, calidez humana y tecnología en Pueblo Libre, Lima.",
  alternates: { canonical: "/nosotros" },
};

const VALUES = [
  {
    title: "Profesionalismo",
    text: "Especialistas certificados en cada disciplina, con formación continua y protocolos clínicos rigurosos.",
  },
  {
    title: "Empatía",
    text: "Cada paciente es escuchado con atención. Diseñamos planes personalizados a tu ritmo y comodidad.",
  },
  {
    title: "Transparencia",
    text: "Te explicamos cada paso, presupuesto y alternativas. Sin sorpresas en el camino.",
  },
  {
    title: "Excelencia",
    text: "Atención meticulosa al detalle y materiales de la más alta calidad para resultados duraderos.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Acerca de nosotros"
        title="Una clínica dedicada a tu sonrisa"
        description="Más que una clínica dental: somos un equipo apasionado por brindar salud, confianza y bienestar a nuestros pacientes en Pueblo Libre."
        image={SITE_IMAGES.nosotrosHero}
        imageAlt={IMAGE_ALT_CLINIC}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-start">
          <div className="reveal space-y-5">
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
              Nuestra historia
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Hecho con cuidado, pensado para ti.
            </h2>
            <p className="text-muted leading-relaxed">
              En Complete Dent creemos que una sonrisa saludable transforma vidas. Por eso hemos reunido a un grupo de especialistas comprometidos con la odontología moderna, integrando ciencia, arte y un trato humano excepcional.
            </p>
            <p className="text-muted leading-relaxed">
              Cada tratamiento se planifica con precisión, escuchándote primero. Queremos que cada visita se sienta como un momento de cuidado para ti, no como una obligación.
            </p>
          </div>
          <div className="reveal reveal-delay-2 space-y-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
              <Image
                src={SITE_IMAGES.nosotrosHistoria}
                alt={IMAGE_ALT_CLINIC}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-tr from-background/30 via-transparent to-transparent"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: 10, s: "+", l: "Años cuidándote" },
                { v: 5000, s: "+", l: "Sonrisas atendidas" },
                { v: 9, s: "", l: "Especialidades" },
                { v: 5.0, s: "★", l: "Calificación", d: 1 },
              ].map((item) => (
                <div
                  key={item.l}
                  className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7 text-center"
                >
                  <div className="font-display text-4xl text-gold-gradient">
                    <Counter to={item.v} suffix={item.s} decimals={item.d} />
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted mt-2">
                    {item.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[color:var(--color-surface)]/40 border-y border-[color:var(--color-border)]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="reveal text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
              Nuestros valores
            </span>
            <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl">
              Lo que nos define
            </h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className={`reveal reveal-delay-${i + 1} lift rounded-2xl border border-[color:var(--color-border)] bg-background p-7`}
              >
                <span className="block w-10 h-px bg-gold-gradient mb-5" />
                <h3 className="font-display text-xl mb-3">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal space-y-5">
            <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
              Visítanos
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Te esperamos en el corazón de Pueblo Libre.
            </h2>
            <p className="text-muted leading-relaxed">
              Nuestra clínica se ubica en una zona accesible y cómoda. Atendemos con cita previa para brindarte una experiencia tranquila y dedicada.
            </p>
            <ul className="space-y-3 text-foreground/85">
              <li>📍 {CLINIC.address}</li>
              <li>🕒 {CLINIC.hoursLabel}</li>
              <li>📞 {CLINIC.phoneFormatted}</li>
            </ul>
            <Link
              href="/reserva"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.03] transition-transform duration-300"
            >
              Agendar mi cita
            </Link>
          </div>
          <div className="reveal reveal-delay-2 rounded-3xl overflow-hidden border border-[color:var(--color-border)] aspect-[4/3] bg-[color:var(--color-surface)]">
            <iframe
              title="Ubicación Complete Dent"
              src={CLINIC.mapsEmbed}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
