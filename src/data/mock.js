import generatedTours from './tours.generated.js';
import generatedCombos from './combos.generated.js';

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

export const specialServices = generatedCombos;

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
