# Spec Delta

## MODIFIED Requirements

### Requirement: Paleta corporativa off-road y tokens de color
El sistema debe estandarizar los tokens CSS globales en `src/index.css` y `tailwind.config.js` alrededor del color primario naranja característico `#FF5404` (`--orange-500: 255 84 4`) y tonos oscuros de alto contraste, proyectando en la cabecera y pie de página la identidad comercial de marca "4 Aventuras International".

#### Scenario: Aplicación consistente del color de marca
- **GIVEN** cualquier componente de la aplicación (botones, títulos, bordes activos, iconos)
- **WHEN** se estiliza utilizando clases de utilidad de Tailwind o variables HSL
- **THEN** los elementos de llamada a la acción primarios deben emplear las tonalidades de `--orange-500` / `#FF5404` con bordes y efectos de resplandor coherentes.

#### Scenario: Visualización del nombre de marca internacional
- **GIVEN** que el usuario carga la página principal o cualquier vista de detalle
- **WHEN** se renderiza la barra de navegación superior y el pie de página
- **THEN** el texto de marca corporativo debe mostrar claramente "4 AVENTURAS INTERNATIONAL", suprimiendo referencias exclusivas a Cocorná como título principal.

## ADDED Requirements

### Requirement: Sustitución de mapa local por selector interactivo de destinos
El layout principal de la aplicación (`App.js`) debe reemplazar la sección estática de mapa local de Cocorná (`LocationSection`) por la nueva sección interactiva de destinos ("Los mejores destinos").

#### Scenario: Navegación del layout principal sin mapa exclusivo de Cocorná
- **GIVEN** que el usuario recorre la página principal
- **WHEN** pasa por debajo de la sección Hero / Actividades destacadas
- **THEN** el usuario debe visualizar la galería interactiva de ciudades (Medellín, Cartagena, México y España) en lugar del mapa estático de Google Maps centrado en Cocorná.
