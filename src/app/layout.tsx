import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

/**
 * Fuente para títulos
 * Space Grotesk: Sans-serif moderna, geométrica y tecnológica
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/**
 * Fuente para cuerpo de texto
 * Inter: Sans-serif moderna, excelente legibilidad
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

/**
 * Metadatos de la página
 * TODO: Actualizar Open Graph image cuando esté disponible
 */
export const metadata: Metadata = {
  title: "De Persona a Empresario – Libro para emprendedores conscientes",
  description:
    "Una guía emocional y práctica para construir un negocio sin perderte a ti mismo. Aprende a emprender sin quemarte, sin culpa y sin perder tu esencia.",
  keywords: [
    "emprendimiento",
    "libro emprendedores",
    "burnout emprendedor",
    "negocio sostenible",
    "bienestar emprendedor",
    "emprender sin quemarse",
    "equilibrio vida trabajo",
    "libro digital",
  ],
  authors: [
    {
      name: "Tu Nombre", // TODO: Reemplazar con nombre real del autor
    },
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    title: "De Persona a Empresario – Libro para emprendedores conscientes",
    description:
      "Una guía emocional y práctica para construir un negocio sin perderte a ti mismo.",
    siteName: "De Persona a Empresario",
    // TODO: Añadir imagen OG cuando esté disponible
    // images: [
    //   {
    //     url: "/og-image.jpg",
    //     width: 1200,
    //     height: 630,
    //     alt: "De Persona a Empresario",
    //   },
    // ],
  },
  twitter: {
    card: "summary_large_image",
    title: "De Persona a Empresario – Libro para emprendedores conscientes",
    description:
      "Una guía emocional y práctica para construir un negocio sin perderte a ti mismo.",
    // TODO: Añadir imagen cuando esté disponible
    // images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
