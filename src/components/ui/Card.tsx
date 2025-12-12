import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    /** Variante visual de la card */
    variant?: "default" | "elevated" | "bordered" | "highlight" | "glass";
    /** Padding interno */
    padding?: "none" | "sm" | "md" | "lg";
}

/**
 * Componente Card reutilizable - Estilo Modern SaaS
 * 
 * Variantes:
 * - default: Fondo surface limpio, sombra suave
 * - elevated: Mayor elevación, ideal para elementos flotantes
 * - bordered: Borde sutil, sin sombra (clean look)
 * - highlight: Fondo acento muy suave
 * - glass: Efecto glassmorphism (nuevo)
 */
const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "default", padding = "md", children, ...props }, ref) => {
        const baseStyles = "rounded-2xl transition-all duration-300";

        const variants = {
            default: "bg-surface shadow-sm border border-border-subtle",
            elevated: "bg-surface shadow-lg border border-border/50 hover:shadow-xl hover:-translate-y-1",
            bordered: "bg-surface border border-border hover:border-secondary/30",
            highlight: "bg-highlight border border-accent-light/50",
            glass: "bg-white/70 backdrop-blur-md border border-white/50 shadow-sm",
        };

        const paddings = {
            none: "",
            sm: "p-4",
            md: "p-6",
            lg: "p-8",
        };

        return (
            <div
                ref={ref}
                className={cn(baseStyles, variants[variant], paddings[padding], className)}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = "Card";

export { Card };
