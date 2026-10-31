# tour-catalog Specification

## Purpose
Gestionar la visualización y consulta de la oferta de tours y rutas en cuatrimoto y buggy off-road en Cocorná, proporcionando a los turistas información detallada sobre niveles de dificultad, duración, precios, itinerarios, equipamiento y requerimientos de seguridad.

## Requirements

### Requirement: Catálogo general de rutas off-road
El sistema DEBE (SHALL) exponer el catálogo de actividades y tours en la página principal (`/`) asociando cada experiencia a su destino geográfico y a una categoría representativa, incorporando para Medellín las rutas off-road (`CUATRIMOTO BÁSICO`, `CUATRIMOTO EXTREMO`, `Buggy Extremo`), los deportes de aventura independientes (`Parapente Cañón de Cocorná`, `Rafting Río Santo Domingo`, `Torrentismo en Cascadas`) y los tours culturales (`Tour Comuna 13`, `Tour Guatapé & Piedra del Peñol`, `Tour Ruta del Café Tradicional`), consumiendo los datos provistos por la fuente sincronizada del catálogo.

#### Scenario: Visualización de tarjetas de tours
- **GIVEN** que el usuario navega a la sección de actividades en la página principal
- **WHEN** se carga el catálogo de experiencias
- **THEN** el sistema debe renderizar las tarjetas mostrando imagen, badge de ciudad/país, categoría, duración, badges de dificultad o tipo de plan y precio base en la moneda activa (COP o USD), incluyendo la oferta completa de experiencias de Medellín.

#### Scenario: Ausencia de rutas Nivel 1 y Nivel 3
- **GIVEN** que el usuario consulta las actividades de cuatrimotos disponibles en Medellín / Cocorná
- **WHEN** se inspecciona la lista de rutas
- **THEN** las opciones "Nivel 1 - Dos Quebradas" y "Nivel 3 - El Siete" no deben figurar en el catálogo, manteniéndose activas únicamente las rutas actualizadas `CUATRIMOTO BÁSICO`, `CUATRIMOTO EXTREMO` y `Buggy Extremo`.

#### Scenario: Compatibilidad de apertura de modal para Buggy Extremo
- **GIVEN** que el usuario hace clic en el botón de reserva o cotización de una actividad
- **WHEN** el tour seleccionado corresponde a `Buggy Extremo` (o identificador `id: 5`)
- **THEN** el sistema debe abrir específicamente el componente `ModalBuggy` en lugar del modal genérico `CustomPlanModal`.

#### Scenario: Carga de actividades desde catálogo sincronizado
- **GIVEN** que se ha ejecutado el proceso de sincronización del catálogo
- **WHEN** la aplicación inicializa el catálogo en la página principal
- **THEN** las tarjetas de experiencias deben reflejar las actividades, precios y descripciones actualizadas sin requerir cambios en el código de los componentes.

### Requirement: Filtrado por categorías de actividad
El sistema debe presentar controles tipo chip o píldoras deslizables con las categorías de actividad disponibles (Cuatrimoto, Parapente, Kayak, etc.) para permitir el filtrado temático complementario al filtro de destino.

#### Scenario: Filtrado por categoría de Kayak
- **GIVEN** que el usuario está explorando experiencias en cualquier destino o en un destino específico
- **WHEN** el usuario pulsa el filtro de categoría "Kayak"
- **THEN** el sistema debe mostrar únicamente las actividades correspondientes a paseos o travesías en Kayak (por ejemplo, en Cartagena, México o España).

### Requirement: Detalle técnico y experiencia de cada tour
El sistema DEBE (SHALL) proveer una página de detalle dedicada (`/tour/:id`) para cada ruta, presentando pestañas de información estructurada: descripción general, itinerario cronológico, incluidos y requisitos de seguridad, resolviendo los datos de forma reactiva desde el catálogo estático sincronizado.

#### Scenario: Consulta de ficha técnica e itinerario
- **GIVEN** que el usuario selecciona "Ver Detalles" en una tarjeta de tour con identificador `:id`
- **WHEN** la aplicación carga la ruta `/tour/:id` en `TourDetail.jsx`
- **THEN** el sistema debe resolver los datos del tour correspondiente desde la estructura sincronizada del catálogo, renderizar el itinerario paso a paso resolviendo los iconos dinámicos mediante `iconMap`, listar el equipo incluido y los requisitos (edad mínima de 8 años, acompañamiento de tutores y sobriedad).

#### Scenario: Apertura de modal de reserva según tipo de vehículo
- **GIVEN** que el usuario está en la vista de detalle de un tour o en la sección de tours
- **WHEN** el usuario pulsa el botón "Reservar Tour"
- **THEN** si el tour seleccionado es "Nivel 4 - Rio Melcocho En Buggy" o "Buggy Extremo", el sistema debe abrir `ModalBuggy`; para cualquier otro tour de cuatrimotos (Niveles 1 a 3), debe abrir `CustomPlanModal`.

### Requirement: Categorización y navegación temática de experiencias
El sistema DEBE (SHALL) ofrecer chips de categoría que permitan filtrar las actividades según su naturaleza temática, permitiendo explorar `Cuatrimotos`, `Parapente / Vuelo`, `Kayak & Acuáticos` y las nuevas experiencias culturales o de aventura.

#### Scenario: Filtrado de tours culturales en Medellín
- **GIVEN** que el usuario se encuentra explorando las actividades del catálogo
- **WHEN** el usuario selecciona una categoría o introduce en el buscador "Comuna 13", "Guatapé" o "Café"
- **THEN** el catálogo debe filtrar reactivamente mostrando únicamente las experiencias que coincidan con la búsqueda o categoría seleccionada.

### Requirement: Barra fija de reserva y optimización de CTA en vista de detalle
El sistema DEBE (SHALL) en la vista de detalle de tour (`/tour/:id`) renderizar una barra fija inferior con el botón de reserva centrado, ampliado y con estilo de alto impacto visual, distribuyendo los metadatos de la actividad a la izquierda y el precio a la derecha, y NO DEBE mostrar un botón duplicado de reserva en la tarjeta CTA inferior "¿LISTO PARA LA AVENTURA?".

#### Scenario: Visualización de barra fija inferior de reserva en detalle de tour
- **GIVEN** que el usuario se encuentra en la vista de detalle de un tour (`/tour/:id`)
- **WHEN** la barra fija inferior (`sticky-booking-bar`) es visible
- **THEN** el botón "RESERVAR" debe presentarse centrado entre la información del tour (a la izquierda) y el precio (a la derecha), con estilo visual de gradiente, resplandor y dimensiones destacadas.

#### Scenario: Ausencia de botón duplicado en tarjeta CTA inferior
- **GIVEN** que el usuario hace scroll hasta la sección "¿LISTO PARA LA AVENTURA?" en la vista de detalle
- **WHEN** se visualiza la tarjeta de llamado a la acción
- **THEN** la tarjeta debe mostrar únicamente el título y el mensaje motivacional, sin incluir un botón adicional de reserva que compita con la barra inferior.
