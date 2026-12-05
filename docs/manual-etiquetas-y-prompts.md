# Manual de etiquetas y prompts de imágenes

Basado en el manual de diseño de Ivi y en la [guía de marca](https://claude.ai/artifact/4fHv9jfDLP5npDoVte8huy). Los datos de cada elixir (nombre, flores, colores, ilustración) salen de su ficha en `src/content/elixires/`; si cambiás una ficha, actualizá también su prompt acá.

## Estilo común de la etiqueta

- Fondo blanco suave o texturizado, con una única mancha de acuarela traslúcida en el centro.
- Nombre del elixir en Playfair Display (serif); subtítulos y flores en Manrope (sans-serif).
- Educación y aprendizaje: manchas con formas algo más definidas y geometrías sutiles de fondo (enfoque, orden, claridad).
- Frente: marca, "Elixir", nombre, flores separadas por " + " y 30 ml. Sin frases de beneficios ni flechas.
- Revisar letra por letra los nombres de las flores en la imagen generada.

## Reverso (igual en todas)

```text
MODO DE USO:
Tomar 4 gotas directamente debajo de la lengua, 4 veces al día, o según la indicación de tu terapeuta floral. Evitar que el gotero toque la boca.
Consultá con un profesional si estás embarazada, en período de lactancia, tomás medicación o es para un niño. También se pueden usar en animales y plantas.

CONSERVACIÓN:
Mantener en un lugar fresco y lejos de la luz solar directa.

[MARCA]
Hecho a mano en Argentina con tinturas madre, agua y coñac como conservante.
Para embarazadas se prepara sin alcohol.
Contenido neto: 30 ml
Producto de bienestar basado en el sistema del Dr. Edward Bach. No es un medicamento.
```

## Mirada de la marca

Para usar en Inicio, Cómo elegir, Sobre mí y redes (redactado en lenguaje de tradición, sin prometer resultados):

> Según la mirada del Dr. Bach, las flores no buscan solo que te sientas mejor por un momento. Invitan a un camino de autoconocimiento y transformación personal, que empieza en vos y después se nota en tus vínculos con los demás.

## Prompt por elixir

Plantilla: foto de producto de la guía de marca (frasco ámbar, fondo crema lino, luz natural, 4:5) con la etiqueta del manual. Reemplazá `[MARCA]` cuando esté definida.

### Elixir Vitalidad Total

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #9CAF88, #F2E3A0 y, en el centro, una ilustración en acuarela de hojas de olivo (Olive) entrelazadas con pequeñas flores silvestres rosadas y amarillas. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Vitalidad Total"; en Manrope pequeña: "Olive + Hornbeam + Elm + Wild Rose + Gentian" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Armonía Corporal

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #D9D0E8, #CFCFD4 y, en el centro, una ilustración en acuarela de flores blancas de manzano silvestre (Crab Apple) con trazos circulares minimalistas. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Armonía Corporal"; en Manrope pequeña: "Gentian + Crab Apple + Mimulus + Larch + Olive" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Reconexión Íntima

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #B49CCB, #BFD6E8 y, en el centro, una ilustración en acuarela de una flor de Water Violet flotando sobre una mancha de agua serena. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Reconexión Íntima"; en Manrope pequeña: "Water Violet + Crab Apple + Wild Rose + Larch + Rock Water" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Confianza y Plenitud

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #D2A65A, #E2B878, #9CAF88 y, en el centro, una ilustración en acuarela de brotes dorados de Chestnut Bud abriéndose hacia arriba. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Confianza y Plenitud"; en Manrope pequeña: "Larch + Mimulus + Gentian + Crab Apple + Chestnut Bud + Gorse + Impatiens" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Primeros Pasos

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #E3DAF0, #F6F3FA y, en el centro, una ilustración en acuarela de la estrella de seis pétalos de Star of Bethlehem abrazando una hoja de nogal (Walnut). Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Primeros Pasos"; en Manrope pequeña: "Star of Bethlehem + Walnut" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Nuevos Comienzos

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #F2B5A0, #F5C7B4 y, en el centro, una ilustración en acuarela de ramas trepadoras de Honeysuckle floreciendo hacia adelante. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Nuevos Comienzos"; en Manrope pequeña: "Honeysuckle + Mimulus + Walnut + Olive" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Enfoque Absoluto

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #8E9CC9, #EEF1F8 y, en el centro, una ilustración en acuarela de flores de White Chestnut alineadas con la silueta de Clematis. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Enfoque Absoluto"; en Manrope pequeña: "Clematis + Elm + Larch + White Chestnut + Gentian" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Sabiduría y Consciencia

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #7FA2D6, #B7D8A8 y, en el centro, una ilustración en acuarela de pétalos abiertos de Cerato rodeados de brotes en crecimiento. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Sabiduría y Consciencia"; en Manrope pequeña: "Crab Apple + Chestnut Bud + Walnut + Cerato" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Aprendizaje Activo

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #EFCB68, #C9BCE0 y, en el centro, una ilustración en acuarela de tres hojas cayendo con armonía sobre un cáliz floral. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Aprendizaje Activo"; en Manrope pequeña: "Fórmula de rescate + Chestnut Bud + Crab Apple" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Dulces Sueños

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #9F86C0, #C8B8E0, #D6D4DC y, en el centro, una ilustración en acuarela de flores de Aspen y White Chestnut bajo un velo traslúcido nocturno. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Dulces Sueños"; en Manrope pequeña: "Fórmula de rescate + White Chestnut + Vervain + Pine + Mimulus + Aspen" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Bienestar en Ruta

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #A8D8D2, #9CAF88 y, en el centro, una ilustración en acuarela de dos tallos cruzados de Scleranthus en equilibrio. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Bienestar en Ruta"; en Manrope pequeña: "Fórmula de rescate + Scleranthus" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Consciencia Plena

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #E6CF6E, #A3A97A y, en el centro, una ilustración en acuarela de una flor de Agrimony con los pétalos abriéndose hacia arriba. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Consciencia Plena"; en Manrope pequeña: "A confirmar: fórmula de 9 flores" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Fuerza de Voluntad

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #7FC2A2, #4F7A5E y, en el centro, una ilustración en acuarela de una vid trepadora (Vine) con zarcillos firmes. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Fuerza de Voluntad"; en Manrope pequeña: "Agrimony + Vine + Pine" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Rescate Emocional

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #E8C4C0, #9CAF88 y, en el centro, una ilustración en acuarela de cinco flores pequeñas en ronda. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Rescate Emocional"; en Manrope pequeña: "Rock Rose + Clematis + Impatiens + Cherry Plum + Star of Bethlehem" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Luz Interior

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #F2DFA0, #E2B878 y, en el centro, una ilustración en acuarela de pequeñas flores doradas alrededor de un rayo de luz. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Luz Interior"; en Manrope pequeña: "Larch + Mimulus + Elm + White Chestnut + Chestnut Bud + Clematis + Hornbeam" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```

### Elixir Fórmula Personalizada

```text
Fotografía de producto profesional, estilo editorial minimalista y cálido. Frasco gotero de vidrio ámbar de 30 ml con tapa blanca. Etiqueta de papel blanco suave texturizado con una única mancha de acuarela traslúcida en tonos #E8C4C0, #B7A6CF y, en el centro, una ilustración en acuarela de un ramo pequeño de flores variadas. Sobre la etiqueta, en tipografía Playfair Display marrón cacao: "[MARCA]", debajo "Elixir" y el nombre "Fórmula Personalizada"; en Manrope pequeña: "A confirmar: se eligen en la consulta" y "30 ml", escritos exactamente así. Fondo de papel texturado crema lino (#F3ECE0), con flores y hojas naturales en los bordes sin tapar la etiqueta. Vista frontal, frasco centrado ocupando la mitad del encuadre, espacio libre arriba. Luz natural suave de ventana lateral, sombras cortas y difusas. Formato 4:5. Sin personas, sin elementos médicos, sin texto fuera de la etiqueta.
```
