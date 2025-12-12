"use client";

import { motion } from "framer-motion";
import { Section, Card } from "@/components/ui";
import { staggerContainer, staggerItem } from "@/hooks/useInViewAnimation";
import type { Testimonial } from "@/types/content";

/**
 * TestimonialsSection - Prueba social
 * 
 * ⚠️ IMPORTANTE: Estos testimonios son PLACEHOLDERS.
 * El autor debe reemplazarlos con testimonios reales
 * de lectores antes de publicar la landing.
 */

// TODO: Reemplazar con testimonios reales
const testimonials: Testimonial[] = [
    {
        id: "1",
        name: "Carolina G.",
        role: "Emprendedora de servicios digitales",
        content: "Este libro me hizo ver que no tenía que elegir entre mi negocio y mi vida. Por primera vez entiendo que puedo crecer sin destruirme en el proceso. Lloré en varios capítulos porque me sentí tan identificada.",
        avatarInitials: "CG",
    },
    {
        id: "2",
        name: "Martín R.",
        role: "Fundador de agencia de marketing",
        content: "Después de 5 años emprendiendo, estaba completamente quemado. Este libro no solo me dio perspectiva, me dio herramientas concretas para cambiar. Ahora trabajo menos horas y mi negocio va mejor que nunca.",
        avatarInitials: "MR",
    },
    {
        id: "3",
        name: "Andrea L.",
        role: "Coach y consultora independiente",
        content: "El capítulo sobre la culpa del emprendedor fue revelador. No sabía que cargaba con tanta. Ahora pongo límites sin sentirme mala persona. Lo recomiendo a cualquier emprendedor que sienta que está perdiendo algo de sí mismo.",
        avatarInitials: "AL",
    },
    {
        id: "4",
        name: "Diego M.",
        role: "CEO de startup tecnológica",
        content: "Pensé que era otro libro de productividad. Me equivoqué. Es el libro más honesto sobre emprendimiento que he leído. El autor entiende perfectamente por lo que pasamos y no te juzga, te acompaña.",
        avatarInitials: "DM",
    },
];

export function TestimonialsSection() {
    return (
        <Section
            sectionId="testimonios"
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
                        Lo que dicen quienes ya comenzaron este camino
                    </h2>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Emprendedores reales que decidieron hacer las cosas diferente.
                    </p>
                </motion.div>
            }
        >
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid md:grid-cols-2 gap-6"
            >
                {testimonials.map((testimonial) => (
                    <motion.div key={testimonial.id} variants={staggerItem}>
                        <Card
                            variant="bordered"
                            padding="lg"
                            className="h-full hover:border-accent-light transition-colors"
                        >
                            {/* Quote */}
                            <div className="relative mb-6">
                                <QuoteIcon className="absolute -top-2 -left-2 w-8 h-8 text-accent-light opacity-50" />
                                <p className="text-secondary leading-relaxed pl-6 italic">
                                    &quot;{testimonial.content}&quot;
                                </p>
                            </div>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                                <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center">
                                    <span className="font-semibold text-accent">
                                        {testimonial.avatarInitials}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-medium text-primary">
                                        {testimonial.name}
                                    </p>
                                    <p className="text-sm text-muted">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Nota para el autor */}
            {/* 
        NOTA PARA EL AUTOR:
        Los testimonios anteriores son PLACEHOLDERS.
        Reemplázalos con testimonios reales de lectores beta o primeros compradores.
        Asegúrate de tener permiso para publicar cada testimonio.
      */}
        </Section>
    );
}

function QuoteIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
    );
}
