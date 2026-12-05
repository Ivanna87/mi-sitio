// Datos generales de la tienda. Cambiar el nombre acá lo cambia en todo el sitio.
export const SITIO = {
  nombre: "Emoflora",
  bajada: "Flores de Bach para acompañar tus emociones",
  instagram: "https://www.instagram.com/floresdebach.velisa/",
  whatsapp: "", // ej: "https://wa.me/549XXXXXXXXXX"
  email: "", // ej: "hola@emoflora.com"
  // Dónde llegan las respuestas del cuestionario: link de Formspree (https://formspree.io/f/xxxx).
  // Vacío = si hay WhatsApp, se envía por WhatsApp; si tampoco hay, el botón queda desactivado.
  formulario: "",
  // Aviso obligatorio de la guía de marca: va en cada ficha y en el pie.
  aviso:
    "Los preparados florales de Bach son productos de bienestar basados en la tradición del sistema del Dr. Edward Bach. No son medicamentos, no diagnostican, tratan, curan ni previenen enfermedades y no reemplazan la consulta ni el tratamiento con un profesional de la salud. Si estás atravesando un momento difícil, consultá con un médico o psicólogo.",
};

export const MENU = [
  { href: "/", texto: "Inicio" },
  { href: "/tienda/", texto: "Tienda" },
  { href: "/como-elegir/", texto: "Cómo elegir" },
  { href: "/sobre-mi/", texto: "Sobre mí" },
  { href: "/contacto/", texto: "Contacto" },
];
