import generatedTours from './tours.generated.js';

// Mock data for 4 Aventuras International

export const destinations = [
  {
    id: "medellin",
    name: "Medellín",
    country: "Colombia",
    description: "Adrenalina entre montañas, cascadas y cañones off-road en Antioquia.",
    image: "https://images.unsplash.com/photo-1593005510507-1052365c1cdd?auto=format&fit=crop&w=800&q=80",
    featuredActivities: ["cuatrimoto", "parapente", "rafting", "kayak", "city-tour", "torrentismo"]
  },
  {
    id: "cartagena",
    name: "Cartagena",
    country: "Colombia",
    description: "Aventura costera, manglares, islas paradisíacas y dunas frente al mar.",
    image: "https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=800&q=80",
    featuredActivities: ["kayak", "cuatrimoto", "parapente"]
  },
  {
    id: "mexico",
    name: "México",
    country: "México",
    description: "Travesías off-road en valles místicos, cenotes y vuelo libre.",
    image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    featuredActivities: ["cuatrimoto", "kayak", "parapente"]
  },
  {
    id: "espana",
    name: "España",
    country: "España",
    description: "Calas mediterráneas de agua turquesa, acantilados y senderos montañosos.",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80",
    featuredActivities: ["kayak", "cuatrimoto", "parapente"]
  }
];

export const specialServices = [
  {
    id: 2,
    destinationId: "medellin",
    category: "dia-de-sol",
    name: "Plan Dia De sol + Cuatrimotos",
    name2: "Plan Dia De sol",
    shortDescription: "Una piscina natural para relajarse y disfrutar con amigos o familia combinado con una emocionante ruta en cuatrimoto.",
    price: "40.000",
    capacidad: "max 10 personas",
    price2: "CUATRIMOTO BÁSICO",
    individualPrice: "40.000",
    individual: "Dia de sol",
    pareja: "Cuatrimoto Básico",
    duration: "Dia de sol",
    difficulty: "Fácil",
    toursPermitidos: [2],
    servicePermitidos: [],
    image: "../img/dia de sol/6.jpg",
    features: [
      { text: "Almuerzo típico incluido", icon: "Soup" },
      { text: "1 piscina de agua natural", icon: "WavesLadder" },
      { text: "Parqueadero privado", icon: "CircleParking" },
      { text: "Charco de agua cristalina", icon: "Bubbles" },
      { text: "Ruta en Cuatrimoto Básico", icon: "Bike" }
    ],
    fullDescription: "¡Esta es la aventura completa que estabas esperando! ☀️🥳 Una ruta en cuatrimoto por senderos y ríos de Cocorná, combinada con almuerzo campesino, acceso a piscina de agua natural, 🏊🏻 charco cristalino, inducción completa y sesión de fotos 🏞️. El combo perfecto para vivir la máxima emoción y luego relajarte en la hostería campestre.",
    included: [
      { text: "Ruta en Cuatrimoto Básico (2 horas)", icon: "Bike" },
      { text: "Ingreso a charco natural y cascada", icon: "Bubbles" },
      { text: "Piscina de agua natural y zonas verdes", icon: "WavesLadder" },
      { text: "Almuerzo campestre completo", icon: "Soup" },
      { text: "Equipo de protección y póliza de seguro", icon: "ShieldCheck" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y bienvenida", description: "Llegada a la hostería, registro y entrega de brazaletes" },
      { time: "2", activity: "Inducción y técnica de manejo", description: "Práctica de seguridad y asignación de cuatrimotos" },
      { time: "3", activity: "Ruta off-road en cuatrimoto", description: "Recorrido por senderos y baño en río María Parda" },
      { time: "4", activity: "Almuerzo campestre", description: "Delicioso almuerzo tradicional en la hostería" },
      { time: "5", activity: "Tarde de relax", description: "Disfrute libre de piscina natural, charco y bar" },
      { time: "6", activity: "Cierre de jornada", description: "Despedida y retorno" }
    ],
    requirements: [
      { text: "+16 años para conducción", icon: "CreditCard" },
      { text: "Menores con tutores legales como copilotos", icon: "Baby" },
      { text: "Ropa cómoda, traje de baño y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o sustancias", icon: "WineOff" }
    ],
    gallery: [
      "../img/dia de sol/1.jpg",
      "../img/dia de sol/2.mp4",
      "../img/dia de sol/3.jpg",
      "../img/dia de sol/4.jpg",
      "../img/dia de sol/5.jpg",
      "../img/dia de sol/6.jpg"
    ]
  }
];

export const tours = generatedTours;

export const galleryImages = [
  {
    id: 2,
    url: "../img/rutas/mariaParda1.JPG",
    alt: "Ruta Nivel 2 - Maria Parda (Medellín)"
  },
  {
    id: 4,
    url: "../img/rutas/melcocho4.JPG",
    alt: "Ruta Nivel 4 - Melcocho (Medellín)"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    alt: "Kayak en Manglares (Cartagena)"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    alt: "Off-Road en Valle de Bravo (México)"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80",
    alt: "Kayak en Costa Brava (España)"
  },
  {
    id: 8,
    url: "../img/pareja.JPG",
    alt: "Aventuras Internacionales en Pareja"
  }
];

export const whatsappNumber = "+34632393332";

export const businessInfo = {
  logo: "src/img/logo.jpg",
  name: "4 Aventuras International",
  description: "Vive la adrenalina al máximo con experiencias extremas internacionales: cuatrimotos, parapente y kayak en Medellín, Cartagena, México y España.",
  location: "Medellín | Cartagena | México | España",
  phone: "+34 632 39 33 32",
  phoneRaw: "34632393332",
  email: "highperutas@gmail.com"
};
