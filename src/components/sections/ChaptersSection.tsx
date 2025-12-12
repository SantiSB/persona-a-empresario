"use client";

import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { ChapterPart, BookSpec } from "@/types/content";

/**
 * ChaptersSection - Contenido del libro
 * 
 * Partes del libro con bullets + especificaciones
 */

const bookParts: ChapterPart[] = [
    {
        id: "1",
        partNumber: 1,
        title: "Reconectar contigo",
        subtitle: "Volver a tu centro antes de seguir creciendo",
        bullets: [
            "Quién eras antes de ser empresario (y por qué importa recordarlo)",
            "Los síntomas de haberte perdido en el camino",
            "Ejercicios para reconectar con tus valores fundamentales",
        ],
    },
    {
        id: "2",
        partNumber: 2,
        title: "Las emociones del emprendedor",
        subtitle: "Lo que nadie te enseña sobre el lado emocional de emprender",
        bullets: [
            "El miedo al fracaso (y el miedo al éxito que nadie menciona)",
            "La culpa del emprendedor: por descansar, por cobrar, por poner límites",
            "Autosabotaje: cómo reconocerlo y dejar de repetir patrones",
        ],
    },
    {
        id: "3",
        partNumber: 3,
        title: "Decisiones alineadas",
        subtitle: "Cómo tomar decisiones de negocio desde tus valores",
        bullets: [
            "El framework de decisiones alineadas (para no dejarte llevar por la urgencia)",
            "Cuándo decir sí y cuándo decir no sin culpa",
            "Diseñando la visión de negocio que realmente quieres",
        ],
    },
    {
        id: "4",
        partNumber: 4,
        title: "Sistema práctico para crecer sin perderte",
        subtitle: "Herramientas concretas para el día a día",
        bullets: [
            "Tu plan de límites no negociables",
            "Rituales de reconexión para emprendedores ocupados",
            "Cómo medir el éxito de forma integral (no solo dinero)",
        ],
    },
];

const bookSpecs: BookSpec = {
    format: "PDF de alta calidad, optimizado para lectura en cualquier dispositivo",
    pages: "Más de 120 páginas de contenido profundo y aplicable",
    extras: "Ejercicios prácticos al final de cada capítulo",
};

export function ChaptersSection() {
    return (
        <Section
            sectionId="contenido"
            variant="default"
            paddingY="lg"
            header={
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        Qué encontrarás dentro de<br />
                        <span className="text-accent">De Persona a Empresario</span>
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Un viaje estructurado en 4 partes para transformar tu relación con el emprendimiento.
                    </p>
                </motion.div>
            }
        >
            {/* Partes del libro */}
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid md:grid-cols-2 gap-6 mb-12"
            >
                {bookParts.map((part) => (
                    <motion.div key={part.id} variants={staggerItem}>
                        <Card variant="bordered" padding="lg" className="h-full">
                            <div className="flex items-start gap-4 mb-4">
                                <span className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent text-white font-heading font-bold text-lg flex items-center justify-center">
                                    {part.partNumber}
                                </span>
                                <div>
                                    <h3 className="font-heading text-xl font-semibold text-primary mb-1">
                                        {part.title}
                                    </h3>
                                    <p className="text-sm text-muted">
                                        {part.subtitle}
                                    </p>
                                </div>
                            </div>
                            <ul className="space-y-2 ml-16">
                                {part.bullets.map((bullet, index) => (
                                    <li key={index} className="flex items-start gap-2 text-secondary text-sm">
                                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                                        <span>{bullet}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Especificaciones del libro */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
            >
                <Card variant="elevated" padding="lg" className="max-w-2xl mx-auto">
                    <h3 className="font-heading text-lg font-semibold text-primary mb-4 text-center">
                        Formato del libro
                    </h3>
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div className="text-center p-4 rounded-lg bg-surface-muted">
                            <BookIcon className="w-8 h-8 text-accent mx-auto mb-2" />
                            <p className="text-sm text-secondary">{bookSpecs.format}</p>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-surface-muted">
                            <PagesIcon className="w-8 h-8 text-accent mx-auto mb-2" />
                            <p className="text-sm text-secondary">{bookSpecs.pages}</p>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-surface-muted">
                            <PenIcon className="w-8 h-8 text-accent mx-auto mb-2" />
                            <p className="text-sm text-secondary">{bookSpecs.extras}</p>
                        </div>
                    </div>
                </Card>
            </motion.div>
        </Section>
    );
}

function BookIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function PagesIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round" />
            <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round" />
            <polyline points="10 9 9 9 8 9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function PenIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 19l7-7 3 3-7 7-3-3z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 2l7.586 7.586" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="11" cy="11" r="2" />
        </svg>
    );
}
