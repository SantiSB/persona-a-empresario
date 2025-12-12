import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
    /** ID para navegación con anclas */
    sectionId?: string;
    /** Variante de fondo */
    variant?: "default" | "muted" | "highlight" | "dark";
    /** Tamaño del contenedor interno */
    size?: "narrow" | "default" | "wide" | "full";
    /** Padding vertical */
    paddingY?: "sm" | "md" | "lg" | "xl";
    /** Contenido del encabezado de sección */
    header?: ReactNode;
}

/**
 * Componente Section - Estilo Modern SaaS
 * 
 * Variantes de fondo actualizadas para el nuevo tema
 */
const Section = forwardRef<HTMLElement, SectionProps>(
    (
        {
            className,
            sectionId,
            variant = "default",
            size = "default",
            paddingY = "lg",
            header,
            children,
            ...props
        },
        ref
    ) => {
        const backgrounds = {
            default: "bg-background",
            muted: "bg-surface-elevated border-y border-border-subtle", // Separación sutil
            highlight: "bg-highlight",
            dark: "bg-primary text-white", // Nueva variante oscura
        };

        const maxWidths = {
            narrow: "max-w-3xl",
            default: "max-w-6xl", // Más ancho para look moderno
            wide: "max-w-7xl",
            full: "max-w-none",
        };

        const paddingsY = {
            sm: "py-12",
            md: "py-16 md:py-20",
            lg: "py-20 md:py-28",
            xl: "py-24 md:py-32",
        };

        return (
            <section
                ref={ref}
                id={sectionId}
                className={cn(backgrounds[variant], paddingsY[paddingY], className)}
                {...props}
            >
                <div
                    className={cn(
                        "mx-auto px-4 sm:px-6 lg:px-8",
                        maxWidths[size]
                    )}
                >
                    {header && <div className="mb-16 text-center max-w-3xl mx-auto">{header}</div>}
                    {children}
                </div>
            </section>
        );
    }
);

Section.displayName = "Section";

export { Section };
