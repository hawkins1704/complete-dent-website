import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/_components/PageHero";
import CtaBand from "@/app/_components/CtaBand";
import { IMAGE_ALT_CLINIC, SERVICES, SITE_IMAGES } from "@/app/_lib/site";

export const metadata: Metadata = {
  title: "Servicios y Especialidades Odontológicas",
  description:
    "Conoce todas nuestras especialidades: ortodoncia, estética dental, implantes, endodoncia, periodoncia, odontopediatría, rehabilitación oral, cirugía oral y odontología integral.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Especialidades"
        title="Soluciones para cada sonrisa"
        description="Una sola clínica, todas las especialidades. Diseñamos un plan integral para ti y tu familia con tecnología moderna y un trato cercano."
        image={SITE_IMAGES.serviciosHero}
        imageAlt={IMAGE_ALT_CLINIC}
      />

      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 space-y-12">
          {SERVICES.map((service, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="reveal scroll-mt-28 rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] overflow-hidden"
              >
                <div
                  className={`grid lg:grid-cols-[1fr_1.2fr] gap-0 ${
                    reversed ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[320px] bg-background overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} · ${IMAGE_ALT_CLINIC}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      priority={i < 2}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,97,0.2),transparent_65%)]"
                    />
                    <span
                      aria-hidden
                      className="absolute top-5 left-5 text-xs uppercase tracking-[0.4em] text-background drop-shadow-md"
                    >
                      {String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col gap-5 justify-center">
                    <span className="text-xs uppercase tracking-[0.4em] text-[color:var(--color-gold-light)]">
                      Especialidad
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-muted leading-relaxed">{service.description}</p>
                    <p className="text-foreground/80 leading-relaxed">{service.short}</p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href="/reserva"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-background text-sm font-semibold uppercase tracking-wide hover:scale-[1.03] transition-transform duration-300"
                      >
                        Reservar consulta
                      </Link>
                      <Link
                        href="/contacto"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[color:var(--color-border)] text-foreground hover:border-[color:var(--color-gold-light)] hover:text-[color:var(--color-gold-light)] transition-colors text-sm"
                      >
                        Hacer una consulta
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
