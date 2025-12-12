"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button, Badge } from "@/components/ui";
import { HOTMART_CHECKOUT_URL, CHECKOUT_MICROCOPY } from "@/config/checkout";
import { scrollToSection } from "@/lib/utils";

/**
 * HeroSection - Rediseño Moderno / Tech
 * 
 * Layout: 2 Columnas (Texto Izq / Imagen Der)
 * Estilo: Clean, SaaS-like, Gradiente sutil
 */
export function HeroSection() {
    const benefits = [
        "Construye sin sacrificar tu bienestar",
        "Pon límites sin sabotear tu crecimiento",
        "Recupera tu esencia mientras emprendes",
    ];

    return (
        <section className="relative bg-background overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-32 lg:pb-32">
            {/* Fondo con gradiente sutil tech */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-background to-surface-muted pointer-events-none" />

            {/* Círculo decorativo difuso (glow) */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-light/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Columna Texto */}
                    <div className="text-center lg:text-left">
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex justify-center lg:justify-start mb-6"
                        >
                            <Badge variant="accent" size="md" className="shadow-sm">
                                🚀 Nuevo lanzamiento digital
                            </Badge>
                        </motion.div>

                        {/* Título */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-primary leading-[1.1] mb-6 tracking-tight"
                        >
                            De Persona a <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Empresario
                            </span>
                        </motion.h1>

                        {/* Subtítulo */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-secondary font-medium mb-8 max-w-2xl mx-auto lg:mx-0"
                        >
                            Una guía emocional y práctica para construir un negocio sin perderte a ti mismo.
                        </motion.p>

                        {/* Beneficios rápidos */}
                        <motion.ul
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="space-y-3 mb-10 text-left max-w-md mx-auto lg:mx-0"
                        >
                            {benefits.map((benefit, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                    className="flex items-center gap-3 text-secondary"
                                >
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center">
                                        <CheckIcon />
                                    </span>
                                    <span className="font-medium">{benefit}</span>
                                </motion.li>
                            ))}
                        </motion.ul>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6"
                        >
                            <Button
                                size="xl"
                                onClick={() => window.open(HOTMART_CHECKOUT_URL, "_blank")}
                                className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
                            >
                                Quiero mi copia ahora
                            </Button>
                            <Button
                                variant="ghost"
                                size="lg"
                                onClick={() => scrollToSection("contenido")}
                                className="rounded-full border border-border hover:bg-surface hover:border-secondary"
                            >
                                Ver contenido
                            </Button>
                        </motion.div>

                        {/* Microcopy */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            className="text-sm text-muted"
                        >
                            ⚡ {CHECKOUT_MICROCOPY.urgencyText}
                        </motion.p>
                    </div>

                    {/* Columna Imagen (Portada Libro) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30, rotate: 5 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                        className="relative mx-auto lg:mx-0 max-w-[350px] lg:max-w-full"
                    >
                        {/* Efecto de sombra/glow detrás del libro */}
                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full transform translate-y-10 scale-90" />

                        <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/50 transform hover:-translate-y-2 transition-transform duration-500">
                            <Image
                                src="/images/portada.jpeg"
                                alt="Portada del libro De Persona a Empresario"
                                width={500}
                                height={750}
                                className="w-full h-auto object-cover"
                                priority
                            />
                        </div>

                        {/* Floating Badge (Social Proof) */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1, duration: 0.5 }}
                            className="absolute -bottom-6 -left-6 bg-surface p-4 rounded-xl shadow-xl border border-border flex items-center gap-3 max-w-[200px]"
                        >
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold border-2 border-white">A</div>
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold border-2 border-white">B</div>
                                <div className="w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold border-2 border-white">C</div>
                            </div>
                            <div className="text-xs font-medium text-secondary">
                                <span className="text-primary font-bold block">+500</span> lectores
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

function CheckIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}
