import Image from "next/image";
import Link from "next/link";
import { CLINIC } from "@/app/_lib/site";

/** Logo completo (footer y usos generales). */
export const LOGO_SRC = "/images/logo.png";
/** Solo marca / ícono para la barra superior. */
export const LOGO_HEADER_SRC = "/images/logo-header.png";

/** Caja explícita: evita que el wrapper de `next/image` deje el logo en 0×0. */
const BOX = {
  sm: "h-8 w-[7rem]",
  md: "h-10 w-[10.5rem] md:h-11 md:w-[11.5rem]",
  lg: "h-24 w-[17rem] md:h-28 md:w-[19.5rem]",
} as const;

/** Contenedor para `logo-header.png` (proporción ~465×385). */
const BOX_HEADER = {
  sm: "h-8 w-10",
  md: "h-10 w-[3.05rem] md:h-11 md:w-[3.35rem]",
  lg: "h-24 w-[7.5rem] md:h-28 md:w-[8.75rem]",
} as const;

export default function Logo({
  size = "md",
  variant = "default",
  priority = false,
  withTagline: _withTagline = true,
}: {
  size?: "sm" | "md" | "lg";
  /** `header`: solo diente / marca. `default`: logo completo con texto. */
  variant?: "default" | "header";
  /** Solo en el header, para LCP. */
  priority?: boolean;
  /** Reservado por compatibilidad; el PNG ya incluye nombre y tagline. */
  withTagline?: boolean;
}) {
  const alt = `${CLINIC.name} — ${CLINIC.tagline}`;
  const src = variant === "header" ? LOGO_HEADER_SRC : LOGO_SRC;
  const box = variant === "header" ? BOX_HEADER[size] : BOX[size];

  return (
    <Link
      href="/"
      className={`relative inline-block shrink-0 ${box}`}
      aria-label={`${CLINIC.name} — Inicio`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain object-left"
        priority={priority}
        sizes="(max-width: 768px) 40vw, 200px"
      />
    </Link>
  );
}
