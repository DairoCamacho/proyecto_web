// Mock data for 4 Aventuras International

export const destinations = [
  {
    id: "medellin",
    name: "Medellín",
    country: "Colombia",
    description: "Adrenalina entre montañas, cascadas y cañones off-road en Antioquia.",
    image: "https://images.unsplash.com/photo-1593005510507-1052365c1cdd?auto=format&fit=crop&w=800&q=80",
    featuredActivities: ["cuatrimoto", "parapente", "rafting", "kayak"]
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
    id: 1,
    destinationId: "medellin",
    category: "paintball",
    name: "Paintball",
    name2: "Paintball",
    capacidad: "max 6 personas",
    shortDescription: "¡Desafía a tus amigos en una batalla épica de Paintball, Escoge tu equipo!",
    price: "82.000",
    price2: "1, 2 o 4",
    individualPrice: "82.000",
    individual: "Paint-Ball",
    pareja: "Ruta a elegir",
    toursPermitidos: [2, 4, 5],
    servicePermitidos: [2, 3, 4, 5],
    duration: "100 bolas de pintura",
    imageExtra: "../img/paintball/portada.jpg",
    difficulty: "Fácil",
    image: "../img/paintball/portada.jpg",
    features: [
      { text: "100 bolas de pintura", icon: "Target" },
      { text: "Careta de protección", icon: "ShieldCheck" },
      { text: "Overol", icon: "Shirt" },
      { text: "Chaleco por equipos", icon: "Users" },
      { text: "Campo al aire libre", icon: "Trees" }
    ],
    fullDescription: "🔥 ¡Vive la Aventura Extrema Definitiva! 🔥Prepárate para liberar tu adrenalina con el combo más salvaje del año: Paintball + Cuatrimotos 🏍️💥. Comienza con una Ruta de Cuatrimoto por terrenos desafiantes, saltos naturales y paisajes llenos de pura acción off-road. 🎯Equípate con tu pistola de PaintBall, máscara de protección y 100 bolas de PaintBall para entrar en el campo de batalla. Estrategia, precisión y reflejos serán tus mejores aliados en esta guerra de colores donde solo los más valientes dominan la arena. Antes de la acción, recibirás una información inicial para conocer las reglas y prepararte para la experiencia más intensa de tu vida. 💪 Paintball + Cuatrimotos: barro, adrenalina y fuego en una sola jornada. ¿Listo para ensuciarte y sentir la potencia del verdadero extremo? 🚀",
    included: [
      { text: "Ruta de cuatrimoto nivel 2 o 4", icon: "Bike" },
      { text: "100 bolas de PaintBall", icon: "Target" },
      { text: "Careta de protección", icon: "ShieldCheck" },
      { text: "Overol", icon: "Shirt" },
      { text: "Chaleco por equipo", icon: "Users" },
      { text: "Campo al aire libre", icon: "Trees" }
    ],
    itinerary: [
      {
        time: "1",
        activity: "Inicio de ruta",
        description: "Dependiendo la ruta que elijas, se te asignara un guia y se te dara un breve instructivo de manejo e inicias la aventura"
      },
      {
        time: "2",
        activity: "Equipo de Paintball",
        description: "Inicio del combate de PaintBall, se te entregara el equipo y las bolas de pintura"
      }
    ],
    requirements: [
      { text: "+16 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/paintball/1.jpg",
      "../img/paintball/2.jpg",
      "../img/paintball/3.jpg",
      "../img/paintball/4.mp4"
    ]
  },
  {
    id: 2,
    destinationId: "medellin",
    category: "dia-de-sol",
    name: "Plan Dia De sol",
    name2: "Plan Dia De sol",
    shortDescription: "Una piscina natural para relajarse y disfrutar con amigos o familia.",
    price: "40.000",
    capacidad: "max 10 personas",
    price2: "Ruta 2 o 4",
    individualPrice: "40.000",
    individual: "Dia de sol",
    pareja: "Ruta a elegir",
    duration: "Dia de sol",
    difficulty: "Fácil",
    toursPermitidos: [2, 4],
    servicePermitidos: [1, 3, 4, 5],
    image: "../img/dia de sol/6.jpg",
    features: [
      { text: "Almuerzo", icon: "Soup" },
      { text: "1 piscina de agua natural", icon: "WavesLadder" },
      { text: "Parqueadero", icon: "CircleParking" },
      { text: "Charco cristalino", icon: "Bubbles" },
      { text: "Ruta en cuatrimoto", icon: "Bike" }
    ],
    fullDescription: "Está es la aventura que estabas esperando ☀️🥳 Una ruta en cuatrimoto, que incluye almuerzo, piscina, 🏊🏻 charco, el manejo de estos vehículos y sección de fotos 🏞️Puedes armar plan con tus amigos, 👥 familia o pareja, ♥️ hay rutas pa que todos la pasen espectacular 😎",
    included: [
      { text: "Ruta en cuatrimoto", icon: "Bike" },
      { text: "Ingreso a charco natural", icon: "Bubbles" },
      { text: "Piscina agua natural", icon: "WavesLadder" },
      { text: "Almuerzo completo", icon: "Soup" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y bienvenida", description: "" },
      { time: "2", activity: "Preparación con la ropa adecuada", description: "" },
      { time: "3", activity: "Inducción y técnica de manejo", description: "" },
      { time: "4", activity: "Salida de la ruta", description: "" },
      { time: "5", activity: "Almuerzo", description: "" },
      { time: "6", activity: "Disfrute de charco, piscina y bar", description: "" },
      { time: "7", activity: "Salida de la hosteria", description: "" }
    ],
    requirements: [
      { text: "+16 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/dia de sol/1.jpg",
      "../img/dia de sol/2.mp4",
      "../img/dia de sol/3.jpg",
      "../img/dia de sol/4.jpg",
      "../img/dia de sol/5.jpg",
      "../img/dia de sol/6.jpg"
    ]
  },
  {
    id: 3,
    destinationId: "medellin",
    category: "rafting",
    name: "Rafting Rio Santo Domingo",
    name2: "Rafting Rio Santo Domingo",
    shortDescription: "Emoción y aventura en el río Santo Domingo. Perfecto para grupos que buscan diversión acuática y trabajo en equipo.",
    price: "138.000",
    individualPrice: "517.000",
    price2: "Ruta 2 o 4",
    individual: "Valor por persona SOLO RAFTING",
    capacidad: "6 personas",
    pareja: "Ruta a elegir",
    duration: "2 Horas",
    difficulty: "Intermedio",
    toursPermitidos: [2, 4],
    servicePermitidos: [1, 2, 4, 5],
    image: "img/rafting/3.jpg",
    features: [
      { text: "Equipo de seguridad incluido", icon: "Shield" },
      { text: "Snack de frutas", icon: "Cherry" },
      { text: "Avistamiento de fauna", icon: "Bird" },
      { text: "Rio cristalino", icon: "Bubbles" },
      { text: "Ruta en cuatrimoto", icon: "Bike" }
    ],
    fullDescription: "¿Listo para una aventura acuática inolvidable? Únete a nuestro tour de Rafting en el río Santo Domingo, donde la emoción y la adrenalina se combinan con la belleza natural de la región. Nuestros guías expertos te llevarán a través de rápidos emocionantes, garantizando tu seguridad mientras disfrutas del paisaje. No se requiere experiencia previa, solo ganas de divertirte y vivir una aventura única en el agua.",
    included: [
      { text: "Cuatrimoto 200cc automática", icon: "Bike" },
      { text: "Casco certificado DOT", icon: "ShieldCheck" },
      { text: "Equipo de protección completo", icon: "Users" },
      { text: "Póliza de seguro básica", icon: "Shield" },
      { text: "Fotos en lugares icónicos del municipio", icon: "Camera" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y bienvenida", description: "Llegada al centro, registro y firma de documentos" },
      { time: "2", activity: "Briefing de seguridad", description: "Instrucciones básicas y técnicas de navegación segura" },
      { time: "3", activity: "Inicio de ruta y descenso", description: "Recorrido guiado por rápidos clase II y III" },
      { time: "4", activity: "Refrescante baño", description: "Hermoso charco lleno de naturaleza y vida" },
      { time: "5", activity: "Snacks", description: "Snacks de frutas de la región" }
    ],
    requirements: [
      { text: "+8 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "img/rafting/1.jpg",
      "img/rafting/2.jpg",
      "img/rafting/4.jpg",
      "img/rafting/5.jpg"
    ]
  },
  {
    id: 4,
    destinationId: "medellin",
    category: "parapente",
    name: "Parapente Cañón de Cocorná",
    name2: "Parapente",
    shortDescription: "Sobrevuela por uno de los paisajes más hermosos del oriente antioqueño a 800m de altura.",
    price: "160.000",
    price2: "198.000",
    individualPrice: "160.000",
    individual: "Vuelo sin fotos",
    capacidad: "max 1 persona",
    pareja: "Vuelo con fotos y videos",
    duration: "15 minutos",
    difficulty: "Avanzado",
    toursPermitidos: [2, 4, 5],
    servicePermitidos: [1, 2, 3, 5],
    image: "../img/parapente/portada.jpg",
    features: [
      { text: "Equipo de seguridad incluido", icon: "Shield" },
      { text: "2 Cascadas", icon: "Droplet" },
      { text: "Contenido GoPro", icon: "Camera" },
      { text: "800m de altura", icon: "Cloudy" }
    ],
    fullDescription: "Experimenta la emoción de volar a más de 800m de altura sobre el impresionante cañón de Cocorná en Antioquia. Disfruta de vistas naturales hermosas y descubre nuestras dos cascadas emblemáticas.",
    included: [
      { text: "Vuelo biplaza con instructor certificado", icon: "UserCheck" },
      { text: "Casco certificado y arnés", icon: "ShieldCheck" },
      { text: "Póliza de seguro básica", icon: "Shield" },
      { text: "Fotos y video GoPro opcional", icon: "Camera" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y bienvenida", description: "Llegada al centro, registro y firma de documentos" },
      { time: "2", activity: "Briefing de seguridad", description: "Instrucciones de despegue y aterrizaje" },
      { time: "3", activity: "Inicio de vuelo", description: "Sobrevuelo sobre el cañón" }
    ],
    requirements: [
      { text: "Edad mínima de vuelo: 8 años", icon: "Shield" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/parapente/1.jpg",
      "../img/parapente/2.jpg",
      "../img/parapente/3.jpg",
      "../img/parapente/4.mp4"
    ]
  },
  {
    id: 5,
    destinationId: "medellin",
    category: "hotel",
    name: "Hotel Campestre",
    name2: "Hotel campestre",
    shortDescription: "Un espacio para relajarse y disfrutar de la naturaleza. Perfecto para desconectar y recargar energías.",
    price: "198.000",
    price2: "Ruta 2 o 4",
    individual: "Precio por persona",
    individualPrice: "198.000",
    pareja: "Ruta a elegir",
    duration: "2 Días y 1 Noche",
    difficulty: "Fácil",
    toursPermitidos: [2, 4, 5],
    servicePermitidos: [1, 2, 3, 4],
    image: "../img/hotel/portada.jpg",
    features: [
      { text: "Cama Queen", icon: "Shield" },
      { text: "8 piscinas de agua natural", icon: "Shield" },
      { text: "Jacuzzi al aire libre", icon: "Shield" },
      { text: "Alimentación completa", icon: "Shield" }
    ],
    fullDescription: "Combina tus rutas off-road con una estancia relajante en un hotel campestre rodeado de naturaleza, piscinas de agua fresca y alta gastronomía local.",
    included: [
      { text: "Alojamiento 1 noche", icon: "Home" },
      { text: "Alimentación completa", icon: "Soup" },
      { text: "Uso de piscinas y zonas húmedas", icon: "WavesLadder" },
      { text: "Póliza de seguro básica", icon: "Shield" }
    ],
    itinerary: [
      { time: "1", activity: "Check-in y bienvenida", description: "Llegada al hotel y entrega de habitación" },
      { time: "2", activity: "Ruta off-road elegida", description: "Salida en cuatrimoto o buggy" },
      { time: "3", activity: "Regreso y descanso", description: "Piscina, cena y jacuzzi" }
    ],
    requirements: [
      { text: "+16 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/hotel/1.jpg",
      "../img/hotel/2.jpg",
      "../img/hotel/3.jpg",
      "../img/hotel/4.mp4"
    ]
  },
  {
    id: 6,
    destinationId: "medellin",
    category: "torrentismo",
    name: "Torrentismo en Cascadas",
    name2: "Torrentismo",
    shortDescription: "Desciende por vertiginosas cascadas en medio de cañones y formaciones rocosas.",
    price: "198.000",
    price2: "Ruta 2 o 4",
    individual: "Precio por persona",
    individualPrice: "198.000",
    pareja: "Ruta a elegir",
    duration: "4 Horas",
    difficulty: "Intermedio",
    toursPermitidos: [2, 4, 5],
    servicePermitidos: [1, 2, 3, 4, 5],
    image: "../img/torrentismo/2.jpg",
    features: [
      { text: "Descenso de 35 metros", icon: "Shield" },
      { text: "Equipo técnico homologado", icon: "ShieldCheck" },
      { text: "Guías certificados", icon: "UserCheck" },
      { text: "Cascada cristalina", icon: "Droplets" }
    ],
    fullDescription: "Siente el agua correr con fuerza mientras desciendes en rapel por impresionantes cascadas naturales. Una experiencia de aventura extrema con los más altos estándares de seguridad.",
    included: [
      { text: "Arnés y casco certificado", icon: "ShieldCheck" },
      { text: "Cuerdas y descensores profesionales", icon: "Shield" },
      { text: "Guía de aventura vertical", icon: "UserCheck" },
      { text: "Póliza de seguro básica", icon: "FileText" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y charla técnica", description: "Ajuste de arnés y práctica previa" },
      { time: "2", activity: "Aproximación a la cascada", description: "Caminata ecológica por sendero" },
      { time: "3", activity: "Descenso por el torrente", description: "Rapel en la cascada" },
      { time: "4", activity: "Baño y retorno", description: "Regreso al campamento base" }
    ],
    requirements: [
      { text: "+14 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa para mojar y calzado con buen agarre", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/torrentismo/1.jpg",
      "../img/torrentismo/2.jpg",
      "../img/torrentismo/3.jpg"
    ]
  }
];

export const tours = [
  {
    id: 2,
    destinationId: "medellin",
    category: "cuatrimoto",
    name: "Nivel 2 - Maria Parda",
    shortDescription: "Para aventureros con experiencia básica. Terrenos variados y emociones más intensas en rutas desafiantes.",
    price: "185.000",
    priceUSD: 46,
    price2: "238.000",
    individual: "individual",
    pareja: "pareja",
    capacidad: "Máx. 12 personas",
    duration: "2 horas",
    difficulty: "Intermedio",
    image: "../img/nivel 2/portada.jpg",
    features: [
      { text: "Terrenos variados", icon: "Mountain" },
      { text: "Más velocidad", icon: "Gauge" },
      { text: "Rutas panorámicas", icon: "Eye" },
      { text: "2 charcos de agua cristalina", icon: "Droplets" }
    ],
    fullDescription: "¿Ya tienes experiencia básica? Es hora de subir el nivel. Este tour intermedio te llevará por terrenos más desafiantes, incluyendo colinas, ríos poco profundos y senderos rocosos. Prepárate para sentir la verdadera emoción del off-road.",
    included: [
      { text: "Cuatrimoto 200cc automática", icon: "Bike" },
      { text: "Casco certificado DOT", icon: "HardHat" },
      { text: "Equipo de protección completo", icon: "ShieldCheck" },
      { text: "Póliza de seguro básica", icon: "FileText" },
      { text: "Fotos en lugares icónicos del municipio", icon: "Camera" }
    ],
    itinerary: [
      { time: "1", activity: "Bienvenida y preparación", description: "Registro y firma de documentos, inducción de seguridad" },
      { time: "2", activity: "Off-road", description: "Al primer Charco Las Arenosas" },
      { time: "3", activity: "Primer Chapuzón", description: "Descripción del lugar, fotos, y baño en el charco Las Arenosas" },
      { time: "4", activity: "Off road a María Parda", description: "Continuamos nuestra aventura hacia el icónico Charco María Parda" },
      { time: "5", activity: "Leyenda María Parda", description: "Breve historia y baño en el río María Parda" },
      { time: "6", activity: "Retorno", description: "Regreso al punto de inicio" }
    ],
    requirements: [
      { text: "+8 años", icon: "CreditCard" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/nivel 2/1.webp",
      "../img/nivel 2/2.webp",
      "../img/nivel 2/3.webp",
      "../img/nivel 2/4.webp",
      "../img/nivel 2/mariaParda.jpg"
    ]
  },
  {
    id: 4,
    destinationId: "medellin",
    category: "cuatrimoto",
    name: "Nivel 4 - Rio Melcocho",
    shortDescription: "Alta adrenalina en terrenos extremos. Senderos increíbles, pantano y vistas espectaculares.",
    price: "680.000",
    priceUSD: 170,
    price2: "750.000",
    individual: "individual",
    pareja: "pareja",
    capacidad: "Máx. 12 personas",
    duration: "6 a 8 horas",
    difficulty: "Extremo",
    image: "../img/nivel 4/portada.jpg",
    features: [
      { text: "Terrenos extremos", icon: "Mountain" },
      { text: "Máxima adrenalina", icon: "Zap" },
      { text: "3 Ríos", icon: "Flame" },
      { text: "3 Cascadas", icon: "Mountain" },
      { text: "Fiambre montañero", icon: "Sandwich" }
    ],
    fullDescription: "Para los aventureros experimentados. Este tour avanzado te reta con terrenos técnicos, pendientes desafiantes, obstáculos naturales y la velocidad justa para elevar tu adrenalina hacia el río de aguas más cristalinas de Colombia.",
    included: [
      { text: "Fiambre tradicional", icon: "Sandwich" },
      { text: "Cuatrimoto 200cc", icon: "Bike" },
      { text: "Equipo de protección", icon: "ShieldCheck" },
      { text: "Guía especialista en terrenos técnicos", icon: "UserCheck" },
      { text: "Briefing inicial", icon: "ClipboardList" },
      { text: "Paradas escénicas y fotos", icon: "Camera" }
    ],
    itinerary: [
      { time: "1", activity: "Bienvenida y preparación", description: "Registro y firma de documentos, inducción de seguridad" },
      { time: "2", activity: "Off Road a María Parda", description: "Continuamos nuestra aventura hacia el icónico Río Cocorná" },
      { time: "3", activity: "Leyenda María Parda", description: "Breve historia y baño en el río María Parda" },
      { time: "4", activity: "Off Road a El Siete", description: "Avanzamos al siguiente punto lleno de historia y naturaleza" },
      { time: "5", activity: "Viaje al centro de la montaña", description: "Hermosos paisajes y río Santo Domingo" },
      { time: "6", activity: "Cascadas Las Brujas", description: "Baño en aguas cristalinas" },
      { time: "7", activity: "Viaje al Río Melcocho", description: "Off-road extremo hasta el paraíso natural del Melcocho" }
    ],
    requirements: [
      { text: "+8 años", icon: "CreditCard" },
      { text: "Experiencia previa en conducción de cuatrimoto", icon: "Bike" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/nivel 4/1.webp",
      "../img/nivel 4/elSiete.JPG",
      "../img/nivel 4/3.mp4",
      "../img/nivel 4/2.mp4",
      "../img/nivel 4/melcocho.JPG"
    ]
  },
  {
    id: 5,
    destinationId: "medellin",
    category: "cuatrimoto",
    name: "Nivel 4 - Rio Melcocho En Buggy",
    shortDescription: "Siente la potencia bajo tus manos mientras conquistas el camino con velocidad, lodo y emoción.",
    price: "1'190.000",
    priceUSD: 298,
    price2: "4 Puestos",
    individual: "Buggy",
    pareja: "Capacidad",
    capacidad: "Máx. 4 personas",
    duration: "6 a 8 horas",
    difficulty: "Extremo",
    image: "../img/nivel 4 buggy/portada.jpg",
    features: [
      { text: "Terrenos extremos en Buggy 4x4", icon: "Mountain" },
      { text: "Máxima adrenalina para 4 personas", icon: "Zap" },
      { text: "3 Ríos", icon: "Flame" },
      { text: "3 Cascadas", icon: "Mountain" },
      { text: "Fiambre", icon: "Sandwich" }
    ],
    fullDescription: "Para los verdaderos aventureros. Este tour avanzado te desafía con terrenos extremos, pendientes pronunciadas, obstáculos naturales y velocidades que harán que tu corazón se acelere a bordo de un Buggy 4x4.",
    included: [
      { text: "Buggy 4x4 de alta potencia", icon: "Car" },
      { text: "Fiambre tradicional", icon: "Sandwich" },
      { text: "Equipo de protección", icon: "ShieldCheck" },
      { text: "Guía especialista en terrenos técnicos", icon: "UserCheck" },
      { text: "Briefing inicial", icon: "ClipboardList" },
      { text: "Paradas escénicas", icon: "Camera" }
    ],
    itinerary: [
      { time: "1", activity: "Bienvenida y preparación", description: "Registro y firma de documentos, inducción de manejo Buggy" },
      { time: "2", activity: "Off Road a María Parda", description: "Continuamos hacia el icónico Río Cocorná" },
      { time: "3", activity: "Leyenda María Parda", description: "Breve historia y baño refrescante" },
      { time: "4", activity: "Off Road a El Siete", description: "Avanzamos por caminos de montaña" },
      { time: "5", activity: "Viaje al centro de la montaña", description: "Conocemos el majestuoso río Santo Domingo" },
      { time: "6", activity: "Cascadas Las Brujas", description: "Relato histórico y baño" },
      { time: "7", activity: "Llegada al Río Melcocho", description: "Travesía extrema off-road" }
    ],
    requirements: [
      { text: "+8 años", icon: "Baby" },
      { text: "Experiencia previa en conducción de automóvil", icon: "Car" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" }
    ],
    gallery: [
      "../img/nivel 4 buggy/1.webp",
      "../img/nivel 4 buggy/2.webp",
      "../img/nivel 4 buggy/3.mp4"
    ]
  },
  // Cartagena
  {
    id: 6,
    destinationId: "cartagena",
    category: "kayak",
    name: "Kayak en Manglares de La Boquilla",
    shortDescription: "Navega en kayak por túneles naturales de manglares y ciénagas en la costa de Cartagena.",
    price: "95.000",
    priceUSD: 24,
    price2: "160.000",
    individual: "individual",
    pareja: "doble",
    capacidad: "Máx. 10 personas",
    duration: "2 horas",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Túneles de manglar naturales", icon: "Trees" },
      { text: "Kayak y remos ergonómicos", icon: "Waves" },
      { text: "Avistamiento de aves tropicales", icon: "Bird" },
      { text: "Guía nativo de La Boquilla", icon: "UserCheck" }
    ],
    fullDescription: "Explora los impresionantes túneles de manglar de La Boquilla en Cartagena a bordo de un kayak. Una experiencia ecológica y refrescante para conectar con la naturaleza marina y descubrir la rica biodiversidad del Caribe colombiano.",
    included: [
      { text: "Kayak individual o doble", icon: "Waves" },
      { text: "Chaleco salvavidas certificado", icon: "ShieldCheck" },
      { text: "Guía bilingüe de la comunidad", icon: "Users" },
      { text: "Hidratación y snack de frutas", icon: "Cherry" }
    ],
    itinerary: [
      { time: "1", activity: "Punto de encuentro y bienvenida", description: "Recepción en La Boquilla y entrega de chalecos y remos" },
      { time: "2", activity: "Ingreso a los túneles de manglar", description: "Recorrido guiado en kayak con avistamiento de aves" },
      { time: "3", activity: "Parada ecológica y refrigerio", description: "Descanso en laguna abierta con snack tropical" },
      { time: "4", activity: "Retorno a la orilla", description: "Regreso tranquilo a la playa" }
    ],
    requirements: [
      { text: "+6 años", icon: "Baby" },
      { text: "Ropa de secado rápido o traje de baño", icon: "Shirt" },
      { text: "Protector solar biodegradable", icon: "Sun" },
      { text: "No requiere experiencia previa", icon: "Shield" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 7,
    destinationId: "cartagena",
    category: "cuatrimoto",
    name: "Cuatrimotos Dunas y Playas Galerazamba",
    shortDescription: "Acelera a toda velocidad por dunas de arena blanca, senderos costeros y playas del Caribe.",
    price: "190.000",
    priceUSD: 48,
    price2: "245.000",
    individual: "individual",
    pareja: "pareja",
    capacidad: "Máx. 10 personas",
    duration: "2.5 horas",
    difficulty: "Intermedio",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Travesía por dunas y costa", icon: "Mountain" },
      { text: "Cuatrimotos 4x4 automáticas", icon: "Bike" },
      { text: "Sesión de fotos frente al mar", icon: "Camera" },
      { text: "Briefing y equipo de seguridad", icon: "Shield" }
    ],
    fullDescription: "Siente la potencia de una cuatrimoto 4x4 recorriendo los senderos costeros y las dunas de Galerazamba cerca de Cartagena. Combina velocidad, brisa marina y paisajes inolvidables frente al mar Caribe.",
    included: [
      { text: "Cuatrimoto automática 4x4", icon: "Bike" },
      { text: "Casco y gafas antipolvo", icon: "HardHat" },
      { text: "Guía instructor especializado", icon: "UserCheck" },
      { text: "Póliza de seguro", icon: "FileText" }
    ],
    itinerary: [
      { time: "1", activity: "Registro y prueba de manejo", description: "Instrucciones de conducción off-road en arena" },
      { time: "2", activity: "Recorrido por dunas", description: "Conducción emocionante en terreno arenoso" },
      { time: "3", activity: "Tramo costero y fotos", description: "Aceleración frente al mar y descanso" },
      { time: "4", activity: "Retorno a base", description: "Regreso seguro al campamento" }
    ],
    requirements: [
      { text: "+16 años piloto", icon: "CreditCard" },
      { text: "Zapatos cerrados", icon: "Shirt" },
      { text: "Menores con tutores como copiloto", icon: "Baby" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 8,
    destinationId: "cartagena",
    category: "parapente",
    name: "Parasailing y Vuelo sobre el Caribe",
    shortDescription: "Vuela a más de 150 metros sobre la bahía y contempla la ciudad amurallada desde las alturas.",
    price: "180.000",
    priceUSD: 45,
    price2: "220.000",
    individual: "individual",
    pareja: "doble",
    capacidad: "Máx. 2 personas por vuelo",
    duration: "20 minutos",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Vuelo panorámico sobre el mar", icon: "Cloudy" },
      { text: "Vistas 360° al skyline", icon: "Eye" },
      { text: "Lancha rápida con plataforma", icon: "Waves" },
      { text: "Fotos GoPro opcionales", icon: "Camera" }
    ],
    fullDescription: "Elévate sobre el mar Caribe impulsado por una lancha rápida con plataforma de despegue. Una perspectiva impresionante del skyline de Cartagena, sus murallas históricas y sus arrecifes coralinos.",
    included: [
      { text: "Vuelo con arnés de seguridad homologado", icon: "ShieldCheck" },
      { text: "Chaleco salvavidas", icon: "Shield" },
      { text: "Capitán e instructor certificado", icon: "UserCheck" }
    ],
    itinerary: [
      { time: "1", activity: "Zarpe en lancha", description: "Salida desde el muelle hacia la bahía abierta" },
      { time: "2", activity: "Despegue suave", description: "Elevación progresiva desde la plataforma de popa" },
      { time: "3", activity: "Vuelo panorámico", description: "Disfrute de la brisa y vistas de Cartagena" },
      { time: "4", activity: "Aterrizaje suave", description: "Descenso controlado en la plataforma" }
    ],
    requirements: [
      { text: "+8 años", icon: "Baby" },
      { text: "Traje de baño o ropa ligera", icon: "Shirt" },
      { text: "No requiere experiencia previa", icon: "Shield" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  // México
  {
    id: 9,
    destinationId: "mexico",
    category: "cuatrimoto",
    name: "Cuatrimotos Valle de Bravo Off-Road",
    shortDescription: "Travesía por bosques de pino, cascadas escondidas y caminos rocosos en las montañas mexicanas.",
    price: "220.000",
    priceUSD: 55,
    price2: "280.000",
    individual: "individual",
    pareja: "pareja",
    capacidad: "Máx. 12 personas",
    duration: "3 horas",
    difficulty: "Intermedio",
    image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Bosques de pino y senderos técnicos", icon: "Trees" },
      { text: "Cascada Velo de Novia", icon: "Droplets" },
      { text: "Cuatrimotos alta potencia 4x4", icon: "Bike" },
      { text: "Vistas panorámicas al lago", icon: "Eye" }
    ],
    fullDescription: "Vive la magia de Valle de Bravo con un recorrido extremo en cuatrimoto por senderos boscosos, cruce de arroyos y miradores de postal hacia el lago. Una inyección de adrenalina pura en México.",
    included: [
      { text: "Cuatrimoto deportiva 4x4", icon: "Bike" },
      { text: "Casco y equipo de protección integral", icon: "HardHat" },
      { text: "Guía de montaña experimentado", icon: "UserCheck" },
      { text: "Seguro de aventura", icon: "FileText" }
    ],
    itinerary: [
      { time: "1", activity: "Recepción y prueba de pista", description: "Ajuste de equipo e inducción" },
      { time: "2", activity: "Ascenso por el bosque", description: "Senderos técnicos entre pinos y lodo" },
      { time: "3", activity: "Mirador panorámico", description: "Fotos en la cima con vista al lago" },
      { time: "4", activity: "Descenso y llegada", description: "Regreso a punto base" }
    ],
    requirements: [
      { text: "+16 años piloto", icon: "CreditCard" },
      { text: "Ropa resistente y botas cerradas", icon: "Shirt" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 10,
    destinationId: "mexico",
    category: "parapente",
    name: "Vuelo en Parapente Valle de Bravo",
    shortDescription: "Despega desde la Peña y planea sobre el majestuoso lago con pilotos certificados internacionales.",
    price: "250.000",
    priceUSD: 62,
    price2: "295.000",
    individual: "individual",
    pareja: "vuelo con fotos HD",
    capacidad: "Máx. 1 persona por ala",
    duration: "25-30 minutos",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Tándem con piloto experto", icon: "Users" },
      { text: "Vuelo térmico sobre lago", icon: "Cloudy" },
      { text: "Fotos y video en 4K", icon: "Camera" },
      { text: "Equipo certificado FAI", icon: "ShieldCheck" }
    ],
    fullDescription: "Valle de Bravo es la meca del vuelo libre en México. Experimenta la serenidad y la adrenalina de flotar entre las nubes con vistas de 360 grados al lago y las montañas.",
    included: [
      { text: "Piloto tándem certificado", icon: "UserCheck" },
      { text: "Equipo completo de vuelo", icon: "Shield" },
      { text: "Transporte al punto de despegue", icon: "Car" }
    ],
    itinerary: [
      { time: "1", activity: "Subida al despegue", description: "Traslado en vehículo 4x4 a la Peña" },
      { time: "2", activity: "Charla previa", description: "Instrucciones de despegue y aterrizaje" },
      { time: "3", activity: "Vuelo libre", description: "Planear sobre el lago con acrobacias opcionales" },
      { time: "4", activity: "Aterrizaje suave", description: "Llegada al club de vela" }
    ],
    requirements: [
      { text: "+6 años", icon: "Baby" },
      { text: "Calzado deportivo", icon: "Shirt" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 11,
    destinationId: "mexico",
    category: "kayak",
    name: "Kayak en Cenotes Sagrados de Tulum",
    shortDescription: "Rema en aguas esmeraldas de cenotes abiertos rodeados de selva maya virgen y formaciones milenarias.",
    price: "165.000",
    priceUSD: 42,
    price2: "220.000",
    individual: "individual",
    pareja: "doble",
    capacidad: "Máx. 8 personas",
    duration: "2.5 horas",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Aguas cristalinas sagradas", icon: "Droplets" },
      { text: "Snorkel en cuevas incluido", icon: "Eye" },
      { text: "Selva maya exuberante", icon: "Trees" },
      { text: "Chaleco y remos ligeros", icon: "ShieldCheck" }
    ],
    fullDescription: "Deslízate en kayak por las místicas aguas de los cenotes sagrados en la Riviera Maya. Una aventura tranquila y sobrecogedora rodeada de naturaleza virgen y fauna tropical.",
    included: [
      { text: "Kayak y remos ergonómicos", icon: "Waves" },
      { text: "Equipo de snorkel y chaleco", icon: "ShieldCheck" },
      { text: "Guía arqueológico y naturalista", icon: "UserCheck" },
      { text: "Entradas a la reserva maya", icon: "Ticket" }
    ],
    itinerary: [
      { time: "1", activity: "Ingreso a la reserva maya", description: "Caminata corta hasta el cenote" },
      { time: "2", activity: "Travesía en kayak", description: "Remo a través de canales selváticos" },
      { time: "3", activity: "Snorkel y nado libre", description: "Exploración subacuática con peces nativos" },
      { time: "4", activity: "Degustación local", description: "Snack tradicional maya" }
    ],
    requirements: [
      { text: "+5 años", icon: "Baby" },
      { text: "Traje de baño y toalla", icon: "Shirt" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=800&q=80"
    ]
  },
  // España
  {
    id: 12,
    destinationId: "espana",
    category: "kayak",
    name: "Kayak en Calas y Cuevas Marinas Costa Brava",
    shortDescription: "Explora calas de agua turquesa, acantilados escarpados y cuevas marinas secretas en el Mediterráneo.",
    price: "210.000",
    priceUSD: 52,
    price2: "260.000",
    individual: "individual",
    pareja: "doble",
    capacidad: "Máx. 12 personas",
    duration: "2.5 horas",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Calas vírgenes de aguas turquesas", icon: "Waves" },
      { text: "Paso por cuevas marinas", icon: "Compass" },
      { text: "Snorkel en reservas marinas", icon: "Eye" },
      { text: "Kayak de travesía autovaciable", icon: "ShieldCheck" }
    ],
    fullDescription: "Recorre una de las costas más espectaculares de Europa. Entraremos con los kayaks dentro de cuevas marinas naturales y pararemos a bucear en calas vírgenes inaccesibles por tierra.",
    included: [
      { text: "Kayak de mar y remo", icon: "Waves" },
      { text: "Chaleco y bolsa estanca", icon: "Shield" },
      { text: "Máscara de snorkel", icon: "Eye" },
      { text: "Guía titulado en kayak de mar", icon: "UserCheck" }
    ],
    itinerary: [
      { time: "1", activity: "Briefing en la playa", description: "Técnica de paleo y seguridad marina" },
      { time: "2", activity: "Ruta costera", description: "Navegación bajo los imponentes acantilados" },
      { time: "3", activity: "Exploración de cueva", description: "Entrada en cueva marina con aguas transparentes" },
      { time: "4", activity: "Regreso a puerto", description: "Desembarque y descanso" }
    ],
    requirements: [
      { text: "Saber nadar", icon: "Waves" },
      { text: "Protección solar y calzado acuático", icon: "Shirt" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 13,
    destinationId: "espana",
    category: "cuatrimoto",
    name: "Cuatrimotos Picos de Europa Off-Road",
    shortDescription: "Rutas de alta montaña cruzando valles alpinos, bosques de hayas y desfiladeros rocosos.",
    price: "260.000",
    priceUSD: 65,
    price2: "320.000",
    individual: "individual",
    pareja: "pareja",
    capacidad: "Máx. 8 personas",
    duration: "2.5 horas",
    difficulty: "Intermedio",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Senderos alpinos y barro", icon: "Mountain" },
      { text: "Vistas panorámicas a los macizos", icon: "Eye" },
      { text: "Quads Yamaha 450cc 4x4", icon: "Bike" },
      { text: "Guía de montaña titulado", icon: "UserCheck" }
    ],
    fullDescription: "Asciende por las pistas forestales más imponentes de la cordillera ibérica. Cruza arroyos, sortea rocas y alcanza miradores donde solo los quads de montaña pueden llegar.",
    included: [
      { text: "Quad automático 4x4", icon: "Bike" },
      { text: "Casco homologado e impermeable", icon: "ShieldCheck" },
      { text: "Combustible y seguro RC", icon: "FileText" }
    ],
    itinerary: [
      { time: "1", activity: "Test de conducción", description: "Manejo del quad y medidas ambientales" },
      { time: "2", activity: "Travesía por el valle", description: "Cruce de vados y curvas cerradas" },
      { time: "3", activity: "Pausa en el refugio", description: "Panorámica de los picos rocosos" },
      { time: "4", activity: "Descenso técnico", description: "Llegada al punto de partida" }
    ],
    requirements: [
      { text: "Carnet de conducir B vigente para piloto", icon: "CreditCard" },
      { text: "+8 años copiloto", icon: "Baby" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 14,
    destinationId: "espana",
    category: "parapente",
    name: "Parapente Pirineos y Valles del Norte",
    shortDescription: "Vuelo biplaza de altura sobre imponentes cumbres y valles verdes de ensueño.",
    price: "280.000",
    priceUSD: 70,
    price2: "330.000",
    individual: "individual",
    pareja: "vuelo con video 360°",
    capacidad: "Máx. 1 persona por vuelo",
    duration: "30 minutos de vuelo",
    difficulty: "Fácil",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    features: [
      { text: "Desnivel de más de 1.000m", icon: "Cloudy" },
      { text: "Vistas a picos pirenaicos", icon: "Mountain" },
      { text: "Instructores federados", icon: "ShieldCheck" },
      { text: "Grabación en vídeo HD", icon: "Camera" }
    ],
    fullDescription: "Siente la libertad absoluta del vuelo de montaña. Despegaremos desde laderas de altura para aprovechar las corrientes térmicas y volar en un entorno natural único.",
    included: [
      { text: "Vuelo biplaza con instructor titulado", icon: "UserCheck" },
      { text: "Casco y arnés ergonómico", icon: "Shield" },
      { text: "Seguro de accidentes aéreos", icon: "FileText" }
    ],
    itinerary: [
      { time: "1", activity: "Subida al despegue", description: "Acceso en 4x4 o teleférico de montaña" },
      { time: "2", activity: "Preparación del parapente", description: "Chequeo de viento e inflado de la vela" },
      { time: "3", activity: "Vuelo térmico", description: "Planeo majestuoso sobre el valle" },
      { time: "4", activity: "Aterrizaje en pradera", description: "Contacto suave con el suelo" }
    ],
    requirements: [
      { text: "+10 años", icon: "Baby" },
      { text: "Calzado de montaña y cortavientos", icon: "Shirt" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
    ]
  }
];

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
