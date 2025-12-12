"use client";

import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { useInViewAnimation, staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { PainPoint } from "@/types/content";

/**
 * PainSection - Agitación del problema
 * 
 * Storytelling + lista de errores típicos
 */

const painPoints: PainPoint[] = [
    { id: "1", text: "Confundes tu valor personal con los resultados de tu negocio" },
    { id: "2", text: "Sacrificas tu salud, relaciones y bienestar por \"más crecimiento\"" },
    { id: "3", text: "No sabes decir que no a clientes, proyectos u oportunidades" },
    { id: "4", text: "Vives con ansiedad constante por el futuro del negocio" },
    { id: "5", text: "Sientes que nunca es suficiente, sin importar cuánto logres" },
];

export function PainSection() {
    const { ref, isInView } = useInViewAnimation();

    return (
        <Section
            sectionId="el-problema"
            variant="default"
            paddingY="lg"
        >
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-6">
                        El problema de pasar de persona a empresario
                    </h2>
                </motion.div>

                {/* Storytelling */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="prose prose-lg max-w-none mb-12"
                >
                    <Card variant="highlight" padding="lg">
                        <p className="text-secondary leading-relaxed mb-4">
                            Empezaste con ilusión. Querías libertad, hacer las cosas a tu manera,
                            construir algo propio. Y lo lograste... parcialmente.
                        </p>
                        <p className="text-secondary leading-relaxed mb-4">
                            Ahora tienes un negocio que funciona (o que está creciendo), pero algo no cuadra.
                            Trabajas más que nunca. Duermes menos. La ansiedad se ha vuelto tu compañera constante.
                        </p>
                        <p className="text-secondary leading-relaxed mb-4">
                            Cuando alguien te pregunta cómo estás, dices &quot;bien, ocupado&quot;.
                            Pero por dentro sientes un vacío que no sabes cómo llenar.
                        </p>
                        <p className="text-primary font-medium leading-relaxed">
                            En algún punto del camino, dejaste de ser tú para convertirte solo en &quot;el dueño del negocio&quot;.
                            Y eso tiene un precio muy alto.
                        </p>
                    </Card>
                </motion.div>

                {/* Pain points */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-8"
                >
                    <h3 className="font-heading text-xl font-semibold text-primary mb-6 text-center">
                        Estos son los errores que nos llevan a ese punto:
                    </h3>
                </motion.div>

                <motion.ul
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="space-y-4"
                >
                    {painPoints.map((point, index) => (
                        <motion.li
                            key={point.id}
                            variants={staggerItem}
                            className="flex items-start gap-4 p-4 rounded-lg bg-surface border border-border-subtle hover:border-accent-light transition-colors"
                        >
                            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-light text-accent font-semibold flex items-center justify-center">
                                {index + 1}
                            </span>
                            <span className="text-secondary leading-relaxed pt-1">
                                {point.text}
                            </span>
                        </motion.li>
                    ))}
                </motion.ul>

                {/* Transición */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center text-lg text-secondary mt-12 max-w-xl mx-auto"
                >
                    La buena noticia es que <strong className="text-primary">hay otra forma de emprender</strong>.
                    Una donde tu crecimiento personal y profesional van de la mano.
                </motion.p>
            </div>
        </Section>
    );
}
