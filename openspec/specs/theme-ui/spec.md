# theme-ui Specification

## Purpose
Proveer el sistema de diseño visual corporativo, tokens de estilos Tailwind, animaciones de alto impacto, compatibilidad con temas claro/oscuro y componentes base accesibles basados en primitivos de Radix UI / shadcn/ui.

## Requirements

### Requirement: Paleta corporativa off-road y tokens de color
El sistema debe estandarizar los tokens CSS globales en `src/index.css` y `tailwind.config.js` alrededor del color primario naranja característico `#FF5404` (`--orange-500: 255 84 4`) y tonos oscuros de alto contraste.

#### Scenario: Aplicación consistente del color de marca
- **GIVEN** cualquier componente de la aplicación (botones, títulos, bordes activos, iconos)
- **WHEN** se estiliza utilizando clases de utilidad de Tailwind o variables HSL
- **THEN** los elementos de llamada a la acción primarios deben emplear las tonalidades de `--orange-500` / `#FF5404` con bordes y efectos de resplandor coherentes.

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
