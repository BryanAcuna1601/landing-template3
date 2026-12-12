import heroImage from "../assets/images/hero.webp";
import aboutImage from "../assets/images/about.webp";
import avatar1 from "../assets/images/avatar-1.webp";
import avatar2 from "../assets/images/avatar-2.webp";
import avatar3 from "../assets/images/avatar-3.webp";

import {
  Stethoscope,
  Syringe,
  HeartPulse,
  Microscope,
  Scissors,
  House,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const phone = "56912345678"; // internacional, sin "+" ni espacios
const address = "Av. Ejemplo 1234, Santiago, Región Metropolitana, Chile";

export const siteConfig = {
  brand: "Huellitas",
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Preguntas", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ],
  cta: { label: "Agendar", href: "#contacto" },
  hero: {
    eyebrow: "Clínica veterinaria en Santiago",
    title: "Cuidamos a tu mascota como parte de la familia",
    subtitle:
      "Consultas, vacunas y urgencias con un equipo cercano que prioriza el bienestar y la tranquilidad de tu compañero.",
    primaryCta: { label: "Agendar hora", href: "#contacto" },
    secondaryCta: { label: "Ver servicios", href: "#servicios" },
    image: {
      src: heroImage,
      alt: "Veterinaria revisando con cariño a un perro en la clínica",
    },
    stats: [
      { value: "+12", label: "años cuidando mascotas" },
      { value: "+3.000", label: "pacientes atendidos" },
      { value: "24/7", label: "atención de urgencias" },
    ],
  },
  services: {
    title: "Nuestros servicios",
    subtitle: "Atención integral para perros, gatos y otras mascotas, en cada etapa de su vida.",
    items: [
      {
        icon: Stethoscope,
        title: "Consulta general",
        description: "Control de salud, diagnóstico y seguimiento personalizado para tu mascota.",
      },
      {
        icon: Syringe,
        title: "Vacunación y desparasitación",
        description: "Planes preventivos según la edad, la especie y el estilo de vida de tu mascota.",
      },
      {
        icon: HeartPulse,
        title: "Urgencias",
        description: "Atención rápida ante accidentes, intoxicaciones o cualquier emergencia.",
      },
      {
        icon: Microscope,
        title: "Exámenes y laboratorio",
        description: "Exámenes de sangre, imagenología y otros estudios para un diagnóstico preciso.",
      },
      {
        icon: Scissors,
        title: "Peluquería y baño",
        description: "Cuidado del pelaje, uñas e higiene en un ambiente tranquilo y seguro.",
      },
      {
        icon: House,
        title: "Atención a domicilio",
        description: "Vamos a tu casa para que tu mascota esté cómoda y sin estrés.",
      },
    ],
  },
  about: {
    eyebrow: "Sobre nosotros",
    title: "Un equipo que ama lo que hace",
    description:
      "Somos una clínica veterinaria familiar. Escuchamos tus dudas, explicamos cada diagnóstico con claridad y tratamos a cada paciente con el cariño que se merece.",
    image: {
      src: aboutImage,
      alt: "Equipo veterinario sonriendo junto a un perro en la sala de consulta",
    },
    highlights: [
      "Atención cercana y sin apuros",
      "Diagnósticos claros y bien explicados",
      "Medicina preventiva para toda la vida",
    ],
    stats: [
      { value: "+12", label: "Años de experiencia" },
      { value: "+3.000", label: "Pacientes atendidos" },
      { value: "98%", label: "Familias satisfechas" },
      { value: "24/7", label: "Urgencias" },
    ],
  },
  testimonials: {
    title: "Lo que dicen las familias",
    subtitle: "La confianza de quienes nos entregan a sus compañeros.",
    items: [
      {
        quote:
          "Trataron a mi perro con muchísimo cariño y me explicaron todo con calma. Se nota que aman su trabajo.",
        name: "Nombre Apellido",
        role: "Tutora de Luna",
        rating: 5,
        avatar: avatar1,
      },
      {
        quote:
          "Llegamos de urgencia un domingo y nos atendieron de inmediato. Hoy mi gato está perfecto.",
        name: "Nombre Apellido",
        role: "Tutor de Simón",
        rating: 5,
        avatar: avatar2,
      },
      {
        quote:
          "Desde cachorro lo vacunamos y controlamos aquí. Siempre nos hacen sentir en confianza.",
        name: "Nombre Apellido",
        role: "Tutora de Max",
        rating: 5,
        avatar: avatar3,
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    subtitle: "Resolvemos las dudas más comunes antes de que nos escribas.",
    items: [
      {
        question: "¿Necesito pedir hora para ir a consulta?",
        answer:
          "Te recomendamos agendar para evitar esperas, pero en caso de urgencia puedes llegar directamente y te atendemos de inmediato.",
      },
      {
        question: "¿Atienden urgencias fuera de horario?",
        answer:
          "Sí. Contamos con atención de urgencias; escríbenos por WhatsApp o llámanos y te indicamos cómo proceder.",
      },
      {
        question: "¿Cada cuánto debo vacunar y desparasitar a mi mascota?",
        answer:
          "Depende de la edad, la especie y su estilo de vida. En la consulta armamos un calendario preventivo a la medida de tu mascota.",
      },
      {
        question: "¿Atienden a domicilio?",
        answer:
          "Sí, ofrecemos consultas y vacunación a domicilio en sectores determinados. Consúltanos por disponibilidad.",
      },
      {
        question: "¿Qué medios de pago aceptan?",
        answer:
          "Aceptamos efectivo, tarjetas y transferencia. Te detallamos las opciones al agendar.",
      },
    ],
  },
  contact: {
    title: "Agenda la visita de tu mascota",
    subtitle:
      "Déjanos tus datos y te contactaremos a la brevedad para confirmar tu hora.",
    info: [
      {
        icon: Mail,
        label: "Correo",
        value: "contacto@huellitas.cl",
        href: "mailto:contacto@huellitas.cl",
      },
      {
        icon: Phone,
        label: "Teléfono",
        value: "+569 1234 5678",
        href: `tel:+${phone}`,
      },
      {
        icon: MapPin,
        label: "Ubicación",
        value: address,
      },
    ],
    submitLabel: "Enviar mensaje",
    sendingLabel: "Enviando...",
    successMessage: "¡Gracias! Recibimos tu mensaje y te contactaremos pronto.",
    errorMessage:
      "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
    accessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "",
    sheetUrl: import.meta.env.VITE_GOOGLE_SHEET_URL ?? "",
  },
  whatsapp: {
    phone,
    message: "Hola, me gustaría agendar una hora para mi mascota.",
    label: "Escríbenos por WhatsApp",
  },
  footer: {
    description:
      "Clínica veterinaria cercana y de confianza. Cuidamos a tu mascota como parte de la familia.",
    legal: "Todos los derechos reservados.",
    credit: {
      text: "Diseño y desarrollo por",
      name: "AlconWebSolutions",
      href: "",
    },
    map: {
      title: "Ubicación en Google Maps",
      address,
      embedUrl: "", // Pegar el src del iframe de Google Maps (Compartir > Insertar un mapa)
    },
  },
};
