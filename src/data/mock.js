// Mock data for ATV rental website

import { text } from "body-parser";

export const specialServices = [
  {
    id: 1,
    name: "Paintball",
    name2: "Paintball",
    capacidad: "max 6 personas",
    shortDescription: "¡Desafía a tus amigos en una batalla épica de Paintball, Escoge tu equipo!",
    price: "82.000 ",
    price2: "1,2 o 3",
    individualPrice: "82.000",
    individual:"Paint-Ball",
    pareja:"Ruta a elegir",
    toursPermitidos: [1,2,3],
    servicePermitidos: [2,3,4,5],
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
    // Detailed information
    fullDescription: "🔥 ¡Vive la Aventura Extrema Definitiva! 🔥Prepárate para liberar tu adrenalina con el combo más salvaje del año: Paintball + Cuatrimotos 🏍️💥. Comienza con una Ruta de Cuatrimoto por terrenos desafiantes, saltos naturales y paisajes llenos de pura acción off-road. 🎯Equípate con tu pistola de PaintBall, máscara de protección y 100 bolas de PaintBall para entrar en el campo de batalla. Estrategia, precisión y reflejos serán tus mejores aliados en esta guerra de colores donde solo los más valientes dominan la arena. Antes de la acción, recibirás una información inicial para conocer las reglas y prepararte para la experiencia más intensa de tu vida. 💪 Paintball + Cuatrimotos: barro, adrenalina y fuego en una sola jornada. ¿Listo para ensuciarte y sentir la potencia del verdadero extremo? 🚀",
    included: [
      {text:"Ruta de cuatrimoto nivel 1, 2 o 3", icon:"Bike"},
      {text:"100 bolas de PaintBall", icon:"Target"},
      {text:"Careta de protección", icon:"ShieldCheck"},
      {text:"Overol", icon:"Shirt"},
      {text:"Chaleco por equipo", icon:"Users"},
      {text:"Campo al aire libre", icon:"Trees"},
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
      },
    ],
    requirements: [
      { text: "+16 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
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
    name: "Plan Dia De sol",
    name2: "Plan Dia De sol",
    shortDescription: "Una piscina natural para relajarse y disfrutar con amigos o familia.",
    price: "40.000",
    capacidad: "max 10 personas",
    price2: "1 o 2",
    individualPrice: "40.000",
    individual:"Dia de sol",
    pareja:"Ruta a elegir",
    duration: "Dia de sol",
    difficulty: "Fácil",
    toursPermitidos: [1,2],
    servicePermitidos: [1,3,4,5],
    image: "../img/dia de sol/6.jpg",
    features: [
      { text: "Almuerzo ", icon: "Soup" },
      { text: "1 piscina de agua natural ", icon: "WavesLadder" },
      { text: "Parqueadero", icon: "CircleParking" },
      { text: "Charco cristalino", icon: "Bubbles" },
      { text: "Ruta en cuatrimoto", icon: "Bike" }
    ],

    fullDescription: 'Está es la aventura que estabas esperando ☀️🥳 Una ruta en cuatrimoto, que incluye almuerzo, piscina, 🏊🏻 charco, el manejo de estos vehículos y sección de fotos 🏞️Puedes armar plan con tus amigos, 👥 familia o pareja, ♥️ hay rutas pa que todos la pasen espectacular 😎',
    included: [
      {text:"ruta en cuatrimoto", icon:"Bike"},
      {text:"Ingreso a charco natural", icon:"Bubbles"},
      {text:"Piscina agua natural", icon:"WavesLadder"},
      {text:"Almuerzo completo", icon:"Soup"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: ""
      },
      {
        time: "2",
        activity: "Preparaión con la ropa adecuada",
        description: ""
      },
      {
        time: "3",
        activity: "Inducción y técnica de manejo",
        description: ""
      },
      {
        time: "4",
        activity: "Salida de la ruta",
        description: ""
      },
      {
        time: "5",
        activity: "Almuerzo",
        description: ""
      },
      {
        time: "6",
        activity: "Disfrute de charco, piscina y bar",
        description: ""
      },
      {
        time: "7",
        activity: "Salida de la hosteria",
        description: ""
      },
    ],
    requirements: [
      { text: "+16 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/dia de sol/1.jpg",
      "../img/dia de sol/2.mp4",
      "../img/dia de sol/3.jpg",
      "../img/dia de sol/4.jpg",
      "../img/dia de sol/5.jpg",
      "../img/dia de sol/6.jpg",

    ]
  },
  {
    id: 3,
    name: "Rafting Rio Santo Domingo",
    name2: "Rafting Rio Santo Domingo",
    shortDescription: "Emoción y aventura en el río Santo Domingo. Perfecto para grupos que buscan diversión acuática y trabajo en equipo.",
    price: "138.000",
    individualPrice: "517.000",
    price2: "1 o 2",
    individual:"Valor por persona SOLO RAFTING",
    capacidad: "6 personas",
    pareja:"Ruta a elegir",
    duration: "2 Horas",
    difficulty: "Intermedio",
    toursPermitidos: [1,2],
    servicePermitidos: [1,2,4,5],
    image: "img/rafting/3.jpg",
    features: [
      { text: "Equipo de seguridad incluido ", icon: "Shield" },
      { text: "Snack de frutas", icon: "Cherry" },
      { text: "Avistamiento de fauna", icon: "Bird" },
      { text: "Rio cristalino", icon: "Bubbles" },
      { text: "Ruta en cuatrimoto", icon: "Bike" }
    ],
    // Detailed information
    fullDescription: "¿Listo para una aventura acuática inolvidable? Únete a nuestro tour de Rafting en el río Santo Domingo, donde la emoción y la adrenalina se combinan con la belleza natural de la región. Nuestros guías expertos te llevarán a través de rápidos emocionantes, garantizando tu seguridad mientras disfrutas del paisaje. No se requiere experiencia previa, solo ganas de divertirte y vivir una aventura única en el agua.",
    included: [
      {text:"Cuatrimoto 200cc automática", icon:"Bike"},
      {text:"Casco certificado DOT", icon:"ShieldCheck"},
      {text:"Equipo de protección completo", icon:"Users"},
      {text:"Poliza de seguro básica", icon:"Shield"},
      {text:"Fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: "Llegada al centro, registro y firma de documentos"
      },
      {
        time: "2", 
        activity: "Briefing de seguridad",
        description: "Instrucciones básicas y técnicas de manejo seguro"
      },
      {
        time: "3",
        activity: "Inicio de ruta ", 
        description: "Recorrido guiado"
      },
      {
        time: "4",
        activity: "Refrescante baño",
        description: "Hermoso charco lleno de naturaleza y vida"
      },
      {
        time: "5",
        activity: "Snacks",
        description: "Snacks de frutas de la región"
      },
    ],
    requirements: [
      { text: "+8 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "img/rafting/1.jpg",
      "img/rafting/2.jpg",
      "img/rafting/4.jpg",
      "img/rafting/5.jpg",


    ]
  },
  {
    id: 4,
    name: "Parapente",
    name2: "Parapente",
    shortDescription: "Sobrevuela por uno de los paisajes mas hermosos del oriente antioqueño",
    price: "160.000 ",
    price2: "198.000 ",
    individualPrice: "160.000 ",
    individual:"Vuelo sin fotos",
    capacidad: "max 1 persona",
    pareja:"Vuelo con fotos y videos",
    duration: "15 minutos",
    difficulty: "Avanzado",
    toursPermitidos: [1,2,3],
    servicePermitidos: [1,2,3,5],
    image: "../img/parapente/portada.jpg",
    features: [
      { text: "Equipo de seguridad incluido ", icon: "Shield" },
      { text: "2 Cascadas", icon: "Droplet" },
      { text: "Contenido GoPro", icon: "Camera" },
      { text: "800m de altura", icon: "Cloudy" },
      
    ],
    // Detailed information
    fullDescription: "Experimenta la emoción de volar a mas de 800m de altura sobre el impresionante cañon de Cocorná, disfruta de vistas naturales hermosas y descubre nuestras 2 cascadas emblematicas",
    included: [
      {text:"cuatrimoto 200cc automática", icon:"Bike"},
      {text:"Casco certificado DOT", icon:"ShieldCheck"},
      {text:"Equipo de protección completo", icon:"Users"},
      {text:"Poliza de seguro básica", icon:"Shield"},
      {text:"Fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: "Llegada al centro, registro y firma de documentos"
      },
      {
        time: "2", 
        activity: "Briefing de seguridad",
        description: "Instrucciones básicas y técnicas de manejo seguro"
      },
      {
        time: "3",
        activity: "Inicio de vuelo", 
        description: "Sobrevuelo"
      },
      
    ],
    requirements: [
      { text: "Edad minima de vuelo: 8 años ", icon: "Shield" },
      { text: "Menores con tutores legales", icon: "Baby" },
      { text: "Ropa comoda y zapatos cerrados", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas", icon: "WineOff" },
      
    ],
    gallery: [
      "../img/parapente/1.jpg",
      "../img/parapente/2.jpg",
      "../img/parapente/3.jpg",
      "../img/parapente/4.mp4",

    ]
  },
  {
    id: 5,
    name: "Hotel campestre",
    name2: "Hotel campestre",
    shortDescription: "Un espacio para relajarse y disfrutar de la naturaleza. Perfecto para desconectar y recargar energías.",
    price: "198.000 ",
    price2: "1,2,3 o 4",
    individual:"Precio por persona",
    individualPrice: "198.000",
    pareja:"Ruta a elegir",
    duration: "2 Dias y 1 Noche",
    difficulty: "Fácil",
    toursPermitidos: [1,2,3,4],
    servicePermitidos: [1,2,3,4],
    image: "../img/hotel/portada.jpg",
    features: [
      { text: "Cama Queen", icon: "Shield" },
      { text: "8 piscinas de agua natural", icon: "Shield" },
      { text:  "Jacuzzi al aire libre", icon: "Shield" },
      { text: "Alimentación completa", icon: "Shield" },
       
    ],
       // Detailed information
    fullDescription: "¿Primera vez en una cuatrimoto? ¡No hay problema! Este tour está diseñado especialmente para principiantes que buscan vivir su primera aventura sobre ruedas. Nuestros guías certificados te llevarán a través de senderos seguros mientras aprendes las técnicas básicas de manejo.",
    included: [
      {text:"Cuatrimoto 200cc automática", icon:"Bike"},
      {text:"Casco certificado DOT", icon:"ShieldCheck"},
      {text:"Equipo de protección completo", icon:"Users"},
      {text:"Poliza de seguro básica", icon:"Shield"},
      {text:"Fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: "Llegada al centro, registro y firma de documentos"
      },
      {
        time: "2", 
        activity: "Briefing de seguridad",
        description: "Instrucciones básicas y técnicas de manejo seguro"
      },
      {
        time: "3",
        activity: "Inicio de ruta ", 
        description: "recorrido guiado"
      },
      {
        time: "4",
        activity: "Refrescante baño",
        description: "Hermoso charco lleno de naturaleza y vida"
      },
    ],
    requirements: [
      { text: "+16 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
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
    name: "Torrentismo",
    name2: "Torrentismo",
    shortDescription: "Explora las maravillosas formaciones rocosas y cascadas de la región.",
    price: "198.000 ",
    price2: "1,2,3 o 4",
    individual:"Precio por persona",
    individualPrice: "198.000",
    pareja:"Ruta a elegir",
    duration: "2 Dias y 1 Noche",
    difficulty: "Fácil",
    toursPermitidos: [1,2,3,4],
    servicePermitidos: [1,2,3,4,5],
    image: "../img/torrentismo/2.jpg",
    features: [
      { text: "Cama Queen", icon: "Shield" },
      { text: "8 piscinas de agua natural", icon: "Shield" },
      { text:  "Jacuzzi al aire libre", icon: "Shield" },
      { text: "Alimentación completa", icon: "Shield" },
       
    ],
       // Detailed information
    fullDescription: "¿Primera vez en una cuatrimoto? ¡No hay problema! Este tour está diseñado especialmente para principiantes que buscan vivir su primera aventura sobre ruedas. Nuestros guías certificados te llevarán a través de senderos seguros mientras aprendes las técnicas básicas de manejo.",
    included: [
      {text:"Cuatrimoto 200cc automática", icon:"Bike"},
      {text:"Casco certificado DOT", icon:"ShieldCheck"},
      {text:"Equipo de protección completo", icon:"Users"},
      {text:"Poliza de seguro básica", icon:"Shield"},
      {text:"Fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: "Llegada al centro, registro y firma de documentos"
      },
      {
        time: "2", 
        activity: "Briefing de seguridad",
        description: "Instrucciones básicas y técnicas de manejo seguro"
      },
      {
        time: "3",
        activity: "Inicio de ruta ", 
        description: "recorrido guiado"
      },
      {
        time: "4",
        activity: "Refrescante baño",
        description: "Hermoso charco lleno de naturaleza y vida"
      },
    ],
    requirements: [
      { text: "+16 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/torrentismo/1.jpg",
      "../img/torrentismo/2.jpg",
      "../img/torrentismo/3.jpg",


    ]
  },
];
export const tours = [
  {
    id: 1,
    name: "Nivel 1 - Dos Quebradas",
    shortDescription: "Ideal para quienes nunca han manejado cuatrimoto. Tour guiado por senderos seguros con paisajes increíbles.",
    price: "130.000",
    capacidad: "Máx. 12 personas",
    icono: "ShieldAlert",
    price2: "167.000",
    individual:"individual",
    pareja:"pareja",
    duration: "1 hora",
    difficulty: "Fácil",
    image: "../img/nivel 1/portada.jpg",
    features: [
      { text: "Equipo de seguridad incluido", icon: "Shield" },
      { text: "6 kilómetros de recorrido", icon: "Route" },
      { text: "Briefing Inicial", icon: "ClipboardList" },
      { text: "1 charco de agua cristalina", icon: "Droplets" }
    ],
    fullDescription: "¿Primera vez en una cuatrimoto? ¡No hay problema! Este tour está diseñado especialmente para principiantes que buscan vivir su primera aventura sobre ruedas. Nuestros guías certificados te llevarán a través de senderos seguros mientras aprendes las técnicas básicas de manejo, visitaremos un charco de 1.5m de profundidad aproximadamente , la ruta es ideal para ir con niños y adultos mayore",
    included: [
      {text:"cuatrimoto 200cc automática", icon:"Bike"},
      {text:"casco certificado DOT", icon:"HardHat"},
      {text:"equipo de protección completo", icon:"ShieldCheck"},
      {text:"poliza de seguro básica", icon:"FileText"},
      {text:"fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Recepción y bienvenida",
        description: "Llegada al centro, registro y firma de documentos"
      },
      {
        time: "2", 
        activity: "Briefing de seguridad",
        description: "Instrucciones básicas y técnicas de manejo seguro"
      },
      {
        time: "3",
        activity: "Inicio de ruta ", 
        description: "Recorrido guiado"
      },
      {
        time: "4",
        activity: "Refrescante baño",
        description: "Hermoso charco lleno de naturaleza y vida"
      },
    ],
    requirements: [
      { text: "+8 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/nivel 1/1.jpg",
      "../img/nivel 1/2.jpg",
      "../img/nivel 1/3 (1).mp4",

    ]
  },
  {
    id: 2,
    name: "Nivel 2 - Maria Parda",
    shortDescription: "Para aventureros con experiencia básica. Terrenos variados y emociones más intensas en rutas desafiantes.",
    price: "185.000 ",
    price2: "238.000 ",
    individual:"individual",
    pareja:"pareja",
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
     {text:"cuatrimoto 200cc automática", icon:"Bike"},
      {text:"casco certificado DOT", icon:"HardHat"},
      {text:"equipo de protección completo", icon:"ShieldCheck"},
      {text:"poliza de seguro básica", icon:"FileText"},
      {text:"fotos en lugares iconicos del municipio", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Bienvenida y preparacion",
        description: "Registro y firma de documentos, induccion de seguridad"
      },
      {
        time: "2",
        activity: "Off - road ",
        description: "Al primer Charco Las Arenosas"
      },
      {
        time: "3",
        activity: "Primer Chapuzon",
        description: "Descripcion del lugar, fotos, y baño en el charco Las Arenosas"
      },
      {
        time: "4",
        activity: "Off road a Maria Parda",
        description: "Continuamos nuestra aventura hacia el iconico Charco Maria Parda"
      },
      {
        time: "5",
        activity: "Leyenda Maria parda",
        description: "Breve historia y baño en el rio Maria Parda, 7 metros de profundidad aproximadamente"
      },
      {
        time: "6",
        activity: "Retorno",
        description: "Regreso al punto de inicio"
      }
    ],
    requirements: [
      { text: "+8 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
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
    id: 3,
    name: "Nivel 3 - El siete",
    shortDescription: "Desafío avanzado para conductores experimentados. Terrenos extremos y obstáculos naturales",
    price: "345.000",
    price2: "395.000",
    individual:"individual",
    pareja:"pareja",
    capacidad: "Máx. 12 personas",
    duration: "3 horas",
    difficulty: "Avanzado",
    image: "../img/nivel 3/portada.jpg",
    features: [
      { text: "Terrenos extremos", icon: "Mountain" },
      { text: "Trepar montañas rocosas", icon: "Zap" },
      { text: "Fiambre", icon: "Flame" },
      { text: "1 Cascada", icon: "Droplets" },
      { text: "2 charcos de agua cristalina", icon: "Droplets" }

    ],
    fullDescription: "Para los verdaderos aventureros. Este tour avanzado te desafía con terrenos extremos, pendientes pronunciadas, obstáculos naturales y velocidades que harán que tu corazón se acelere. Solo para conductores con experiencia sólida.",
    included: [
      { text:"cuatrimoto 200cc", icon:"Bike"},
      {text:"equipo de protección", icon:"ShieldCheck"},
      {text:"guía especialista en terrenos técnicos", icon:"UserCheck"},
      {text:"briefing inicial", icon:"ClipboardList"},
      {text:"paradas escenicas", icon:"Camera"},
      {text:"fiambre", icon:"Sandwich"},
      
    ],
    itinerary: [
      {
        time: "1",
        activity: "Bienvenida y preparacion",
        description: "Registro y firma de documentos, induccion de seguridad"
      },
      {
        time: "2",
        activity: "Off - road ",
        description: "Al primer charco Las arenosas"
      },
      {
        time: "3",
        activity: "Primer Chapuzon",
        description: "Descripcion del rio, fotos, y baño en el hermoso rio"
      },
      {
        time: "4",
        activity: "Off road a Maria Parda",
        description: "Continuamos nuestra aventura hacia el iconico Rio Maria Parda"
      },
      {
        time: "5",
        activity: "Leyenda Maria parda",
        description: "Breve historia y baño en el rio maria parda"
      },
      {
        time: "6",
        activity: "Off Road a El Siete",
        description: "Empezaremos a escalar una montaña con pantano y rocas"
      },
      {
        time: "7",
        activity: "Parada Escenica",
        description: "Un poco de adrenalina y fotos en el cañon de Cocorná"
      },
      {
        time: "8",
        activity: "Cascada La Trinidad",
        description: "Hermosos paisajes, naturaleza y chapuzon"
      },
      {
        time: "9",
        activity: "Retorno",
        description: "Retorno al punto de partida"
      }
    ],
    requirements: [
      { text: "+8 años ", icon: "CreditCard" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/nivel 3/1.JPG",
      "../img/nivel 3/2.jpg",
      "../img/nivel 3/3.jpg",
      "../img/nivel 3/4.jpg",
      "../img/nivel 3/5.MOV",
      "../img/nivel 3/pareja.JPG",

    ]
  },
  {
    id: 4,
    name: "Nivel 4 - Rio Melcocho",
    shortDescription: "Alta adrenalina en terrenos extremos. senderos increibles, pantano y vistas espectaculares.",
    price: "680.000 ",
    price2: "750.000 ",
    individual:"individual",
    pareja:"pareja",
    capacidad: "Máx. 12 personas",
    duration: "6 a 8 horas",
    difficulty: "Extremo",
    image: "../img/nivel 4/portada.jpg",
    features: [
      { text: "Terrenos extremos", icon: "Mountain" },
      { text: "Máxima adrenalina", icon: "Zap" },
      { text: "3 Rios", icon: "Flame" },
      { text: "3 Cascadas", icon: "Mountain" },
      { text: "Fiambre", icon: "Sandwich" },

    ],
    fullDescription: "Para los aventureros experimentados. Este tour avanzado te reta con terrenos técnicos, pendientes desafiantes, obstáculos naturales y la velocidad justa para elevar tu adrenalina. Diseñado para conductores con experiencia comprobada.",
    included: [
      {text: "fiambre", icon:"Sandwich"},
      {text: "cuatrimoto 200cc", icon:"Bike"},
      {text: "equipo de protección", icon:"ShieldCheck"},
      {text: "guía especialista en terrenos técnicos", icon:"UserCheck"},
      {text: "briefing inicial", icon:"ClipboardList"},
      {text: "paradas escenicas", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Bienvenida y preparacion",
        description: "Registro y firma de documentos, induccion de seguridad"
      },
      {
        time: "2",
        activity: "Off Road a Maria Parda",
        description: "Continuamos nuestra aventura hacia el iconico Rio Cocorná"
      },
      {
        time: "3",
        activity: "Leyenda Maria parda",
        description: "Breve historia y baño en el rio maria parda"
      },
      {
        time: "4",
        activity: "Off Road a El Siete",
        description: "Avanzamos al siguiente punto de nuestra aventura, el siete, un lugar lleno de historia y naturaleza"
      },
      {
        time: "5",
        activity: "Viaje al centro de la montaña",
        description: "Hermosos paisajes y naturaleza, conocemos el majestuoso rio Santo Domingo"
      },
      {
        time: "6",
        activity: "Cascadas Las Brujas",
        description: "Breve relato del nombre y nadar"
      },
      {
        time: "7",
        activity: "Continuaremos nuestro viaje al rio Melcocho",
        description: "off road extremo con mucho pantano y polvo (dependiendo el clima)"
      },
    ],
    requirements: [
      { text: "+8 años ", icon: "CreditCard" },
      { text: "Experiencia previa conduccion de cuatrimoto", icon: "Bike" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/nivel 4/1.webp",
      "../img/nivel 4/elSiete.JPG",
      "../img/nivel 4/3.mp4",
      "../img/nivel 4/2.mp4",
      "../img/nivel 4/melcocho.JPG",
    ]
  },
  {
    id: 5,
    name: "Nivel 4 - Rio Melcocho En Buggy",
    shortDescription: "Siente la potencia bajo tus manos mientras conquistas el camino con velocidad, lodo y emoción.",
    price: "1'190.000 ",
    price2: "4 Puestos",
    individual:"Buggy",
    pareja:"Capacidad",
    capacidad: "Máx. 4 personas",
    duration: "6 a 8 horas",
    difficulty: "Extremo",
    image: "../img/nivel 4 buggy/portada.jpg",
    features: [
      { text: "Terrenos extremos", icon: "Mountain" },
      { text: "Máxima adrenalina", icon: "Zap" },
      { text: "3 Rios", icon: "Flame" },
      { text: "3 Cascadas", icon: "Mountain" },
      { text: "Fiambre", icon: "Sandwich" },
    ],
    fullDescription: "Para los verdaderos aventureros. Este tour avanzado te desafía con terrenos extremos, pendientes pronunciadas, obstáculos naturales y velocidades que harán que tu corazón se acelere. Solo para conductores con experiencia sólida.",
    included: [
      {text: "fiambre", icon:"Sandwich"},
      {text: "cuatrimoto 200cc", icon:"Bike"},
      {text: "equipo de protección", icon:"ShieldCheck"},
      {text: "guía especialista en terrenos técnicos", icon:"UserCheck"},
      {text: "briefing inicial", icon:"ClipboardList"},
      {text: "paradas escenicas", icon:"Camera"},
    ],
    itinerary: [
      {
        time: "1",
        activity: "Bienvenida y preparacion",
        description: "Registro y firma de documentos, induccion de seguridad"
      },
      {
        time: "2",
        activity: "Off Road a Maria Parda",
        description: "Continuamos nuestra aventura hacia el iconico Rio Cocorná"
      },
      {
        time: "3",
        activity: "Leyenda Maria parda",
        description: "Breve historia y baño en el rio maria parda"
      },
      {
        time: "4",
        activity: "Off Road a El Siete",
        description: "Avanzamos al siguiente punto de nuestra aventura, el siete, un lugar lleno de historia y naturaleza"
      },
      {
        time: "5",
        activity: "Viaje al centro de la montaña",
        description: "Hermosos paisajes y naturaleza, conocemos el majestuoso rio Santo Domingo"
      },
      {
        time: "6",
        activity: "Cascadas Las Brujas",
        description: "Breve relato del nombre y nadar"
      },
      {
        time: "7",
        activity: "Continuaremos nuestro viaje al rio Melcocho",
        description: "off road extremo con mucho pantano y polvo (dependiendo el clima)"
      },
    ],
    requirements: [
      { text: "+8 años ", icon: "Baby" },
      { text: "Experiencia previa conduccion de automovil", icon: "Car" },
      { text: "Menores con tutores legales ", icon: "Baby" },
      { text: "Ropa cómoda y zapatos cerrados ", icon: "Shirt" },
      { text: "No estar bajo efectos de alcohol o drogas ", icon: "WineOff" },
    ],
    gallery: [
      "../img/nivel 4 buggy/1.webp",
      "../img/nivel 4 buggy/2.webp",
      "../img/nivel 4 buggy/3.mp4",
    ]
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "../img/rutas/dosQuebradas2.JPG",
    alt: "Ruta Nivel 1 - Dos Quebradas"
  },
  {
    id: 2,
    url: "../img/rutas/mariaParda1.JPG",
    alt: "Ruta Nivel 2 - Maria Parda"
  },
  {
    id: 3,
    url: "../img/rutas/elsiete6.JPG",
    alt: "Ruta Nivel 3 - El Siete"
  },
  {
    id: 4,
    url: "../img/rutas/melcocho4.JPG",
    alt: "Ruta Nivel 4 - Melcocho"
  },
  {
    id: 5,
    url: "../img/espalda.JPG",
    alt: "Induccion y seguridad"
  },
  {
    id: 6,
    url: "../img/pareja.JPG",
    alt: "Planes En Pareja "
  }
];

export const whatsappNumber = "+573145034676"; 
export const businessInfo = {
  logo: "src/img/logo.jpg",
  name: "4 Aventuras Cocorná",
  description: "Vive la adrenalina al máximo con nuestros tours de cuatrimotos. Desde principiantes hasta extremo profesional.",
  location: "Cocorná, Antioquia, Colombia",
  email: "highperutas@gmail.com"
};