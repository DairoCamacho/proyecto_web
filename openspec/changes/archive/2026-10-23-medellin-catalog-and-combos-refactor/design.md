# Design: Reestructuración Técnica del Catálogo y Sección de Combos

## Context

La plataforma opera como una Single Page Application (SPA) construida en React 19 y Tailwind CSS v3, donde el catálogo de experiencias se desacopla en dos colecciones principales en `src/data/mock.js`:
- `tours`: Colección principal de actividades individuales renderizadas en `ToursSection.jsx` con filtrado reactivo por destino y categoría.
- `specialServices`: Servicios combinados o paquetes con lógica de cross-selling evaluada en `ServiceReservationModal.jsx` mediante matrices `toursPermitidos` y `servicePermitidos`.

Para motivaciones comerciales y de experiencia de usuario, ver `proposal.md`. Para requerimientos funcionales y escenarios BDD, ver los deltas en `specs/`.

## Goals / Non-Goals

**Goals:**
- Centralizar las experiencias de Medellín dentro de la colección `tours`, agregando los 3 tours culturales (Comuna 13, Guatapé, Ruta del Café) y los 3 deportes extremos independizados (Parapente, Rafting, Torrentismo).
- Reducir `specialServices` a un único combo estrella: *Plan Día de Sol + Cuatrimotos*, forzando `toursPermitidos: [2]` (Cuatrimoto Básico) en el paso 4 del modal.
- Rediseñar el footer de la tarjeta del combo en `SpecialServicesSection.jsx` con un botón "RESERVAR" centrado, sobredimensionado y de alta conversión.
- Optimizar la experiencia de reserva en las vistas de detalle (`TourDetail.jsx` y `ServiceDetail.jsx`) centrando y sobredimensionando el botón "RESERVAR" en la barra inferior fija y eliminando el botón duplicado de la tarjeta "¿LISTO PARA LA AVENTURA?".
- Asegurar que las imágenes de las nuevas actividades se organicen en `public/img/` o `src/img/` con resolución y tiempos de carga óptimos.
- Mantener la integridad de los flujos de reserva existentes (`ModalBuggy`, `CustomPlanModal` y `ServiceReservationModal`) y el cálculo multidivisa (COP / USD).

**Non-Goals:**
- No se implementa pasarela de pago bancaria; la conversión final continúa cerrándose mediante la redirección a WhatsApp con mensaje parametrizado.
- No se modifica la estructura ni los datos de los destinos Cartagena, México y España.
- No se altera la lógica base de cálculo de tarifas individuales vs pareja en cuatrimotos.

## Decisions

### 1. Migración e Inclusión de Actividades en `src/data/mock.js`
- **Decisión**: Mover los objetos de datos de Parapente, Rafting y Torrentismo desde `specialServices` hacia el array `tours`, asignándoles identificadores únicos y la estructura estándar de tour (`features`, `included`, `itinerary`, `requirements`, `gallery`).
- **Nuevas Actividades**:
  - `Comuna 13`: Categoría `city-tour`, precio base referencial $70.000 COP, duración 4 horas, imagen portada y galería.
  - `Guatapé & Peñol`: Categoría `excursion`, precio base referencial $120.000 COP, duración Día completo, paseos en lancha y visita al pueblo.
  - `Ruta del Café`: Categoría `cafe-tour`, precio base referencial $140.000 COP, duración 5 horas, degustación y senderos ancestrales.
- **Alternativas consideradas**: Dejar Parapente y Rafting duplicados tanto en combos como en tours. *Descartado* para evitar inconsistencias en el mantenimiento de precios e inventario visual.

### 2. Gestión de Activos Multimedia
- **Decisión**: Mover las imágenes temporales `img_tmp_de_GetYourGuide/comuna_13.jpeg`, `guatape.jpeg` y `ruta_del_cafe.jpeg` al directorio de recursos del proyecto (`public/img/tours/` o carpetas dedicadas) como portadas oficiales de las tarjetas y vistas de detalle.
- **Alternativas consideradas**: Usar URLs externas de Unsplash. *Descartado* porque el cliente suministró artes gráficos oficiales de la marca ("4 Cuatri Aventuras Cocorná / Medellín").

