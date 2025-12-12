/**
 * ============================================
 * THEME CONFIGURATION - De Persona a Empresario
 * ============================================
 * 
 * Este archivo documenta el sistema de diseño del proyecto.
 * Los valores reales están definidos en globals.css como variables CSS.
 * 
 * ESTILO: Modern SaaS / Tech / Professional
 */

/**
 * PALETA DE COLORES SEMÁNTICOS
 * 
 * La paleta está diseñada para transmitir:
 * - Modernidad y tecnología (Azules profundos y grises slate)
 * - Profesionalismo y solidez (Metal/Plata)
 * - Energía y dirección (Dorado/Amber como acento)
 */
export const themeColors = {
    // Fondos
    background: {
        description: "Fondo general limpio, tono slate muy claro",
        value: "#F1F5F9", // Slate-100
        usage: "bg-background",
    },
    surface: {
        description: "Superficies blancas puras para cards",
        value: "#FFFFFF",
        usage: "bg-surface",
    },
    surfaceElevated: {
        description: "Superficies con elevación sutil",
        value: "#F8FAFC", // Slate-50
        usage: "bg-surface-elevated",
    },
    surfaceMuted: {
        description: "Superficies secundarias",
        value: "#E2E8F0", // Slate-200
        usage: "bg-surface-muted",
    },

    // Texto
    primary: {
        description: "Texto principal, azul profundo casi negro",
        value: "#0F172A", // Slate-900
        usage: "text-primary",
    },
    secondary: {
        description: "Texto secundario, gris azulado",
        value: "#475569", // Slate-600
        usage: "text-secondary",
    },
    muted: {
        description: "Texto de menor importancia",
        value: "#64748B", // Slate-500
        usage: "text-muted",
    },

    // Acentos
    accent: {
        description: "Color de acento principal (Dorado/Amber)",
        value: "#D97706", // Amber-600
        usage: "text-accent, bg-accent",
    },
    accentLight: {
        description: "Versión clara del acento para fondos",
        value: "#FEF3C7", // Amber-100
        usage: "bg-accent-light",
    },

    // CTA
    cta: {
        description: "Botones de acción principal (Azul Profundo)",
        value: "#0F172A", // Slate-900
        usage: "bg-cta",
    },
    ctaHover: {
        description: "Estado hover de botones",
        value: "#1E293B", // Slate-800
        usage: "hover:bg-cta-hover",
    },

    // Bordes
    border: {
        description: "Bordes estándar",
        value: "#CBD5E1", // Slate-300
        usage: "border-border",
    },
} as const;

/**
 * TIPOGRAFÍAS
 * 
 * Heading: Space Grotesk
 * - Sans-serif geométrica, moderna y tecnológica
 * - Uso: h1, h2, h3
 * 
 * Body: Inter
 * - Sans-serif moderna, estándar de industria tech
 * - Uso: párrafos, UI general
 */
export const themeFonts = {
    heading: {
        family: "Space Grotesk",
        weights: [400, 500, 600, 700],
        usage: "font-heading",
    },
    body: {
        family: "Inter",
        weights: [300, 400, 500, 600],
        usage: "font-body",
    },
} as const;
