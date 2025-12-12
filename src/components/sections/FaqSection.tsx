"use client";

import { motion } from "framer-motion";
import { Section, Accordion } from "@/components/ui";
import type { FaqItem } from "@/types/content";

/**
 * FaqSection - Manejo de objeciones
 * 
 * Preguntas frecuentes en acordeón
 */

const faqItems: FaqItem[] = [
    {
        id: "1",
        question: "¿Necesito tener un negocio ya funcionando para aprovechar el libro?",
        answer: "No necesariamente. El libro es útil tanto si ya tienes un negocio como si estás en proceso de crearlo. Lo importante es que tengas la intención de emprender y quieras hacerlo de una forma sostenible y alineada contigo. Muchos conceptos aplican incluso a freelancers o profesionales independientes que quieren crecer sin quemarse.",
    },
    {
        id: "2",
        question: "¿Cuánto tiempo me tomará leerlo y aplicarlo?",
        answer: "El libro tiene más de 120 páginas, pero está diseñado para leerse a tu ritmo. Puedes terminarlo en un fin de semana si te sumerges, o tomarte varias semanas trabajando capítulo por capítulo con los ejercicios. Lo importante no es la velocidad, sino la profundidad con la que te permitas reflexionar y aplicar.",
    },
    {
        id: "3",
        question: "¿En qué formato recibo el libro?",
        answer: "Recibirás el libro en formato PDF de alta calidad, optimizado para leer cómodamente en cualquier dispositivo: computadora, tablet o celular. También puedes imprimirlo si prefieres leer en papel. Los bonos (cuaderno de trabajo, checklist y audios) también son digitales y descargables.",
    },
    {
        id: "4",
        question: "¿Qué pasa si no me gusta el contenido?",
        answer: "Tienes 7 días de garantía a través de Hotmart. Si por cualquier razón sientes que el libro no es para ti, puedes solicitar la devolución completa de tu dinero, sin preguntas. Queremos que compres con total tranquilidad.",
    },
    {
        id: "5",
        question: "¿Puedo leerlo desde el celular o tablet?",
        answer: "Sí, absolutamente. El PDF está optimizado para verse bien en cualquier pantalla. Muchos lectores lo leen directamente desde su celular durante momentos libres del día, o en su tablet antes de dormir.",
    },
    {
        id: "6",
        question: "¿Es un libro de autoayuda o de negocios?",
        answer: "Es ambas cosas, y eso es lo que lo hace especial. Combina reflexiones profundas sobre tu relación contigo mismo con herramientas prácticas de negocio. No vas a encontrar promesas vacías ni tácticas manipuladoras, sino un enfoque honesto y humano para construir algo sostenible.",
    },
    {
        id: "7",
        question: "¿Tendré acceso a actualizaciones futuras?",
        answer: "Sí. Cuando compras el libro a precio de lanzamiento, obtienes acceso a todas las actualizaciones futuras sin costo adicional. Si añado nuevos capítulos, recursos o bonos, los recibirás automáticamente.",
    },
];

export function FaqSection() {
    const accordionItems = faqItems.map((item) => ({
        id: item.id,
        trigger: item.question,
        content: item.answer,
    }));

    return (
        <Section
            sectionId="faq"
            variant="muted"
            paddingY="lg"
            size="narrow"
            header={
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        Preguntas frecuentes
                    </h2>
                    <p className="text-lg text-secondary">
                        Si tienes alguna duda que no esté aquí, escríbeme y con gusto te respondo.
                    </p>
                </motion.div>
            }
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-surface rounded-xl border border-border p-6"
            >
                <Accordion items={accordionItems} />
            </motion.div>
        </Section>
    );
}
