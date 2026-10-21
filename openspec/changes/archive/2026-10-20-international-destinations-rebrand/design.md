# Design: Arquitectura Multidestino Internacional y Sistema Multidivisa

## Context

Ver `proposal.md` para la justificación comercial y funcional.
La aplicación es una SPA React 19 empaquetada con CRACO y Webpack 5. Actualmente `src/data/mock.js` centraliza las actividades en dos arreglos planos (`tours` y `specialServices`) con precios formateados en cadenas en Pesos Colombianos (COP) y un único mapa centrado en Cocorná. El objetivo es estructurar un catálogo multidestino (Medellín, Cartagena, México, España) con filtrado estilo GetYourGuide y un selector de divisa (COP/USD).

## Goals / Non-Goals

**Goals:**
- Desplegar la nueva identidad visual y comercial "4 Aventuras International".
- Implementar un selector de divisa global en el `Navbar` (`COP` / `USD`) que recalcule y formatee todos los precios mostrados.
- Sustituir `LocationSection` por `DestinationsSection` ("Los mejores destinos"), permitiendo a los turistas filtrar actividades al hacer clic en una ciudad.
- Reorganizar el catálogo en `src/data/mock.js`:
  - Depurar RUTA NIVEL I y RUTA NIVEL III de Cocorná.
  - Asociar las rutas conservadas (Nivel 2, Nivel 4 cuatrimoto y Nivel 4 buggy) a "Medellín".
  - Incorporar actividades de Kayak, Parapente y Cuatrimoto para Cartagena, México y España.
- Ofrecer chips de filtrado interactivo por categorías de actividad (Cuatrimoto, Parapente, Kayak, etc.).

**Non-Goals:**
- Integración de pasarelas de pago bancario en línea (Stripe, MercadoPago, etc.): la reserva continúa canalizándose hacia WhatsApp con cierre humano.
- Consumo de APIs en tiempo real para tasas de cambio: se utiliza una tasa de conversión de referencia configurable (1 USD = 4.000 COP) o precios directos en el catálogo.
- Backend / Base de datos SQL: la información continúa estructurada y optimizada en memoria dentro de `src/data/mock.js`.

## Decisions

### Decisión 1: `CurrencyContext` para gestión de divisa global
- **Elección**: Crear un contexto de React (`src/context/CurrencyContext.jsx` o similar) junto a un hook `useCurrency()` que exponga `{ currency, setCurrency, formatPrice, convertPrice }`.
- **Alternativa Descartada**: Pasar props de moneda de forma manual (prop drilling) por todos los componentes, modales y tarjetas.
- **Razón**: Permite que cualquier tarjeta de actividad, carrusel y modal de reserva consuma la moneda activa y reaccione inmediatamente cuando el usuario cambie el selector en el `Navbar`.

### Decisión 2: Estructura de Datos para Destinos en `mock.js`
- **Elección**: Crear una colección explícita `destinations`:
  ```javascript
  export const destinations = [
    {
      id: "medellin",
      name: "Medellín",
      country: "Colombia",
      description: "Adrenalina entre montañas, cascadas y cañones off-road.",
      image: "https://images.unsplash.com/photo-1593005510507-1052365c1cdd?auto=format&fit=crop&w=800&q=80",
      featuredActivities: ["cuatrimoto", "parapente", "rafting"]
    },
    {
      id: "cartagena",
      name: "Cartagena",
      country: "Colombia",
      description: "Aventura costera, manglares, islas paradisíacas y dunas.",
      image: "https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=800&q=80",
      featuredActivities: ["kayak", "cuatrimoto", "parasailing"]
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
      description: "Calas mediterráneas de agua turquesa y senderos montañosos.",
      image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80",
      featuredActivities: ["kayak", "cuatrimoto", "parapente"]
    }
  ];
  ```
- **Razón**: Proporciona el soporte necesario para el carrusel visual de ciudades estilo GetYourGuide y permite filtrar por `destinationId`.

### Decisión 3: Categorización unificada de Actividades
- **Elección**: Asignar a cada actividad las propiedades `destinationId` y `category` (`cuatrimoto`, `parapente`, `kayak`, `rafting`, `servicios-especiales`).
- **Razón**: Permite la interacción en cascada: el usuario puede seleccionar "Cartagena" y luego hacer clic en el chip "Kayak", obteniendo resultados precisos en milisegundos.

### Decisión 4: Reemplazo arquitectónico de `LocationSection`
- **Elección**: Reemplazar en `src/App.js` el componente `LocationSection` por un nuevo componente `DestinationsSection` ("Los mejores destinos"), manteniendo el mismo patrón de animación por scroll y contenedor responsivo.
- **Razón**: Elimina la inconsistencia de mostrar un mapa exclusivo de Cocorná en una plataforma internacional.

## Risks / Trade-offs

- **[Riesgo: Redirección a WhatsApp en modales para destinos internacionales]** → Mitigación: El mensaje generado mantendrá la línea principal de atención indicando explícitamente el destino (`📍 Destino: Cartagena`, `📍 Destino: México`, etc.) para que los asesores canalicen al operador local correspondiente.
- **[Riesgo: Rompimiento de enlaces a tours eliminados (Nivel 1 y Nivel 3)]** → Mitigación: En `TourDetail.jsx`, si el usuario navega a un ID eliminado, se mostrará un estado de "Actividad actualizada" con redirección sugerida a Nivel 2 Maria Parda.
- **[Riesgo: Rendimiento de imágenes internacionales]** → Mitigación: Utilizar imágenes CDN optimizadas en WebP con parámetros de compresión y dimensiones controladas.
