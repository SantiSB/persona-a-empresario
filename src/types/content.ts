/**
 * ============================================
 * CONTENT TYPES
 * ============================================
 * 
 * Tipos para el contenido de la landing page.
 * Importar estos tipos en los componentes de sección.
 */

/**
 * Testimonio de un lector/cliente
 */
export interface Testimonial {
    id: string;
    name: string;
    role: string;
    content: string;
    avatarInitials?: string;
}

/**
 * Bono digital incluido con el libro
 */
export interface Bonus {
    id: string;
    title: string;
    description: string;
    benefit: string;
    icon: "workbook" | "checklist" | "audio" | "video" | "template";
}

/**
 * Pregunta frecuente
 */
export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

/**
 * Parte/sección del libro
 */
export interface ChapterPart {
    id: string;
    partNumber: number;
    title: string;
    subtitle: string;
    bullets: string[];
}

/**
 * Especificaciones del libro
 */
export interface BookSpec {
    format: string;
    pages: string;
    extras: string;
}

/**
 * Beneficio del libro
 */
export interface Benefit {
    id: string;
    text: string;
    isEmotional: boolean; // true = beneficio emocional, false = práctico
}

/**
 * Punto de dolor/problema del público objetivo
 */
export interface PainPoint {
    id: string;
    text: string;
}

/**
 * Elemento de lista "Es para ti si..." / "No es para ti si..."
 */
export interface ForWhoItem {
    id: string;
    text: string;
}

/**
 * Información de precio
 */
export interface PricingInfo {
    currentPrice: number;
    originalPrice: number;
    currency: string;
    currencySymbol: string;
}
