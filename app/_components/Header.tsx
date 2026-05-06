"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/app/_components/Logo";
import { CLINIC } from "@/app/_lib/site";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-[color:var(--color-border)] shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Logo size="md" variant="header" priority />

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative text-sm tracking-wide uppercase transition-colors duration-300 ${
                  active ? "text-[color:var(--color-gold-light)]" : "text-foreground/80 hover:text-[color:var(--color-gold-light)]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gold-gradient transition-all duration-500 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:+51${CLINIC.phone}`}
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            {CLINIC.phoneFormatted}
          </a>
          <Link
            href="/reserva"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-background text-sm font-semibold uppercase tracking-wide transition-transform duration-300 hover:scale-[1.04] hover:shadow-[0_10px_30px_-10px_rgba(201,169,97,0.6)]"
          >
            Reservar cita
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative w-10 h-10 grid place-items-center text-foreground"
        >
          <span
            className={`block w-6 h-px bg-foreground transition-transform duration-300 ${
              open ? "rotate-45 translate-y-[1px]" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute block w-6 h-px bg-foreground transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-6 h-px bg-foreground transition-transform duration-300 ${
              open ? "-rotate-45 -translate-y-[1px]" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-background/98 backdrop-blur-lg transition-all duration-500 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="px-6 py-10 flex flex-col gap-2 max-w-md mx-auto">
          {NAV.map((item, i) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-2xl font-display py-3 border-b border-[color:var(--color-border)] transition-all duration-500 ${
                  active ? "text-[color:var(--color-gold-light)]" : "text-foreground"
                } ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/reserva"
            className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gold-gradient text-background text-sm font-semibold uppercase tracking-widest"
          >
            Reservar cita
          </Link>
          <a
            href={`tel:+51${CLINIC.phone}`}
            className="mt-3 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[color:var(--color-border)] text-foreground"
          >
            <PhoneIcon className="w-4 h-4" />
            {CLINIC.phoneFormatted}
          </a>
        </div>
      </div>
    </header>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293a.75.75 0 0 1-1.173.078A20.317 20.317 0 0 1 5.59 9.527a.75.75 0 0 1 .078-1.173l1.293-.97c.362-.271.527-.733.417-1.173L6.272 1.788A1.125 1.125 0 0 0 5.18.937H3.75A2.25 2.25 0 0 0 1.5 3.187v3.563Z" />
    </svg>
  );
}
