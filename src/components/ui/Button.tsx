"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Variante visual del botón */
    variant?: "primary" | "secondary" | "ghost" | "accent";
    /** Tamaño del botón */
    size?: "sm" | "md" | "lg" | "xl";
    /** Si el botón ocupa todo el ancho disponible */
    fullWidth?: boolean;
}

/**
 * Componente Button reutilizable - Estilo Modern SaaS
 * 
 * Variantes:
 * - primary: Azul profundo sólido, sombra suave
 * - secondary: Outline limpio
 * - ghost: Minimalista
 * - accent: Dorado/Amber para destacar
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", fullWidth = false, ...props }, ref) => {
        const baseStyles = cn(
            "inline-flex items-center justify-center font-medium tracking-wide",
            "transition-all duration-300 ease-out",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
            "disabled:opacity-50 disabled:pointer-events-none"
        );

        const variants = {
            primary: cn(
                "bg-cta text-cta-foreground rounded-full",
                "hover:bg-cta-hover hover:shadow-lg hover:shadow-cta/20 hover:-translate-y-0.5",
                "active:scale-[0.98]"
            ),
            secondary: cn(
                "bg-transparent border border-border text-primary rounded-full",
                "hover:bg-surface-muted hover:border-secondary/50",
                "active:scale-[0.98]"
            ),
            ghost: cn(
                "bg-transparent text-secondary rounded-lg",
                "hover:text-primary hover:bg-surface-muted",
                "active:scale-[0.98]"
            ),
            accent: cn(
                "bg-accent text-white rounded-full",
                "hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-0.5",
                "active:scale-[0.98]"
            ),
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg",
            xl: "px-10 py-4 text-lg font-semibold",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    baseStyles,
                    variants[variant],
                    sizes[size],
                    fullWidth && "w-full",
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };
