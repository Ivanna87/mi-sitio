// Cuestionario previo a la Fórmula personalizada.
// Se basa en los 7 grupos emocionales del Dr. Bach: cada afirmación está ligada a una flor
// (la flor no se muestra a quien completa; le llega a Ivi junto con la respuesta).

export interface Afirmacion { flor: string; texto: string; alerta?: boolean }
export interface Grupo { titulo: string; afirmaciones: Afirmacion[] }

export const GRUPOS: Grupo[] = [
  {
    titulo: "Miedos",
    afirmaciones: [
      { flor: "Mimulus", texto: "Siento timidez o miedos concretos del día a día, con causas que puedo identificar." },
      { flor: "Rock Rose", texto: "Vivo momentos de miedo muy intenso que me paralizan." },
      { flor: "Cherry Plum", texto: "Me da miedo perder el control y reaccionar de una forma que no quiero." },
      { flor: "Aspen", texto: "Tengo miedos vagos, sin saber de dónde vienen, o temores que aparecen de noche." },
      { flor: "Red Chestnut", texto: "Me preocupo mucho y todo el tiempo por la salud y la seguridad de mis seres queridos." },
    ],
  },
  {
    titulo: "Dudas y confianza",
    afirmaciones: [
      { flor: "Cerato", texto: "Dudo de mi propio criterio y busco todo el tiempo la opinión o la aprobación de otros." },
      { flor: "Scleranthus", texto: "Me cuesta mucho decidir entre dos opciones y mi ánimo cambia de un extremo al otro." },
      { flor: "Gentian", texto: "Me desanimo fácilmente ante un obstáculo o un retraso." },
      { flor: "Gorse", texto: "Siento que mi situación no tiene salida y me dan ganas de bajar los brazos." },
      { flor: "Hornbeam", texto: "Me siento sin energía antes de empezar el día y me cuesta arrancar con mis obligaciones." },
      { flor: "Wild Oat", texto: "Siento insatisfacción porque no tengo en claro cuál es mi camino o mi vocación." },
    ],
  },
  {
    titulo: "Conexión con el presente",
    afirmaciones: [
      { flor: "Clematis", texto: "Suelo estar en las nubes, me distraigo con facilidad y me cuesta poner los pies en la tierra." },
      { flor: "Honeysuckle", texto: "Vivo pensando en el pasado y extraño etapas anteriores de mi vida." },
      { flor: "Wild Rose", texto: "Siento apatía o resignación y no encuentro ganas de cambiar lo que me pasa." },
      { flor: "Olive", texto: "Me siento sin fuerzas, física y mentalmente, después de un esfuerzo largo." },
      { flor: "White Chestnut", texto: "Los mismos pensamientos dan vueltas en mi cabeza, como un disco rayado." },
      { flor: "Mustard", texto: "Tengo momentos de tristeza que llegan y se van sin una causa que pueda identificar." },
      { flor: "Chestnut Bud", texto: "Siento que tropiezo siempre con la misma piedra y repito los mismos errores." },
    ],
  },
  {
    titulo: "Soledad y vínculos",
    afirmaciones: [
      { flor: "Water Violet", texto: "Soy una persona reservada, prefiero atravesar las cosas sola o solo y a veces me aíslo." },
      { flor: "Impatiens", texto: "Soy impaciente, me cuesta adaptarme al ritmo de los demás y vivo de forma acelerada." },
      { flor: "Heather", texto: "Me centro mucho en mis problemas y siento la necesidad de hablar de ellos todo el tiempo." },
    ],
  },
  {
    titulo: "Influencia de los demás y del entorno",
    afirmaciones: [
      { flor: "Agrimony", texto: "Escondo mis preocupaciones detrás de una sonrisa o del buen humor." },
      { flor: "Centaury", texto: "Me cuesta decir que no y dejo mis necesidades de lado para ayudar o agradar a otros." },
      { flor: "Walnut", texto: "Estoy atravesando un cambio grande (familiar, laboral o de etapa de vida) y me siento muy influenciable." },
      { flor: "Holly", texto: "Tengo momentos de enojo, celos, desconfianza o ganas de revancha." },
    ],
  },
  {
    titulo: "Desánimo",
    afirmaciones: [
      { flor: "Larch", texto: "Siento que no voy a poder, anticipo el fracaso y no empiezo proyectos por falta de confianza." },
      { flor: "Pine", texto: "Siento mucha culpa, me reprocho cosas o siento que no merezco lo bueno." },
      { flor: "Elm", texto: "Me siento desbordada o desbordado por tantas responsabilidades y compromisos." },
      { flor: "Sweet Chestnut", texto: "Siento una angustia muy grande, como si hubiera llegado al fondo y no pudiera más.", alerta: true },
      { flor: "Star of Bethlehem", texto: "Viví una pérdida, un susto o una situación muy fuerte (reciente o antigua) que todavía siento." },
      { flor: "Willow", texto: "Siento resentimiento, me cuesta perdonar y siento que la vida es injusta conmigo." },
      { flor: "Oak", texto: "Tengo un sentido del deber tan fuerte que sigo adelante aunque esté agotada o agotado." },
      { flor: "Crab Apple", texto: "Me preocupan mucho la limpieza y el orden, o siento rechazo hacia mi propio cuerpo." },
    ],
  },
  {
    titulo: "Preocupación por los demás",
    afirmaciones: [
      { flor: "Chicory", texto: "Tiendo a ser posesiva o posesivo con quienes quiero y me duele si no recibo atención." },
      { flor: "Vervain", texto: "Me entusiasmo muchísimo con mis ideas, me cuesta relajarme y suelo sobrecargarme." },
      { flor: "Vine", texto: "Soy muy competitiva o competitivo, y me pongo inflexible cuando estoy a cargo." },
      { flor: "Beech", texto: "Suelo ser crítica o crítico con quienes no hacen las cosas como yo espero." },
      { flor: "Rock Water", texto: "Me exijo muchísimo para hacer todo perfecto y me cuesta darme permisos." },
    ],
  },
];

export const CUERPO = [
  "Me cuesta desconectar a la noche, tengo pesadillas o me despierto sin energía.",
  "Siento tensión en el cuerpo: cuello, espalda o mandíbula.",
  "Las emociones se me sienten en la panza o en mi relación con la comida.",
  "Cuando estoy con estrés, lo noto en la piel.",
];
