export type ServiceCategory = "Cortes" | "Barba" | "Combos";

export type Service = {
  name: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
  category: ServiceCategory;
};

export const services: Service[] = [
  {
    name: "Fade moderno",
    description: "Degradado preciso, acabado limpio",
    duration: "30 min",
    price: "$18.000",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=180&q=80",
    imageAlt: "Corte fade moderno",
    category: "Cortes",
  },
  {
    name: "Clásico con tijera",
    description: "Corte tradicional con acabado natural",
    duration: "40 min",
    price: "$22.000",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=180&q=80",
    imageAlt: "Detalle de un corte clásico",
    category: "Cortes",
  },
  {
    name: "Barba perfilada",
    description: "Perfilado y rebaje con toalla caliente",
    duration: "20 min",
    price: "$10.000",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=180&q=80",
    imageAlt: "Barba perfilada en barbería",
    category: "Barba",
  },
  {
    name: "Corte + barba",
    description: "Corte a elección y perfilado de barba",
    duration: "55 min",
    price: "$26.000",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=180&q=80",
    imageAlt: "Corte y barba en barbería",
    category: "Combos",
  },
];

export const calendarDays = [
  { day: 31, outsideMonth: true },
  ...Array.from({ length: 30 }, (_, index) => ({
    day: index + 1,
    outsideMonth: false,
  })),
  ...Array.from({ length: 4 }, (_, index) => ({
    day: index + 1,
    outsideMonth: true,
  })),
];

export const timeSlots = ["10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

export function formatLongDate(date: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function formatCompactDate(date: Date) {
  return new Intl.DateTimeFormat("es-CL", {
    weekday: "short",
    day: "numeric",
    month: "long",
  })
    .format(date)
    .replace(",", "");
}

export function formatMonth(date: Date) {
  const month = new Intl.DateTimeFormat("es-CL", {
    month: "long",
    year: "numeric",
  }).format(date);

  return month.charAt(0).toLocaleUpperCase("es-CL") + month.slice(1);
}
