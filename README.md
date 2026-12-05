# Emoflora

Tienda online de preparados de Flores de Bach. Hecha con [Astro 4](https://docs.astro.build). "Emoflora" es un nombre provisorio: se cambia en `src/config/sitio.ts`.

## Cómo verla en tu computadora

```sh
npm install
npm run dev      # abre http://localhost:4321
npm run build    # genera el sitio en ./dist/
```

## Dónde se edita cada cosa

| Qué | Dónde |
| :-- | :-- |
| Nombre, Instagram, WhatsApp, correo y aviso legal corto | `src/config/sitio.ts` |
| Fichas de preparados (una por archivo) | `src/content/preparados/*.md` |
| Campos obligatorios de cada ficha | `src/content/config.ts` |
| Fotos de producto | `public/img/preparados/` |
| Páginas (Inicio, Cómo elegir, Sobre mí, Contacto, Aviso legal) | `src/pages/` |
| Colores y tipografías | `src/styles/global.css` |
| Guía de tono y prompts de imágenes | `docs/` |

## Agregar un preparado

1. Copiá una ficha de `src/content/preparados/` y cambiale el nombre de archivo (ese nombre es la dirección: `rescate-emocional.md` → `/tienda/rescate-emocional/`).
2. Completá los campos. Para vender, cargá `precio` (en pesos) y `mercadopago` (el link de pago de Mercado Pago).
3. Sacá `borrador: true` cuando el texto esté revisado.

Antes de publicar, revisá el texto con la [guía de tono](docs/guia-de-tono.md).
