# Spec Delta: special-services

## MODIFIED Requirements

### Requirement: Catálogo y presentación de servicios especiales
El sistema DEBE (SHALL) renderizar en la sección de servicios y combos de la página principal exclusivamente la oferta principal consolidada, manteniendo como producto estrella único el **"Plan Día de Sol + Cuatrimotos"**, eliminando las opciones descontinuadas de Paintball y Hotel, habiendo promovido Parapente, Rafting y Torrentismo al catálogo general de actividades.

#### Scenario: Visualización de servicios y deportes extremos
- **GIVEN** que el usuario visualiza la sección `SpecialServicesSection`
- **WHEN** los componentes son renderizados en pantalla
- **THEN** el sistema debe mostrar únicamente la tarjeta correspondiente al Plan Día de Sol + Cuatrimotos, presentando un botón de llamada a la acción "RESERVAR" centrado, con tipografía ampliada, prominencia visual y diseño de alto impacto.

### Requirement: Matriz de compatibilidad para combos cruzados
El sistema DEBE (SHALL) restringir en `toursPermitidos` del Plan Día de Sol de forma exclusiva el tour de **`CUATRIMOTO BÁSICO`** (id: 2), inhabilitando la selección de rutas adicionales en el embudo de reserva para este servicio.

#### Scenario: Selección de servicios complementarios permitidos
- **GIVEN** que un usuario está configurando el combo Plan Día de Sol en `ServiceReservationModal`
- **WHEN** el usuario avanza hasta el paso 4 ("CUATRIMOTOS - SELECCIONA TU RUTA")
- **THEN** la única ruta disponible para selección debe ser "CUATRIMOTO BÁSICO", guiando al usuario directamente a la configuración de personas por moto para dicha ruta.

## ADDED Requirements

### Requirement: Barra fija de reserva en vista de detalle de servicio
El sistema DEBE (SHALL) replicar en la vista de detalle de servicio (`/servicio/:id`) la estructura de la barra fija inferior con el botón de reserva centrado, de gran tamaño y con estilo visual de alto impacto, manteniendo los metadatos del servicio a la izquierda y el precio a la derecha, sin botón duplicado en la tarjeta de llamado a la acción.

#### Scenario: Visualización de barra fija en detalle de servicio
- **GIVEN** que el usuario visualiza la vista de detalle de un servicio (`/servicio/:id`)
- **WHEN** se presenta la barra fija inferior
- **THEN** el botón "RESERVAR" debe ubicarse en el centro con diseño de gradiente naranja, borde definido y halo luminoso, garantizando coherencia visual con las páginas de tour.
