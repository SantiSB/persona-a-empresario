import {
  HeroSection,
  ForWhoSection,
  PainSection,
  BenefitsSection,
  ChaptersSection,
  BonusesSection,
  TestimonialsSection,
  OfferSection,
  FaqSection,
  FooterSection,
  AuthorSection,
} from "@/components/sections";

/**
 * Página principal de la landing page
 * 
 * Estructura de secciones:
 * 1. Hero - Captura de atención
 * 2. ForWho - Cualificación del lector
 * 3. Pain - Agitación del problema
 * 4. Benefits - Transformación prometida
 * 5. Chapters - Contenido del libro
 * 6. Bonuses - Valor añadido
 * 7. Author - Sobre el autor (NUEVO)
 * 8. Testimonials - Prueba social
 * 9. Offer - Cierre de venta
 * 10. FAQ - Manejo de objeciones
 * 11. Footer - Cierre + legales
 */
export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />

      {/* Alternancia de fondos para ritmo visual */}
      <ForWhoSection /> {/* Muted variant inside component */}

      <PainSection /> {/* Default variant */}

      <BenefitsSection /> {/* Muted variant inside component */}

      <ChaptersSection /> {/* Default variant */}

      <BonusesSection /> {/* Muted variant inside component */}

      <AuthorSection /> {/* Default variant (o ajustado en componente) */}

      <TestimonialsSection /> {/* Muted variant inside component */}

      <OfferSection /> {/* Highlight/Muted variant */}

      <FaqSection /> {/* Default variant */}

      <FooterSection />
    </main>
  );
}
