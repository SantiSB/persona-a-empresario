"use client";

import { motion } from "framer-motion";
import { Section, Card, Badge } from "@/components/ui";
import { staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { Bonus } from "@/types/content";

/**
 * BonusesSection - Valor añadido
 * 
 * Bonos digitales incluidos con el libro
 */

const bonuses: Bonus[] = [
    {
        id: "1",
        title: "Cuaderno de Trabajo",
        description: "PDF rellenable con todos los ejercicios del libro organizados para que puedas trabajarlos a tu ritmo. Incluye espacios para reflexionar, planificar y hacer seguimiento de tu progreso.",
        benefit: "Para pasar de la teoría a la práctica",
        icon: "workbook",
    },
    {
        id: "2",
        title: "Checklist Semanal de Equilibrio",
        description: "Una herramienta simple para revisar semanalmente cómo estás equilibrando tu negocio con tu vida personal. Te ayuda a detectar señales de alerta antes de que sea tarde.",
        benefit: "Para mantenerte conectado contigo mismo",
        icon: "checklist",
    },
    {
        id: "3",
        title: "Audios de Reconexión",
        description: "Grabaciones cortas (5-10 min) para escuchar en momentos de crisis, ansiedad o cuando sientas que te estás perdiendo. Diseñados para volver a tu centro rápidamente.",
        benefit: "Para momentos de crisis",
        icon: "audio",
    },
];

const iconComponents = {
    workbook: WorkbookIcon,
    checklist: ChecklistIcon,
    audio: AudioIcon,
    video: VideoIcon,
    template: TemplateIcon,
};

export function BonusesSection() {
    return (
        <Section
            sectionId="bonos"
            variant="muted"
            paddingY="lg"
            header={
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <Badge variant="accent" size="md" className="mb-4">
                        🎁 Incluido con tu compra
                    </Badge>
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        Bonos que potencian tu lectura
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Además del libro, recibirás estas herramientas complementarias
                        para acelerar tu transformación.
                    </p>
                </motion.div>
            }
        >
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid md:grid-cols-3 gap-6"
            >
                {bonuses.map((bonus) => {
                    const IconComponent = iconComponents[bonus.icon];
                    return (
                        <motion.div key={bonus.id} variants={staggerItem}>
                            <Card
                                variant="elevated"
                                padding="lg"
                                className="h-full hover:shadow-lg transition-shadow"
                            >
                                <div className="w-14 h-14 rounded-xl bg-accent-light flex items-center justify-center mb-4">
                                    <IconComponent className="w-7 h-7 text-accent" />
                                </div>
                                <Badge variant="success" size="sm" className="mb-3">
                                    {bonus.benefit}
                                </Badge>
                                <h3 className="font-heading text-xl font-semibold text-primary mb-3">
                                    {bonus.title}
                                </h3>
                                <p className="text-secondary text-sm leading-relaxed">
                                    {bonus.description}
                                </p>
                            </Card>
                        </motion.div>
                    );
                })}
            </motion.div>
        </Section>
    );
}

function WorkbookIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function ChecklistIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function AudioIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function VideoIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="23 7 16 12 23 17 23 7" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function TemplateIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="3" y1="9" x2="21" y2="9" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="9" y1="21" x2="9" y2="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
