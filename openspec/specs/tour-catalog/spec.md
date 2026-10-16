# tour-catalog Specification

## Purpose
Gestionar la visualización y consulta de la oferta de tours y rutas en cuatrimoto y buggy off-road en Cocorná, proporcionando a los turistas información detallada sobre niveles de dificultad, duración, precios, itinerarios, equipamiento y requerimientos de seguridad.

## Requirements

### Requirement: Catálogo general de rutas off-road
El sistema debe exponer el catálogo de tours disponibles en la página principal (`/`) estructurado por niveles de dificultad (Nivel 1 al 4 y variante Buggy) a partir de los datos configurados en `src/data/mock.js`.

#### Scenario: Visualización de tarjetas de tours
- **GIVEN** que el usuario navega a la sección de Tours en la página principal
- **WHEN** se carga el componente `ToursSection`
- **THEN** el sistema debe renderizar las tarjetas de cada tour mostrando nombre, imagen de portada, badge de dificultad con color distintivo (Fácil: verde, Intermedio: amarillo, Avanzado: naranja, Extremo: rojo), duración, capacidad máxima, características destacadas y precio inicial en COP.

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
