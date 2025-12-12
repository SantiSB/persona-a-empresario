"use client";

import { motion } from "framer-motion";
import { Section, Card, Button, Badge } from "@/components/ui";
import { HOTMART_CHECKOUT_URL, CHECKOUT_MICROCOPY } from "@/config/checkout";
import type { PricingInfo } from "@/types/content";

/**
 * OfferSection - Cierre de venta
 * 
 * Tarjeta de precio con:
 * - Precio actual y ancla
 * - Lista de lo que incluye
 * - Urgencia/escasez ética
 * - Garantía
 * - CTA principal
 */

// TODO: Actualizar precios según estrategia de lanzamiento
const pricing: PricingInfo = {
    currentPrice: 19,
    originalPrice: 49,
    currency: "USD",
    currencySymbol: "$",
};

const includedItems = [
    "Libro completo en PDF (más de 120 páginas)",
    "Ejercicios prácticos al final de cada capítulo",
    "Cuaderno de trabajo descargable",
    "Checklist semanal de equilibrio",
    "Audios de reconexión para momentos de crisis",
    "Acceso a futuras actualizaciones del libro",
];

export function OfferSection() {
    const discountPercent = Math.round(
        ((pricing.originalPrice - pricing.currentPrice) / pricing.originalPrice) * 100
    );

    return (
        <Section
            sectionId="oferta"
            variant="default"
            paddingY="xl"
        >
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
                        Tu inversión para no perderte a ti mismo<br />
                        mientras construyes tu negocio
                    </h2>
                </motion.div>

                {/* Pricing Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Card
                        variant="elevated"
                        padding="none"
                        className="overflow-hidden border-2 border-accent"
                    >
                        {/* Badge de oferta */}
                        <div className="bg-accent text-white text-center py-3 px-4">
                            <p className="font-semibold">
                                🎉 Precio especial de lanzamiento — Ahorra {discountPercent}%
                            </p>
                        </div>

                        <div className="p-8">
                            {/* Precio */}
                            <div className="text-center mb-8">
                                <div className="flex items-center justify-center gap-4 mb-2">
                                    <span className="text-2xl text-muted line-through">
                                        {pricing.currencySymbol}{pricing.originalPrice} {pricing.currency}
                                    </span>
                                    <Badge variant="accent" size="md">
                                        -{discountPercent}%
                                    </Badge>
                                </div>
                                <div className="flex items-baseline justify-center gap-2">
                                    <span className="text-6xl font-heading font-bold text-primary">
                                        {pricing.currencySymbol}{pricing.currentPrice}
                                    </span>
                                    <span className="text-xl text-secondary">
                                        {pricing.currency}
                                    </span>
                                </div>
                                <p className="text-muted mt-2">
                                    Pago único. Acceso de por vida.
                                </p>
                            </div>

                            {/* Lo que incluye */}
                            <div className="mb-8">
                                <h3 className="font-heading font-semibold text-primary mb-4 text-center">
                                    Todo lo que incluye:
                                </h3>
                                <ul className="space-y-3">
                                    {includedItems.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-success text-white flex items-center justify-center mt-0.5">
                                                <CheckIcon />
                                            </span>
                                            <span className="text-secondary">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <Button
                                size="xl"
                                fullWidth
                                onClick={() => window.open(HOTMART_CHECKOUT_URL, "_blank")}
                                className="mb-4"
                                aria-label="Comprar el libro De Persona a Empresario"
                            >
                                Comprar ahora
                            </Button>

                            {/* Microcopy */}
                            <p className="text-center text-sm text-muted mb-6">
                                {CHECKOUT_MICROCOPY.accessText}
                            </p>

                            {/* Garantía */}
                            <div className="bg-surface-muted rounded-lg p-4 flex items-start gap-3">
                                <ShieldIcon className="w-8 h-8 text-success flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-primary mb-1">
                                        Garantía de 7 días
                                    </p>
                                    <p className="text-sm text-secondary">
                                        {CHECKOUT_MICROCOPY.guaranteeText}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Urgencia ética */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-center text-sm text-muted mt-6 max-w-md mx-auto"
                >
                    ⏰ {CHECKOUT_MICROCOPY.urgencyText} El precio subirá cuando se añadan
                    nuevas actualizaciones y bonos.
                </motion.p>
            </div>
        </Section>
    );
}

function CheckIcon() {
    return (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function ShieldIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="9 12 11 14 15 10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
