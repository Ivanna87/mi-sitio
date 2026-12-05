// Asociación tradicional de cada flor según el sistema del Dr. Bach.
// Se muestra en las fichas en lenguaje de tradición ("se asocia a…").
export const FLORES: Record<string, string> = {
  Beech: "la crítica y la intolerancia hacia los demás",
  Centaury: "la dificultad para decir que no",
  Chicory: "el amor que necesita control y atención",
  Heather: "la necesidad de hablar todo el tiempo de lo que nos pasa",
  Holly: "el enojo, los celos y la desconfianza",
  Mustard: "la tristeza que llega y se va sin causa aparente",
  Oak: "el esfuerzo que sigue aunque el cuerpo pida parar",
  "Red Chestnut": "la preocupación por las personas que queremos",
  "Sweet Chestnut": "la angustia de sentir que no se puede más",
  "Wild Oat": "la búsqueda del propio camino",
  Willow: "el resentimiento y la sensación de injusticia",
  Agrimony: "la inquietud que se esconde detrás de un \"estoy bien\"",
  Aspen: "los miedos vagos, sin una causa clara",
  Cerato: "la confianza en el propio criterio",
  "Cherry Plum": "el miedo a perder el control",
  "Chestnut Bud": "aprender de la experiencia",
  Clematis: "la mente distraída, \"en otro lado\"",
  "Crab Apple": "la relación con la propia imagen y la sensación de limpieza",
  Elm: "la sensación de que las responsabilidades nos superan",
  Gentian: "el desánimo ante los contratiempos",
  Gorse: "los momentos en que cuesta mantener la esperanza",
  Honeysuckle: "la nostalgia y el apego al pasado",
  Hornbeam: "el cansancio mental frente a la rutina",
  Impatiens: "la impaciencia y la tensión",
  Larch: "la falta de confianza en las propias capacidades",
  Mimulus: "los miedos concretos y cotidianos",
  Olive: "el cansancio después de un gran esfuerzo",
  Pine: "la culpa y la autoexigencia",
  "Rock Rose": "el miedo intenso",
  "Rock Water": "la rigidez y la exigencia con uno mismo",
  Scleranthus: "la indecisión y los vaivenes",
  "Star of Bethlehem": "el impacto de una situación fuerte",
  Vervain: "el entusiasmo que no se apaga y la mente acelerada",
  Vine: "la fuerza de voluntad y el deseo de control",
  Walnut: "los momentos de cambio y adaptación",
  "Water Violet": "la reserva y la distancia con los demás",
  "White Chestnut": "los pensamientos que dan vueltas una y otra vez",
  "Wild Rose": "la apatía y la falta de entusiasmo",
};

// La fórmula de rescate se lista como una sola entrada en las fichas.
export const FORMULA_RESCATE = ["Rock Rose", "Clematis", "Impatiens", "Cherry Plum", "Star of Bethlehem"];
export const NOMBRE_RESCATE = "Fórmula de rescate";

// Devuelve la frase completa que acompaña a la flor en la ficha.
export function asociacion(flor: string): string | undefined {
  if (flor === NOMBRE_RESCATE)
    return `las cinco flores que el Dr. Bach combinó para los momentos intensos: ${FORMULA_RESCATE.join(", ")}.`;
  const a = FLORES[flor];
  if (!a) return undefined;
  return "se asocia " + (a.startsWith("el ") ? "al " + a.slice(3) : "a " + a) + ".";
}
