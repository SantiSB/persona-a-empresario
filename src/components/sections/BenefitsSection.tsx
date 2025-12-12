"use client";

import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { Benefit } from "@/types/content";

/**
 * BenefitsSection - Transformación prometida
 * 
 * Lista de beneficios + quote inspirador
 */

const benefits: Benefit[] = [
    { id: "1", text: "Poner límites claros sin sabotear tu negocio ni sentir culpa", isEmotional: true },
    { id: "2", text: "Diseñar un negocio alineado con tus valores profundos", isEmotional: false },
    { id: "3", text: "Crear un plan realista para crecer sin quemarte en el camino", isEmotional: false },
    { id: "4", text: "Reconciliarte con el dinero y la ambición de forma saludable", isEmotional: true },
    { id: "5", text: "Reconocer y gestionar el miedo, la culpa y el autosabotaje", isEmotional: true },
    { id: "6", text: "Tomar decisiones de negocio desde la claridad, no desde la ansiedad", isEmotional: false },
    { id: "7", text: "Construir éxito sin sacrificar tu salud ni tus relaciones importantes", isEmotional: true },
    { id: "8", text: "Recuperar la energía y la ilusión por lo que haces", isEmotional: true },
];

export function BenefitsSection() {
    return (
        <Section
            sectionId="beneficios"
            variant="muted"
            paddingY="lg"
            header={
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        Lo que vas a conseguir con este libro
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        No son solo ideas bonitas. Son herramientas prácticas y reflexiones profundas
                        que vas a poder aplicar desde el primer capítulo.
                    </p>
                </motion.div>
            }
        >
            {/* Grid de beneficios */}
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid sm:grid-cols-2 gap-4 mb-12"
            >
                {benefits.map((benefit) => (
                    <motion.div
                        key={benefit.id}
                        variants={staggerItem}
                    >
                        <Card
                            variant="bordered"
                            padding="md"
                            className="h-full hover:border-accent-light transition-colors"
                        >
                            <div className="flex items-start gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center mt-0.5">
                                    <CheckIcon />
                                </span>
                                <span className="text-secondary leading-relaxed">
                                    {benefit.text}
                                </span>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Quote inspirador */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <Card variant="highlight" padding="lg" className="max-w-2xl mx-auto text-center">
                    <QuoteIcon className="w-10 h-10 text-accent mx-auto mb-4 opacity-60" />
                    <blockquote className="font-heading text-xl sm:text-2xl text-primary leading-relaxed mb-4">
                        &quot;El verdadero éxito no es construir un gran negocio.
                        Es construir un gran negocio mientras sigues siendo tú.&quot;
                    </blockquote>
                    <cite className="text-muted text-sm not-italic">
                        — Del libro &quot;De Persona a Empresario&quot;
                    </cite>
                </Card>
            </motion.div>
        </Section>
    );
}

function CheckIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function QuoteIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
    );
}
