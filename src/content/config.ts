import { defineCollection, z } from "astro:content";

// Reglas que debe cumplir cada ficha de preparado.
const preparados = defineCollection({
  type: "content",
  schema: z.object({
    nombre: z.string(),
    momento: z.string(), // para qué momento emocional está pensado (sin prometer resultados)
    flores: z.array(z.string()).min(1),
    afirmacion: z.string().optional(),
    presentacion: z.string().default("Gotero de 30 ml"),
    precio: z.number().optional(), // en pesos; vacío = "Consultar"
    mercadopago: z.string().url().optional(), // link de pago de Mercado Pago
    imagen: z.string().optional(),
    alt: z.string().optional(),
    prompt_imagen: z.string().optional(),
    destacado: z.boolean().default(false),
    orden: z.number().default(99),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { preparados };
