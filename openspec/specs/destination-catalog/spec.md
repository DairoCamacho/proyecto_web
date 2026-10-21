# destination-catalog Specification

## Purpose
Proveer un catálogo interactivo de destinos turísticos internacionales (Medellín, Cartagena, México y España) que permita a los visitantes descubrir actividades por ubicación geográfica y filtrar experiencias mediante una interfaz visual inspirada en plataformas globales de viaje.

## Requirements

### Requirement: Selector visual de destinos turísticos
El sistema debe exponer en la página principal una sección destacada ("Los mejores destinos") compuesta por tarjetas visuales con imagen de portada y nombre para cada destino disponible (Medellín, Cartagena, México y España).

#### Scenario: Visualización del carrusel de destinos
- **GIVEN** que el usuario navega en la página principal
- **WHEN** se renderiza la sección de destinos que sustituye el mapa local
- **THEN** el sistema debe presentar las tarjetas interactivas de Medellín, Cartagena, México y España con sus respectivas fotografías representativas y títulos legibles.

### Requirement: Filtrado de actividades por ciudad seleccionada
El sistema debe permitir al usuario seleccionar un destino específico para filtrar reactivamente el listado de actividades y tours que se muestran en pantalla.

#### Scenario: Filtrar actividades al hacer clic en un destino
- **GIVEN** que el usuario visualiza el catálogo de experiencias
- **WHEN** el usuario hace clic sobre la tarjeta de un destino (por ejemplo, "Cartagena")
- **THEN** el sistema debe actualizar el listado de actividades para mostrar únicamente aquellas pertenecientes a Cartagena (por ejemplo, Kayak en manglares o cuatrimoto en playa), destacando visualmente el destino activo.

#### Scenario: Restablecer filtro de destinos
- **GIVEN** que el usuario tiene un destino seleccionado
- **WHEN** el usuario pulsa la opción "Todos los destinos" o desmarca la ciudad activa
- **THEN** el sistema debe volver a mostrar la totalidad de actividades disponibles a nivel global.
