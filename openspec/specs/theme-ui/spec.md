# theme-ui Specification

## Purpose
Proveer el sistema de diseño visual corporativo, tokens de estilos Tailwind, animaciones de alto impacto, compatibilidad con temas claro/oscuro y componentes base accesibles basados en primitivos de Radix UI / shadcn/ui.

## Requirements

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

### Requirement: Sustitución de mapa local por selector interactivo de destinos
El layout principal de la aplicación (`App.js`) debe reemplazar la sección estática de mapa local de Cocorná (`LocationSection`) por la nueva sección interactiva de destinos ("Los mejores destinos").

#### Scenario: Navegación del layout principal sin mapa exclusivo de Cocorná
- **GIVEN** que el usuario recorre la página principal
- **WHEN** pasa por debajo de la sección Hero / Actividades destacadas
- **THEN** el usuario debe visualizar la galería interactiva de ciudades (Medellín, Cartagena, México y España) en lugar del mapa estático de Google Maps centrado en Cocorná.

### Requirement: Soporte para modo claro y modo oscuro
La aplicación debe implementar un proveedor de contexto de tema (`ThemeProvider.jsx`) basado en `next-themes` que permita alternar libremente entre esquema claro y oscuro.

#### Scenario: Alternancia de tema por el usuario
- **GIVEN** que el usuario hace clic en el botón de alternancia de tema (icono Sol/Luna) en la barra de navegación
- **WHEN** se dispara la función `toggleTheme()`
- **THEN** la clase `dark` debe aplicarse o removerse de la etiqueta raíz `<html>` o `<body>`, adaptando los tokens de fondo (`--background`), tarjetas (`--card`) y texto (`--foreground`) de forma instantánea y persistiendo la preferencia en `localStorage`.

### Requirement: Diseño adaptativo orientado a dispositivos móviles (Mobile-First)
Todos los componentes de la interfaz, en especial las barras de navegación, modales y tarjetas de servicios, deben estar optimizados para interacción táctil en pantallas de smartphones.

#### Scenario: Navegación móvil y accesibilidad táctil
- **GIVEN** que el usuario accede desde un dispositivo con ancho de pantalla menor a 768px
- **WHEN** interactúa con el menú superior o los modales de reserva
- **THEN** la barra de navegación debe desplegar un menú lateral (drawer/sheet) optimizado, los botones deben contar con áreas de toque mínimas de 44x44px y los modales deben ajustar su disposición verticalmente con scroll fluido para evitar desbordamientos horizontales.

### Requirement: Esquema de colores distintivo interactivo por destino
El sistema DEBE (SHALL) dotar a las tarjetas de destinos y de actividades de comportamiento dinámico en estado hover mediante variables CSS, adaptando bordes, títulos y sombras al color temático de cada ciudad.

#### Scenario: Hover sobre tarjeta de experiencia o destino
- **GIVEN** que el usuario pasa el cursor sobre una tarjeta de destino o de tour asociada a una ciudad
- **WHEN** se activa el estado `:hover`
- **THEN** el borde de la tarjeta y el título deben transicionar al color distintivo de la ciudad (Medellín amarillo `#F4B01D`, Cartagena azul rey `#4169E1`, México verde `#10B981`, España rojo `#E52922`) con un resplandor luminoso suave (`box-shadow`) correspondiente.
