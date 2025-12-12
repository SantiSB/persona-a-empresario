"use client";

import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { useInViewAnimation, staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { ForWhoItem } from "@/types/content";

/**
 * ForWhoSection - Cualificación del lector ideal
 * 
 * Dos bloques:
 * - "Este libro es para ti si..." (positivo)
 * - "No es para ti si..." (filtro)
 */

const forYouItems: ForWhoItem[] = [
    { id: "1", text: "Sientes que emprender te está alejando de ti mismo" },
    { id: "2", text: "Trabajas más horas de las que quisieras pero no sabes cómo parar" },
    { id: "3", text: "Te sientes culpable cuando descansas o pones límites" },
    { id: "4", text: "Tu negocio crece pero tú te sientes cada vez más vacío por dentro" },
    { id: "5", text: "Quieres construir algo sostenible sin sacrificar tu salud ni tus relaciones" },
    { id: "6", text: "Buscas claridad sobre qué tipo de negocio realmente quieres tener" },
];

const notForYouItems: ForWhoItem[] = [
    { id: "1", text: "Buscas fórmulas mágicas para hacerte rico rápido" },
    { id: "2", text: "No estás dispuesto a mirar tus emociones y patrones internos" },
    { id: "3", text: "Crees que el éxito solo se mide en dinero y crecimiento" },
    { id: "4", text: "Prefieres seguir como estás antes que cuestionarte" },
];

export function ForWhoSection() {
    const { ref, isInView } = useInViewAnimation();

    return (
        <Section
            sectionId="para-quien"
            variant="muted"
            paddingY="lg"
            header={
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        ¿Es para ti este libro?
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Este libro no es para todos. Y eso está bien. Aquí te ayudo a saber si realmente te va a servir.
                    </p>
                </motion.div>
            }
        >
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Para ti si... */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <Card variant="bordered" padding="lg">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
                                <CheckCircleIcon className="w-6 h-6 text-success" />
                            </span>
                            <h3 className="font-heading text-xl font-semibold text-primary">
                                Este libro es para ti si...
                            </h3>
                        </div>
                        <ul className="space-y-4">
                            {forYouItems.map((item) => (
                                <motion.li
                                    key={item.id}
                                    variants={staggerItem}
                                    className="flex items-start gap-3"
                                >
                                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-success text-white flex items-center justify-center mt-0.5">
                                        <CheckIcon />
                                    </span>
                                    <span className="text-secondary leading-relaxed">{item.text}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </Card>
                </motion.div>

                {/* No es para ti si... */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <Card variant="bordered" padding="lg">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-10 rounded-full bg-surface-muted flex items-center justify-center">
                                <XCircleIcon className="w-6 h-6 text-muted" />
                            </span>
                            <h3 className="font-heading text-xl font-semibold text-primary">
                                No es para ti si...
                            </h3>
                        </div>
                        <ul className="space-y-4">
                            {notForYouItems.map((item) => (
                                <motion.li
                                    key={item.id}
                                    variants={staggerItem}
                                    className="flex items-start gap-3"
                                >
                                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-border flex items-center justify-center mt-0.5">
                                        <XIcon />
                                    </span>
                                    <span className="text-muted leading-relaxed">{item.text}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </Card>
                </motion.div>
            </div>
        </Section>
    );
}

function CheckCircleIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="22 4 12 14.01 9 11.01" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function XCircleIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" strokeLinecap="round" />
            <line x1="9" y1="9" x2="15" y2="15" strokeLinecap="round" />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
            <line x1="18" y1="6" x2="6" y2="18" strokeLinecap="round" />
            <line x1="6" y1="6" x2="18" y2="18" strokeLinecap="round" />
        </svg>
    );
}
