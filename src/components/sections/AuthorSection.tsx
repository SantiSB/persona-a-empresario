"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

/**
 * AuthorSection - Sobre el autor
 * 
 * Diseño moderno: 2 columnas
 * - Izquierda: Foto del autor con estilo "tech" (bordes redondeados, sombra suave)
 * - Derecha: Bio y credenciales
 */
export function AuthorSection() {
    const { ref, isInView } = useInViewAnimation();

    return (
        <Section
            sectionId="autor"
            variant="default" // Fondo gris suave para contraste
            paddingY="lg"
        >
            <div className="grid md:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">

                {/* Columna Imagen (4 cols) */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.8 }}
                    className="md:col-span-5 lg:col-span-4 relative"
                >
                    <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                        <Image
                            src="/images/autor.jpg"
                            alt="Juan Felipe Woodcock Santacruz"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                    {/* Elemento decorativo detrás */}
                    <div className="absolute -z-10 top-6 -right-6 w-full h-full rounded-2xl bg-border/50" />
                </motion.div>

                {/* Columna Texto (8 cols) */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="md:col-span-7 lg:col-span-8"
                >
                    <Card variant="default" padding="lg" className="border-none shadow-none bg-transparent md:bg-surface md:shadow-lg md:border md:border-border">
                        <h2 className="font-heading text-3xl font-bold text-primary mb-2">
                            Juan Felipe Woodcock Santacruz
                        </h2>
                        <p className="text-accent font-medium text-lg mb-6">
                            Emprendedor, Estratega & Autor
                        </p>

                        <div className="space-y-4 text-secondary leading-relaxed">
                            <p>
                                No soy un gurú de internet. Soy un empresario que, como tú,
                                conoce el peso de la responsabilidad y la soledad de la cima.
                            </p>
                            <p>
                                Durante años construí negocios exitosos, pero en el proceso casi pierdo
                                lo más importante: a mí mismo. Entendí a la fuerza que el éxito financiero
                                no sirve de nada si estás emocionalmente quebrado.
                            </p>
                            <p>
                                Escribí <strong className="text-primary">&quot;De Persona a Empresario&quot;</strong> para
                                ahorrarte ese camino doloroso. Para mostrarte que es posible construir
                                un imperio sin destruir tu paz mental.
                            </p>
                        </div>

                        {/* Firma o Credenciales extra */}
                        <div className="mt-8 pt-6 border-t border-border-subtle flex items-center gap-4">
                            <div className="text-sm text-muted">
                                <span className="block font-semibold text-primary">Fundador de JFW</span>
                                <span className="block">Since 2014</span>
                            </div>
                        </div>
                    </Card>
                </motion.div>

            </div>
        </Section>
    );
}
