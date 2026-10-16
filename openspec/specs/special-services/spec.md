# special-services Specification

## Purpose
Presentar y gestionar el catálogo de deportes extremos (Rafting, Parapente, Paintball, Torrentismo) y servicios turísticos complementarios (Hospedaje Campestre, Plan Día de Sol), incluyendo sus especificaciones técnicas, precios y reglas de compatibilidad de cross-selling con rutas de cuatrimotos.

## Requirements

### Requirement: Catálogo y presentación de servicios especiales
El sistema debe renderizar en la sección de servicios de la página principal (`/`) los planes complementarios y deportes de aventura definidos en `specialServices` de `src/data/mock.js`.

#### Scenario: Visualización de servicios y deportes extremos
- **GIVEN** que el usuario visualiza la sección `SpecialServicesSection`
- **WHEN** los componentes son renderizados en pantalla
- **THEN** el sistema debe mostrar cada servicio con su título, descripción breve, precio individual o base en COP, capacidad máxima de personas, dificultad y etiquetas destacadas con iconos temáticos.

### Requirement: Detalle individual de servicio y requisitos de edad
El sistema debe brindar una vista individualizada (`/servicio/:id`) para cada servicio especial a través del componente `ServiceDetail.jsx`, especificando condiciones físicas y edades mínimas reglamentarias.

#### Scenario: Validación de requisitos para deportes extremos
- **GIVEN** que el usuario accede al detalle de un servicio especial como Parapente o Rafting
- **WHEN** el usuario examina la sección de requerimientos
- **THEN** el sistema debe mostrar explícitamente la edad mínima obligatoria (mínimo 8 años para Rafting y Parapente, 16 años para Paintball y Hotel), y la advertencia de requerimiento de autorización de tutores legales para menores de edad.

### Requirement: Matriz de compatibilidad para combos cruzados
El sistema debe respetar las listas `toursPermitidos` y `servicePermitidos` configuradas en cada objeto de servicio para restringir qué combinaciones y planes combinados pueden ser seleccionados conjuntamente en los modales de reserva.

#### Scenario: Selección de servicios complementarios permitidos
- **GIVEN** que un usuario está configurando un combo o servicio en `ServiceReservationModal`
- **WHEN** el usuario escoge un servicio base
- **THEN** el sistema debe habilitar únicamente los tours y servicios adicionales cuyos IDs coincidan con los permitidos en las propiedades `toursPermitidos` y `servicePermitidos`.
