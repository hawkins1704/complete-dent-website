import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import WhatsAppButton from "@/app/_components/WhatsAppButton";
import RevealProvider from "@/app/_components/RevealProvider";
import { SITE_URL } from "@/app/_lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Complete Dent | Odontología Especializada en Pueblo Libre, Lima",
    template: "%s | Complete Dent",
  },
  description:
    "Clínica dental en Pueblo Libre con todas las especialidades: ortodoncia, estética dental, implantes, endodoncia, periodoncia, odontopediatría y más. Reserva tu cita.",
  keywords: [
    "clínica dental Lima",
    "dentista Pueblo Libre",
    "ortodoncia Lima",
    "estética dental",
    "implantes dentales",
    "endodoncia",
    "odontopediatría",
    "Complete Dent",
  ],
  authors: [{ name: "Complete Dent" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: "Complete Dent",
    title: "Complete Dent | Odontología Especializada en Pueblo Libre",
    description:
      "Tu sonrisa nos hace feliz. Atención cálida y profesional con todas las especialidades odontológicas en Pueblo Libre, Lima.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete Dent | Odontología Especializada",
    description:
      "Clínica dental en Pueblo Libre, Lima. Reserva tu cita con nuestros especialistas.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} ${dancing.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <RevealProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </RevealProvider>
      </body>
    </html>
  );
}