### 3. Rediseño del Botón de Reserva en `SpecialServicesSection.jsx`
- **Decisión**: Dado que habrá una sola tarjeta destacada de combo, se reemplaza la división horizontal 50/50 por un diseño vertical centrado:
  - Botón principal de **`RESERVAR COMBO`**: Ubicado al centro, ancho completo o `max-w-md mx-auto`, altura `py-4 md:py-5`, tipografía impactante en `Teko` (tamaño `text-lg md:text-xl`), fondo degradado llamativo `from-[#FF5404] to-[#E52922]` y sombra con resplandor pulsante.
  - Botón secundario **`Ver detalles completos`**: Botón o enlace sutil centrado debajo del CTA principal.
- **Alternativas consideradas**: Mantener los dos botones iguales de borde fino. *Descartado* por solicitud explícita del usuario de volverlo mucho más grande y llamativo.

### 4. Restricción de Selección en `ServiceReservationModal.jsx`
- **Decisión**: Al tener el Plan Día de Sol `toursPermitidos: [2]`, el componente ya filtra reactivamente `availableTours`. Para mayor fluidez, si solo existe una ruta permitida, el modal la autoselecciona de manera predeterminada en el paso 4, evitando clics redundantes al usuario.

### 5. Chips de Categorías en `ToursSection.jsx`
- **Decisión**: Ampliar el listado de categorías en `ToursSection.jsx`:
  ```javascript
  const categories = [
    { id: "all", label: "Todas las actividades", emoji: "⚡" },
    { id: "cuatrimoto", label: "Cuatrimotos", emoji: "🏍️" },
    { id: "city-tour", label: "City Tours & Cultura", emoji: "🎨" },
    { id: "parapente", label: "Parapente / Vuelo", emoji: "🪂" },
    { id: "kayak", label: "Ríos & Acuáticos", emoji: "🚣" },
    { id: "torrentismo", label: "Torrentismo", emoji: "🧗" },
  ];
  ```

### 6. Barra Fija de Reserva y Depuración de CTA en Vistas de Detalle
- **Decisión**: Reestructurar la barra fija inferior (`sticky-booking-bar`) en `TourDetail.jsx` y `ServiceDetail.jsx` en un layout simétrico de 3 columnas (`sm:w-1/3` cada una):
  - Izquierda: Nombre de la actividad y tiempo de duración.
  - Centro: Botón "RESERVAR" destacado (`py-2 sm:py-3 md:py-3.5 px-4 sm:px-8 md:px-12 text-sm sm:text-lg md:text-xl`), fondo degradado `from-[#FF5404] via-[#FF3B00] to-[#E52922]`, halo exterior `shadow-[0_0_20px_rgba(255,84,4,0.6)]`, borde blanco nítido, tipografía Teko y animación de pulso en el icono.
  - Derecha: Etiqueta de modalidad/precio y valor monetario destacado en naranja Teko.
- **Depuración de CTA**: Remover el botón `<Button>RESERVAR AHORA</Button>` ubicado dentro de la tarjeta inferior "¿LISTO PARA LA AVENTURA?", manteniendo el mensaje motivacional pero canalizando la interacción exclusivamente a través de la barra fija visible para evitar botones redundantes.

## Risks / Trade-offs

- **[Riesgo] Rutas rotas si algún componente consumía los IDs eliminados de combos (`specialServices`)** → *Mitigación*: Se auditó el código; `ServiceDetail.jsx` y los modales resuelven por ID dinámico. Mantener el ID `2` intacto para Plan Día de Sol garantiza compatibilidad total.
- **[Riesgo] Dimensiones y peso de las imágenes JPEG provenientes de GetYourGuide** → *Mitigación*: Asegurar que los componentes utilicen `object-cover` y dimensiones de contenedor consistentes para evitar distorsión de aspecto en móviles.
- **[Riesgo] Detección de modalidades de reserva por nombre de tour** → *Mitigación*: En el commit anterior `27edf85` ya se desacopló la dependencia estricta de nombres validando por `tour.id === 5` en adición al string de nombre.
