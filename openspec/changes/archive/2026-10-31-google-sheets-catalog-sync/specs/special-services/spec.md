# special-services Specification Delta

## MODIFIED Requirements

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

### Requirement: Matriz de compatibilidad para combos cruzados
El sistema DEBE (SHALL) resolver la lista de rutas vinculadas permitidas para cada combo a través de la propiedad `toursPermitidos` provista por la fuente de datos sincronizada, guiando la selección en el embudo de reserva para dicho servicio.

#### Scenario: Selección de servicios complementarios permitidos
- **GIVEN** que un usuario está configurando un combo en `ServiceReservationModal`
- **WHEN** el usuario avanza hasta la selección de ruta de cuatrimotos
- **THEN** las únicas rutas disponibles para selección deben corresponder a los identificadores listados en `toursPermitidos` de ese combo, configurando automáticamente el flujo de personas y motos para las opciones admitidas.
