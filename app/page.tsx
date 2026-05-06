import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/app/_components/SectionHeader";
import ServiceCard from "@/app/_components/ServiceCard";
import CtaBand from "@/app/_components/CtaBand";
import Counter from "@/app/_components/Counter";
import { CLINIC, IMAGE_ALT_CLINIC, SERVICES, SITE_IMAGES, SITE_URL } from "@/app/_lib/site";

const TESTIMONIALS = [
  {
    name: "Lissy Villanueva",
    text: "Me encantó la atención, el doctor es súper amable y considerado. Estuvo pendiente de cualquier molestia. ¡Súper recomiendo el trabajo!",
    rating: 5,
  },
  {
    name: "Isabel García",
    text: "Excelente atención. Muy profesional, amable y cuidadosa en cada detalle. Me sentí tranquila y en buenas manos desde el primer momento.",
    rating: 5,
  },
  {
    name: "Jas E.C.",
    text: "Excelente atención, muy profesional y amable. Me explicó todo con paciencia y claridad. Totalmente recomendado.",
    rating: 5,
  },
];

const REASONS = [
  {
    title: "+10 años de experiencia",
    text: "Especialistas certificados en cada área odontológica.",
  },
  {
    title: "Tecnología moderna",
    text: "Equipos digitales para diagnósticos precisos y tratamientos cómodos.",
  },
  {
    title: "Trato cálido y personal",
    text: "Cada paciente recibe un plan a su medida, sin sorpresas.",
  },
  {
    title: "Todas las especialidades",
    text: "Soluciones completas para ti y tu familia bajo un mismo techo.",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC.name,
    description: `${CLINIC.tagline}. ${CLINIC.motto}.`,
    url: SITE_URL,
    telephone: `+51${CLINIC.phone}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Simón Bolívar 524",
      addressLocality: "Pueblo Libre",
      addressRegion: "Lima",
      postalCode: "15083",
      addressCountry: "PE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CLINIC.geo.lat,
      longitude: CLINIC.geo.lng,
    },
    openingHours: ["Mo-Sa 09:00-23:00"],
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CLINIC.rating,
      reviewCount: CLINIC.reviewsCount,
    },
    sameAs: [CLINIC.mapsLink],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />
      <ServiceStripMarquee />
      <ServicesPreview />
      <WhyUs />
      <Stats />
      <Testimonials />
      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 z-0">
        <Image
          src={SITE_IMAGES.hero}
          alt={IMAGE_ALT_CLINIC}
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
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,rgba(201,169,97,0.08),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-[color:var(--color-gold)] to-transparent opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-7">
          <div className="reveal inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)]/55 backdrop-blur-md">
            <span className="text-[color:var(--color-gold-light)] text-xs">★★★★★</span>
            <span className="text-xs text-[color:var(--color-muted)]">
              {CLINIC.rating.toFixed(1)} en Google · {CLINIC.reviewsCount} reseñas
            </span>
          </div>

          

          <h1 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl leading-[1.05] text-[color:var(--color-foreground)]">
            Tu sonrisa
            <br />
            <span className="text-gold-gradient italic" style={{ fontFamily: "var(--font-script)" }}>
              nos hace feliz
            </span>
          </h1>

          <p className="reveal reveal-delay-2 text-lg text-[color:var(--color-muted)] max-w-2xl">
            Clínica dental en Pueblo Libre con todas las especialidades que tú y tu familia necesitan.
            Protegemos en forma integral tu salud oral con un trato cálido y personalizado.
          </p>

          <div className="reveal reveal-delay-3 flex flex-wrap gap-3 pt-2 justify-center">
            <Link
              href="/reserva"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gold-gradient text-background font-semibold uppercase tracking-wide hover:scale-[1.03] transition-transform duration-300 shadow-[0_15px_45px_-12px_rgba(201,169,97,0.5)]"
            >
              Separa tu cita
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)]/35 backdrop-blur-md text-[color:var(--color-foreground)] hover:border-[color:var(--color-gold-light)] hover:text-[color:var(--color-gold-light)] transition-colors"
            >
              Ver especialidades
            </Link>
          </div>

          <ul className="reveal reveal-delay-4 grid grid-cols-3 gap-6 pt-4 w-full max-w-md text-center">
            {[
              ["+10", "años"],
              ["+15", "especialistas"],
              ["+5K", "sonrisas"],
            ].map(([n, l]) => (
              <li key={l} className="flex flex-col items-center">
                <span className="font-display text-3xl text-[color:var(--color-gold-light)]">{n}</span>
                <span className="text-xs uppercase tracking-widest text-[color:var(--color-muted)] mt-1">{l}</span>
              </li>
            ))}
          </ul>

          <div className="reveal reveal-delay-4 w-full max-w-lg mx-auto rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)]/45 backdrop-blur-md px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <p className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">Atención</p>
              <p className="font-display text-base text-[color:var(--color-foreground)]">Lun – Sáb · 9 AM – 11 PM</p>
            </div>
            <Link
              href="/contacto"
              className="text-xs uppercase tracking-widest text-[color:var(--color-gold-light)] shrink-0"
            >
              Visítanos →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceStripMarquee() {
  const items = [...SERVICES, ...SERVICES];
  return (
    <div className="relative overflow-hidden border-y border-[color:var(--color-border)] bg-[color:var(--color-surface)]/40 py-5">
      <div className="flex w-max gap-12 animate-marquee">
        {items.map((s, i) => (
          <span
            key={`${s.slug}-${i}`}
            className="text-xs md:text-sm tracking-[0.4em] uppercase text-muted whitespace-nowrap flex items-center gap-12"
          >
            {s.title}
            <span className="text-[color:var(--color-gold)]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ServicesPreview() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Especialidades"
          title="Soluciones completas para toda tu familia"
          description="Contamos con todas las especialidades que tú y tu familia necesitan, protegiendo en forma integral tu salud oral."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>

        <div className="reveal mt-12 flex justify-center">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[color:var(--color-gold-light)] hover:text-foreground transition"
          >
            Ver todas las especialidades →
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative py-24 md:py-32 bg-[color:var(--color-surface)]/40 border-y border-[color:var(--color-border)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <span className="reveal text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
              ¿Por qué elegirnos?
            </span>
            <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl leading-tight">
              Atención odontológica con
              <span className="text-gold-gradient"> calidez humana</span> y precisión clínica.
            </h2>
            <p className="reveal reveal-delay-2 text-muted">
              En Complete Dent combinamos profesionalismo, tecnología y un trato cercano para que cada visita sea una experiencia agradable. Nuestro equipo te acompaña en cada paso.
            </p>
            <Link
              href="/nosotros"
              className="reveal reveal-delay-3 inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-[color:var(--color-gold-light)] hover:text-foreground transition"
            >
              Conoce a nuestro equipo →
            </Link>
          </div>
          <div className="space-y-6">
            <div className="reveal reveal-delay-2 relative aspect-[4/5] max-h-[420px] rounded-2xl overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
              <Image
                src={SITE_IMAGES.whyUs}
                alt={IMAGE_ALT_CLINIC}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
              />
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {REASONS.map((r, i) => (
                <li
                  key={r.title}
                  className={`reveal reveal-delay-${i + 1} lift rounded-2xl border border-[color:var(--color-border)] bg-background p-6`}
                >
                  <span className="inline-grid place-items-center w-10 h-10 rounded-lg bg-gold-gradient text-background mb-4">
                    <CheckIcon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg mb-1.5">{r.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: 10, suffix: "+", label: "Años de experiencia" },
    { value: 5000, suffix: "+", label: "Pacientes atendidos" },
    { value: 9, suffix: "", label: "Especialidades" },
    { value: 5.0, suffix: "★", decimals: 1, label: "Calificación Google" },
  ];
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`reveal reveal-delay-${i + 1} rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7 text-center`}
            >
              <div className="font-display text-4xl md:text-5xl text-gold-gradient">
                <Counter to={s.value} suffix={s.suffix} decimals={s.decimals} />
              </div>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Lo que dicen nuestros pacientes"
          title="Sonrisas que hablan por nosotros"
          description="Reseñas verificadas de pacientes en Google sobre su experiencia en Complete Dent."
        />
        <div className="reveal mt-10 grid grid-cols-3 gap-2 md:gap-3 rounded-2xl overflow-hidden border border-[color:var(--color-border)] max-w-3xl mx-auto">
          {(
            [
              SITE_IMAGES.testimonials,
              SITE_IMAGES.contactoAside,
              SITE_IMAGES.nosotrosHistoria,
            ] as const
          ).map((src) => (
            <div key={src} className="relative aspect-[5/4] min-h-[100px] md:min-h-[140px]">
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="33vw"
              />
            </div>
          ))}
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className={`reveal reveal-delay-${i + 1} lift rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7 flex flex-col gap-4`}
            >
              <div className="text-[color:var(--color-gold-light)]" aria-label={`${t.rating} estrellas`}>
                {"★".repeat(t.rating)}
              </div>
              <blockquote className="text-foreground/90 leading-relaxed">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-auto pt-4 border-t border-[color:var(--color-border)] text-sm text-muted">
                — {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}
