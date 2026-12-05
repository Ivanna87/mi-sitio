import { defineCollection, z } from "astro:content";
import { FLORES, NOMBRE_RESCATE } from "../data/flores";

export const CATEGORIAS = {
  combinadas: "Fórmulas combinadas",
  aprendizaje: "Educación y aprendizaje",
  bienestar: "Bienestar general",
  personal: "A tu medida",
} as const;

// Etiquetas del catálogo: siempre momentos, nunca síntomas (ver guía de marca).
export const MOMENTOS = ["Descanso", "Pausa", "Confianza", "Cambios", "Familia"] as const;

const nombreFlor = z.string().refine((f) => f in FLORES || f === NOMBRE_RESCATE || f.startsWith("A confirmar"), {
  message: "Flor desconocida: revisá la ortografía o agregala en src/data/flores.ts",
});

// Reglas que debe cumplir cada ficha de elixir.
const elixires = defineCollection({
  type: "content",
  schema: z.object({
    nombre: z.string(), // nombre tal como va en la etiqueta, sin "Elixir"
    bajada: z.string().max(90), // una línea, máximo ~12 palabras: el momento que acompaña
    categoria: z.enum(Object.keys(CATEGORIAS) as [keyof typeof CATEGORIAS]),
    momento: z.enum(MOMENTOS),
    flores: z.array(nombreFlor).min(1),
    intencion: z.string().optional(), // frase en primera persona, sin promesa de salud
    nota: z.string().optional(), // aclaración extra (ej. uso en el baño)
    acuarela: z.array(z.string()).min(1).max(3), // colores de la mancha de acuarela
    ilustracion: z.string().optional(), // ilustración central de la etiqueta
    presentacion: z.string().default("Gotero de 30 ml"),
    precio: z.number().optional(), // en pesos; vacío = "Precio a consultar"
    mercadopago: z.string().url().optional(), // link de pago de Mercado Pago
    imagen: z.string().optional(),
    alt: z.string().optional(),
    orden: z.number().default(99),
    destacado: z.boolean().default(false),
    borrador: z.boolean().default(true),
  }),
});

export const collections = { elixires };
