import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /* ============================================
       * COLORES SEMÁNTICOS
       * Todos mapeados a variables CSS para fácil personalización
       * ============================================ */
      colors: {
        // Fondos
        background: "var(--color-background)",
        surface: "var(--color-surface)",
        "surface-elevated": "var(--color-surface-elevated)",
        "surface-muted": "var(--color-surface-muted)",
        
        // Texto
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        muted: "var(--color-muted)",
        "muted-foreground": "var(--color-muted-foreground)",
        
        // Acentos
        accent: "var(--color-accent)",
        "accent-hover": "var(--color-accent-hover)",
        "accent-light": "var(--color-accent-light)",
        highlight: "var(--color-highlight)",
        
        // CTA
        cta: "var(--color-cta)",
        "cta-hover": "var(--color-cta-hover)",
        "cta-foreground": "var(--color-cta-foreground)",
        
        // Bordes
        border: "var(--color-border)",
        "border-subtle": "var(--color-border-subtle)",
        
        // Estados
        success: "var(--color-success)",
        "success-light": "var(--color-success-light)",
      },
      
      /* ============================================
       * RADIOS
       * ============================================ */
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
      },
      
      /* ============================================
       * SOMBRAS
       * ============================================ */
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
      },
      
      /* ============================================
       * FUENTES
       * ============================================ */
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      
      /* ============================================
       * ANIMACIONES
       * ============================================ */
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
