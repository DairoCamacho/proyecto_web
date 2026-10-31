# special-services Specification

## Purpose
Presentar y gestionar el catálogo de deportes extremos (Rafting, Parapente, Paintball, Torrentismo) y servicios turísticos complementarios (Hospedaje Campestre, Plan Día de Sol), incluyendo sus especificaciones técnicas, precios y reglas de compatibilidad de cross-selling con rutas de cuatrimotos.

## Requirements

### Requirement: Catálogo y presentación de servicios especiales
El sistema DEBE (SHALL) renderizar en la sección de servicios y combos de la página principal la oferta consolidada de experiencias combinadas, consumiendo los datos dinámicamente desde la fuente estática sincronizada (`src/data/combos.generated.js`), permitiendo la incorporación y edición de nuevos combos y paquetes desde la hoja de Google Sheets.

#### Scenario: Visualización de servicios y deportes extremos
- **GIVEN** que el usuario visualiza la sección `SpecialServicesSection`
- **WHEN** los componentes son renderizados en pantalla
- **THEN** el sistema debe mostrar las tarjetas de combos cargadas desde la fuente sincronizada, presentando un botón de llamada a la acción "RESERVAR" centrado, con tipografía ampliada, prominencia visual y diseño de alto impacto.

#### Scenario: Visualización de nuevos combos agregados
- **GIVEN** que el cliente ha agregado un nuevo combo en la pestaña `Combos` de Google Sheets y ejecutado la sincronización
- **WHEN** la aplicación compila y se despliega
- **THEN** el nuevo combo debe estar disponible inmediatamente en el catálogo de servicios especiales de la web sin requerir cambios de código fuente.

### Requirement: Detalle individual de servicio y requisitos de edad
El sistema debe brindar una vista individualizada (`/servicio/:id`) para cada servicio especial a través del componente `ServiceDetail.jsx`, especificando condiciones físicas y edades mínimas reglamentarias.

#### Scenario: Validación de requisitos para deportes extremos
- **GIVEN** que el usuario accede al detalle de un servicio especial como Parapente o Rafting
- **WHEN** el usuario examina la sección de requerimientos
- **THEN** el sistema debe mostrar explícitamente la edad mínima obligatoria (mínimo 8 años para Rafting y Parapente, 16 años para Paintball y Hotel), y la advertencia de requerimiento de autorización de tutores legales para menores de edad.

### Requirement: Matriz de compatibilidad para combos cruzados
El sistema DEBE (SHALL) resolver la lista de rutas vinculadas permitidas para cada combo a través de la propiedad `toursPermitidos` provista por la fuente de datos sincronizada, guiando la selección en el embudo de reserva para dicho servicio.

#### Scenario: Selección de servicios complementarios permitidos
- **GIVEN** que un usuario está configurando un combo en `ServiceReservationModal`
- **WHEN** el usuario avanza hasta la selección de ruta de cuatrimotos
- **THEN** las únicas rutas disponibles para selección deben corresponder a los identificadores listados en `toursPermitidos` de ese combo, configurando automáticamente el flujo de personas y motos para las opciones admitidas.

### Requirement: Barra fija de reserva en vista de detalle de servicio
El sistema DEBE (SHALL) replicar en la vista de detalle de servicio (`/servicio/:id`) la estructura de la barra fija inferior con el botón de reserva centrado, de gran tamaño y con estilo visual de alto impacto, manteniendo los metadatos del servicio a la izquierda y el precio a la derecha, sin botón duplicado en la tarjeta de llamado a la acción.

#### Scenario: Visualización de barra fija en detalle de servicio
- **GIVEN** que el usuario visualiza la vista de detalle de un servicio (`/servicio/:id`)
- **WHEN** se presenta la barra fija inferior
- **THEN** el botón "RESERVAR" debe ubicarse en el centro con diseño de gradiente naranja, borde definido y halo luminoso, garantizando coherencia visual con las páginas de tour.
