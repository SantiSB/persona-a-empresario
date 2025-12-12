"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import { HOTMART_CHECKOUT_URL } from "@/config/checkout";

/**
 * FooterSection - Cierre + legales
 * 
 * Resumen corto, último CTA y enlaces legales
 * 
 * TODO: El autor debe actualizar:
 * - Nombre del autor
 * - Año de copyright
 * - Enlaces a políticas reales
 */

export function FooterSection() {
    // TODO: Reemplazar con el nombre real del autor
    const authorName = "Tu Nombre";
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary text-white">
            {/* CTA final */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                        ¿Listo para emprender sin perderte a ti mismo?
                    </h2>
                    <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                        Da el primer paso hacia un emprendimiento más consciente, sostenible y alineado con quien realmente eres.
                    </p>
                    <Button
                        size="lg"
                        onClick={() => window.open(HOTMART_CHECKOUT_URL, "_blank")}
                        className="bg-white text-primary hover:bg-white/90 hover:text-primary"
                        aria-label="Comprar el libro De Persona a Empresario"
                    >
                        Quiero mi copia ahora
                    </Button>
                </motion.div>
            </div>

            {/* Separador */}
            <div className="border-t border-white/10" />

            {/* Footer inferior */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo / Nombre */}
                    <div className="text-center md:text-left">
                        <p className="font-heading font-semibold text-lg">
                            De Persona a Empresario
                        </p>
                        <p className="text-sm text-white/60">
                            Un libro de {authorName}
                        </p>
                    </div>

                    {/* Links legales */}
                    {/* TODO: Actualizar con enlaces a políticas reales */}
                    <nav className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
                        <a
                            href="#"
                            className="hover:text-white transition-colors"
                            aria-label="Términos y condiciones"
                        >
                            Términos y condiciones
                        </a>
                        <a
                            href="#"
                            className="hover:text-white transition-colors"
                            aria-label="Política de privacidad"
                        >
                            Política de privacidad
                        </a>
                        <a
                            href="#"
                            className="hover:text-white transition-colors"
                            aria-label="Contacto"
                        >
                            Contacto
                        </a>
                    </nav>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-sm text-white/40">
                        © {currentYear} {authorName}. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-white/30 mt-2">
                        Este producto es vendido a través de Hotmart. La plataforma Hotmart no posee editorial
                        ni responsabilidad sobre el contenido de este producto.
                    </p>
                </div>
            </div>
        </footer>
    );
}
