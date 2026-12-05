# Emoflora

Tienda online de elixires florales de Bach. Hecha con [Astro 4](https://docs.astro.build). "Emoflora" es un nombre provisorio: se cambia en `src/config/sitio.ts`.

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
| Fichas de elixires (una por archivo) | `src/content/elixires/*.md` |
| Asociación tradicional de cada flor | `src/data/flores.ts` |
| Campos obligatorios de cada ficha | `src/content/config.ts` |
| Fotos de producto | `public/img/elixires/` |
| Páginas (Inicio, Cómo elegir, Sobre mí, Contacto, Aviso legal) | `src/pages/` |
| Colores y tipografías | `src/styles/global.css` |
| Guía de tono, manual de etiquetas y prompts | `docs/` |

## Agregar un elixir

1. Copiá una ficha de `src/content/elixires/` y cambiale el nombre de archivo (ese nombre es la dirección: `dulces-suenos.md` → `/tienda/dulces-suenos/`). Si usás una flor nueva, agregala en `src/data/flores.ts`.
2. Completá los campos. Para vender, cargá `precio` (en pesos) y `mercadopago` (el link de pago de Mercado Pago).
3. Poné `borrador: false` cuando el texto esté revisado. Sin foto, la tienda muestra una etiqueta de acuarela con los colores de `acuarela`.

Antes de publicar, revisá el texto con la [guía de tono](docs/guia-de-tono.md).
