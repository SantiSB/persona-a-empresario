import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    /** Variante visual */
    variant?: "default" | "accent" | "success" | "muted" | "outline";
    /** Tamaño */
    size?: "sm" | "md";
}

/**
 * Componente Badge - Estilo Tech
 */
const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = "default", size = "sm", ...props }, ref) => {
        const baseStyles = cn(
            "inline-flex items-center font-medium rounded-full tracking-wide",
            "transition-colors duration-200"
        );

        const variants = {
            default: "bg-surface-muted text-secondary border border-border",
            accent: "bg-accent-light text-accent-hover border border-accent/20",
            success: "bg-success-light text-success border border-success/20",
            muted: "bg-surface text-muted border border-border",
            outline: "bg-transparent border border-border text-secondary",
        };

        const sizes = {
            sm: "px-2.5 py-0.5 text-xs",
            md: "px-3 py-1 text-sm",
        };

        return (
            <span
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            />
        );
    }
);

Badge.displayName = "Badge";

export { Badge };
