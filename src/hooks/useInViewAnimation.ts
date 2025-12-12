"use client";

import { useInView, type UseInViewOptions } from "framer-motion";
import { useRef, RefObject } from "react";

interface UseInViewAnimationOptions {
    /** Umbral de visibilidad (0-1) para activar la animación */
    threshold?: number;
    /** Si es true, la animación solo se ejecuta una vez */
    once?: boolean;
    /** Margen adicional alrededor del elemento */
    margin?: UseInViewOptions["margin"];
}

interface UseInViewAnimationReturn {
    /** Ref para asignar al elemento que queremos observar */
    ref: RefObject<HTMLDivElement>;
    /** Si el elemento está en el viewport */
    isInView: boolean;
    /** Props de animación para Framer Motion */
    animationProps: {
        initial: { opacity: number; y: number };
        animate: { opacity: number; y: number };
        transition: { duration: number; ease: readonly number[] };
    };
}

/**
 * Hook para animaciones al entrar en viewport
 * 
 * @example
 * const { ref, animationProps } = useInViewAnimation();
 * return <motion.div ref={ref} {...animationProps}>Content</motion.div>
 */
export function useInViewAnimation(
    options: UseInViewAnimationOptions = {}
): UseInViewAnimationReturn {
    const { once = true, margin = "-100px 0px -100px 0px" } = options;

    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once, margin });

    const animationProps = {
        initial: { opacity: 0, y: 20 },
        animate: isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
    };

    return { ref, isInView, animationProps };
}

/**
 * Variantes de animación para stagger de listas
 */
export const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export const staggerItem = {
    hidden: { opacity: 0, y: 15 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
};
