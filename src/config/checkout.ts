/**
 * ============================================
 * CHECKOUT CONFIGURATION
 * ============================================
 * 
 * ⚠️ IMPORTANTE: El autor debe reemplazar esta URL
 * con el link real de checkout de Hotmart antes de publicar.
 */

/**
 * URL del checkout de Hotmart
 * 
 * TODO: Reemplazar con tu URL real de Hotmart
 * Ejemplo: "https://pay.hotmart.com/XXXXXXXXX"
 */
export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/T100753098H?off=qr4qxr52&checkoutMode=10&bid=1765494401519&fbclid=PAVERFWAOoLddleHRuA2FlbQIxMABzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacH-ow4DZ7cyguggcGYtMyZxo8DRCoSHrNiRExeMUUho5OHqsblRBsIRWyr4g_aem_0yffpchp77hqN2tHg-TFkQ";

/**
 * Texto de microcopy para el checkout
 */
export const CHECKOUT_MICROCOPY = {
    // Texto bajo el botón de compra
    accessText: "Acceso inmediato al finalizar tu pago en Hotmart.",

    // Garantía de Hotmart
    guaranteeText: "Garantía de 7 días. Si no te convence, te devolvemos el 100%.",

    // Urgencia (ajustar según estrategia)
    urgencyText: "Precio especial de lanzamiento por tiempo limitado.",
} as const;
