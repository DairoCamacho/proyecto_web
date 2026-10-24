# Proposal: Reestructuración del Catálogo de Medellín y Optimización de Combos

## Why

Actualmente, la oferta turística de Medellín en la plataforma presenta dos áreas clave de mejora para optimizar la conversión y la experiencia del usuario:
1. **Dispersión y limitación de actividades principales**: Deportes emblemáticos de Medellín como Parapente, Rafting y Torrentismo se encontraban subordinados o empaquetados exclusivamente dentro de la sección de servicios especiales (combos), impidiendo que los turistas los descubrieran y reservaran como experiencias individuales dentro del catálogo principal de actividades (`ACTIVIDADES & TOURS`). Asimismo, faltaban los tres tours culturales y paisajísticos más demandados de Antioquia: Comuna 13, Guatapé y la Ruta del Café.
2. **Fricción en la sección de Combos y Embudo de Reserva**: La sección de combos incluía opciones dispersas (Paintball, Hotel) de baja tracción combinada, y en el flujo modal de reserva del "Plan Día de Sol" el cliente podía seleccionar rutas avanzadas que complejizaban la cotización. Enfocar los combos en un único producto estrella ("Plan Día de Sol + Cuatrimoto Básico"), junto con un botón de llamada a la acción (CTA) "RESERVAR" centrado, amplio y llamativo, maximiza la tasa de conversión directa a WhatsApp.
3. **Formalización de identidad visual interactiva**: Se adoptan formalmente las reglas de hover y color temático por destino (Medellín amarillo `#F4B01D`, Cartagena azul rey `#4169E1`, México verde `#10B981`, España rojo `#E52922`) implementadas en las tarjetas del catálogo.

## What Changes

- **Catálogo de Actividades (`ACTIVIDADES & TOURS`)**:
  - Incorporación de 3 nuevas experiencias icónicas para Medellín extraídas del material GetYourGuide:
    - *Tour Comuna 13* (Graffiti, historia y breakdance).
    - *Tour Guatapé & Piedra del Peñol* (Paseo en lancha, Alto del Chocho con llamas/pandebono, pueblo de colores).
    - *Tour Ruta del Café Tradicional* (Cultivo, tueste, caminos ancestrales y catación).
  - Emancipación de 3 deportes extremos a actividades independientes de Medellín:
    - *Parapente Cañón de Cocorná*.
    - *Rafting Río Santo Domingo*.
    - *Torrentismo en Cascadas*.
  - Nuevas categorías y filtros visuales en la interfaz para categorizar estas actividades (Cultural/City Tour, Acuáticos, Vuelo, Off-Road).

- **Sección de Combos (`specialServices`)**:
  - Depuración del catálogo de combos para conservar de forma exclusiva el **Plan Día de Sol + Cuatrimotos**.
  - Restricción en el embudo modal de reserva (`ServiceReservationModal` - Paso 4) para permitir únicamente la elección de **`CUATRIMOTO BÁSICO`** (`toursPermitidos: [2]`).
  - Rediseño del botón "RESERVAR" en la tarjeta del combo: ubicado en el centro, con mayor tamaño, protagonismo visual y diseño llamativo de alta conversión.

- **Vistas de Detalle (`TourDetail.jsx` y `ServiceDetail.jsx`)**:
  - Rediseño de la barra fija inferior (*sticky booking bar*): reubicación del botón "RESERVAR" al centro, tamaño ampliado, diseño llamativo con gradiente enérgico (`from-[#FF5404] via-[#FF3B00] to-[#E52922]`), resplandor luminoso y tipografía Teko, con los datos de la actividad a la izquierda y el precio a la derecha.
  - Eliminación del botón duplicado "RESERVAR AHORA" en la tarjeta CTA inferior *"¿LISTO PARA LA AVENTURA?"* para evitar redundancia y enfocar la acción en la barra fija de reserva.

- **Diseño e Interacción (`theme-ui`)**:
  - Formalización del comportamiento hover reactivo con CSS Custom Properties (`--dest-color`, `--dest-shadow`, `--tour-color`, `--tour-shadow`) para reflejar los colores patrios/temáticos en bordes, títulos, badges y viñetas.

## Capabilities

### Modified Capabilities
- `tour-catalog`: Incorpora las 6 nuevas actividades independientes de Medellín, actualizando la categorización, filtros y atributos de cada tour, así como la optimización de la barra de reserva y CTA en `TourDetail`.
- `special-services`: Restringe los combos al Plan Día de Sol + Cuatrimoto Básico, rediseña el CTA centralizado y llamativo en la tarjeta de combos y unifica la barra fija de reserva en `ServiceDetail`.
- `theme-ui`: Define los patrones visuales y variables de color distintivo por destino en las tarjetas interactivas de destinos y actividades.

## Impact

- **Datos y Modelos (`src/data/mock.js`)**:
  - Expansión del array `tours` con las 6 actividades completas (precios, descripciones, itinerarios, requisitos e imágenes).
  - Reducción del array `specialServices` a un único elemento (`id: 2`, Plan Día de Sol con `toursPermitidos: [2]`).
- **Componentes UI Afectados**:
  - `src/components/SpecialServicesSection.jsx`: Rediseño del card layout y centrado/ampliación del botón RESERVAR.
  - `src/components/ServiceReservationModal.jsx`: Garantía de selección obligatoria y exclusiva de Cuatrimoto Básico en el paso 4.
  - `src/components/ToursSection.jsx`: Renderizado de nuevas categorías y soporte visual de las nuevas experiencias.
  - `src/components/TourDetail.jsx` y `src/components/ServiceDetail.jsx`: Rediseño de la barra fija de reserva (botón centrado, grande y llamativo) y eliminación del botón duplicado en el CTA inferior.
  - `src/components/ModalBuggy.jsx`: Preservación de compatibilidad con reservas específicas.
- **Activos Multimedia**:
  - Copia y optimización de las imágenes `comuna_13.jpeg`, `guatape.jpeg` y `ruta_del_cafe.jpeg` en el directorio de imágenes del proyecto.
