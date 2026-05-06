export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.completedent.pe";

/** Fotografías en `public/images` reutilizadas en el sitio. */
export const SITE_IMAGES = {
  hero: "/images/image-1.jpg",
  whyUs: "/images/image-2.jpg",
  testimonials: "/images/image-3.jpg",
  serviciosHero: "/images/image-4.jpg",
  nosotrosHero: "/images/image-5.jpg",
  contactoHero: "/images/image-6.jpg",
  reservaHero: "/images/image-4.jpg",
  reservaAside: "/images/image-1.jpg",
  nosotrosHistoria: "/images/image-3.jpg",
  contactoAside: "/images/image-2.jpg",
} as const;

export const IMAGE_ALT_CLINIC =
  "Complete Dent — clínica dental en Pueblo Libre, Lima";

export const CLINIC = {
  name: "Complete Dent",
  tagline: "Odontología Especializada",
  motto: "Tu sonrisa nos hace feliz",
  phone: "944264402",
  phoneFormatted: "944 264 402",
  whatsappLink:
    "https://wa.me/51944264402?text=Hola%20Complete%20Dent%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita.",
  email: "contacto@completedent.pe",
  address: "Av. Simón Bolívar 524, Pueblo Libre 15083",
  city: "Pueblo Libre, Lima",
  country: "Perú",
  hoursLabel: "Lun – Sáb · 9:00 AM – 11:00 PM",
  mapsLink:
    "https://www.google.com/maps/place/Complete+Dent/@-12.0718636,-77.0581675,17z/",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d975.0!2d-77.0581675!3d-12.0718636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c9a95595cde1%3A0x2e26945c138e3617!2sComplete+Dent!5e0!3m2!1ses!2spe!4v1704000000000",
  rating: 5.0,
  reviewsCount: 118,
  geo: { lat: -12.0718636, lng: -77.0581675 },
} as const;

export const SERVICES = [
  {
    slug: "odontologia-integral",
    title: "Odontología Integral",
    short: "Diagnóstico y atención preventiva completa para toda la familia.",
    description:
      "Evaluamos tu salud bucal de forma integral: limpieza profesional, profilaxis, fluorización y plan de tratamiento personalizado.",
    image: "/images/image-1.jpg",
  },
  {
    slug: "estetica-dental",
    title: "Estética Dental",
    short: "Devuélvele brillo y armonía a tu sonrisa.",
    description:
      "Blanqueamiento dental, carillas de porcelana, resinas estéticas y diseño de sonrisa para resultados naturales.",
    image: "/images/image-2.jpg",
  },
  {
    slug: "ortodoncia",
    title: "Ortodoncia",
    short: "Brackets metálicos, estéticos y alineadores invisibles.",
    description:
      "Corrige la posición de tus dientes con ortodoncia tradicional o invisible. Evaluación 3D y plan a tu medida.",
    image: "/images/image-3.jpg",
  },
  {
    slug: "endodoncia",
    title: "Endodoncia",
    short: "Salva tu pieza dental con tratamiento de conducto.",
    description:
      "Tratamientos de conducto indoloros con tecnología rotatoria. Recuperamos dientes que parecían perdidos.",
    image: "/images/image-4.jpg",
  },
  {
    slug: "periodoncia",
    title: "Periodoncia",
    short: "Encías sanas, dientes firmes.",
    description:
      "Tratamos enfermedades de las encías: gingivitis, periodontitis, raspado y alisado radicular, injertos.",
    image: "/images/image-5.jpg",
  },
  {
    slug: "odontopediatria",
    title: "Odontopediatría",
    short: "Cuidado dental especializado para los más pequeños.",
    description:
      "Atención cálida y lúdica para niños. Sellantes, fluorización y educación en hábitos de higiene.",
    image: "/images/image-6.jpg",
  },
  {
    slug: "rehabilitacion-oral",
    title: "Rehabilitación Oral",
    short: "Recupera función y estética con coronas y prótesis.",
    description:
      "Coronas, puentes y prótesis fijas o removibles para devolverte una mordida funcional y una sonrisa armónica.",
    image: "/images/image-1.jpg",
  },
  {
    slug: "cirugia-oral",
    title: "Cirugía Oral",
    short: "Procedimientos quirúrgicos seguros y precisos.",
    description:
      "Extracciones simples y complejas, terceras molares, frenectomías y cirugía pre-protésica.",
    image: "/images/image-2.jpg",
  },
  {
    slug: "implantes",
    title: "Implantes Dentales",
    short: "La solución más cercana a un diente natural.",
    description:
      "Implantes de titanio con coronas personalizadas. Planificación digital y técnicas mínimamente invasivas.",
    image: "/images/image-3.jpg",
  },
] as const;

export type Service = (typeof SERVICES)[number];
