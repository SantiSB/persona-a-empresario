"use client";

import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
    id: string;
    trigger: ReactNode;
    content: ReactNode;
}

export interface AccordionProps {
    /** Items del acordeón */
    items: AccordionItemData[];
    /** Clase adicional para el contenedor */
    className?: string;
    /** Si permite múltiples items abiertos */
    allowMultiple?: boolean;
}

/**
 * Componente Accordion - Estilo Clean
 */
export function Accordion({ items, className, allowMultiple = false }: AccordionProps) {
    const [openItems, setOpenItems] = useState<Set<string>>(new Set());

    const toggleItem = (id: string) => {
        setOpenItems((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                if (!allowMultiple) {
                    newSet.clear();
                }
                newSet.add(id);
            }
            return newSet;
        });
    };

    return (
        <div className={cn("space-y-4", className)}>
            {items.map((item) => (
                <AccordionItem
                    key={item.id}
                    item={item}
                    isOpen={openItems.has(item.id)}
                    onToggle={() => toggleItem(item.id)}
                />
            ))}
        </div>
    );
}

interface AccordionItemProps {
    item: AccordionItemData;
    isOpen: boolean;
    onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
    return (
        <div
            className={cn(
                "border rounded-xl transition-all duration-200 overflow-hidden",
                isOpen
                    ? "bg-surface border-accent/30 shadow-sm"
                    : "bg-surface border-border hover:border-secondary/30"
            )}
        >
            <button
                onClick={onToggle}
                className={cn(
                    "flex w-full items-center justify-between text-left px-6 py-4",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                )}
                aria-expanded={isOpen}
            >
                <span className={cn(
                    "text-lg font-medium pr-4 transition-colors",
                    isOpen ? "text-primary" : "text-secondary"
                )}>
                    {item.trigger}
                </span>
                <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                        "flex-shrink-0",
                        isOpen ? "text-accent" : "text-muted"
                    )}
                >
                    <ChevronDownIcon />
                </motion.span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-6 pb-6 pt-0 text-secondary leading-relaxed border-t border-transparent">
                            {item.content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ChevronDownIcon() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <polyline points="6 9 12 15 18 9" />
        </svg>
    );
}
