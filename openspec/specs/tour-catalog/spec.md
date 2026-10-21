# tour-catalog Specification

## Purpose
Gestionar la visualización y consulta de la oferta de tours y rutas en cuatrimoto y buggy off-road en Cocorná, proporcionando a los turistas información detallada sobre niveles de dificultad, duración, precios, itinerarios, equipamiento y requerimientos de seguridad.

## Requirements

### Requirement: Catálogo general de rutas off-road
El sistema debe exponer el catálogo de actividades y tours en la página principal (`/`) asociando cada experiencia a un destino geográfico (Medellín, Cartagena, México o España) y a una categoría (Cuatrimoto, Parapente, Kayak, etc.), excluyendo las rutas deprecadas Nivel 1 y Nivel 3 de Cocorná y agrupando las rutas de Cocorná bajo el destino Medellín.

#### Scenario: Visualización de tarjetas de tours
- **GIVEN** que el usuario navega a la sección de actividades en la página principal
- **WHEN** se carga el catálogo de experiencias
- **THEN** el sistema debe renderizar las tarjetas mostrando imagen, badge de ciudad/país, categoría, duración, badges de dificultad o tipo de plan y precio base en la moneda activa (COP o USD).

#### Scenario: Ausencia de rutas Nivel 1 y Nivel 3
- **GIVEN** que el usuario consulta las actividades de cuatrimotos disponibles en Medellín / Cocorná
- **WHEN** se inspecciona la lista de rutas
- **THEN** las opciones "Nivel 1 - Dos Quebradas" y "Nivel 3 - El Siete" no deben figurar en el catálogo, manteniéndose activas únicamente "Nivel 2 - Maria Parda", "Nivel 4 - Rio Melcocho Cuatrimoto" y "Nivel 4 - Rio Melcocho en Buggy".

### Requirement: Filtrado por categorías de actividad
El sistema debe presentar controles tipo chip o píldoras deslizables con las categorías de actividad disponibles (Cuatrimoto, Parapente, Kayak, etc.) para permitir el filtrado temático complementario al filtro de destino.

#### Scenario: Filtrado por categoría de Kayak
- **GIVEN** que el usuario está explorando experiencias en cualquier destino o en un destino específico
- **WHEN** el usuario pulsa el filtro de categoría "Kayak"
- **THEN** el sistema debe mostrar únicamente las actividades correspondientes a paseos o travesías en Kayak (por ejemplo, en Cartagena, México o España).

### Requirement: Detalle técnico y experiencia de cada tour
El sistema debe proveer una página de detalle dedicada (`/tour/:id`) para cada ruta, presentando pestañas de información estructurada: descripción general, itinerario cronológico, incluidos y requisitos de seguridad.

#### Scenario: Consulta de ficha técnica e itinerario
- **GIVEN** que el usuario selecciona "Ver Detalles" en una tarjeta de tour con identificador `:id`
- **WHEN** la aplicación carga la ruta `/tour/:id` en `TourDetail.jsx`
- **THEN** el sistema debe resolver los datos del tour correspondiente desde `mock.js`, renderizar el itinerario paso a paso resolviendo los iconos dinámicos mediante `iconMap`, listar el equipo incluido y los requisitos (edad mínima de 8 años, acompañamiento de tutores y sobriedad).

#### Scenario: Apertura de modal de reserva según tipo de vehículo
- **GIVEN** que el usuario está en la vista de detalle de un tour o en la sección de tours
- **WHEN** el usuario pulsa el botón "Reservar Tour"
- **THEN** si el tour seleccionado es "Nivel 4 - Rio Melcocho En Buggy", el sistema debe abrir `ModalBuggy`; para cualquier otro tour de cuatrimotos (Niveles 1 a 3), debe abrir `CustomPlanModal`.
