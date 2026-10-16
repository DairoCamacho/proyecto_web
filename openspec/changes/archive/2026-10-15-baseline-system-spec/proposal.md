# Proposal: Especificación Inicial del Sistema (Baseline) y Documentación de Hallazgos

## Why

La plataforma web "4 Aventuras Cocorná" opera actualmente como una Single Page Application (SPA) funcional en producción basada en React 19, gestionando la presentación y reserva de experiencias turísticas off-road y deportes extremos. Sin embargo, no cuenta con una especificación formal de requerimientos en OpenSpec que sirva como fuente única de verdad para el comportamiento esperado del sistema, validaciones comerciales y reglas del embudo de conversión a WhatsApp. 

Establecer esta línea base (Baseline) inicial permite formalizar el comportamiento actual del sistema, asegurar la coherencia funcional y documentar 6 hallazgos críticos de deuda técnica y arquitectura detectados en el código para abordarlos metódicamente en futuros cambios sin comprometer la operación actual.

## What Changes

- **Documentación del Baseline Actual**: Se formalizan las 6 capacidades duraderas del sistema mediante especificaciones BDD detalladas en español:
  - `tour-catalog`: Catálogo y páginas de detalle para tours de cuatrimotos (Nivel 1 al 4) y Buggy Melcocho.
  - `special-services`: Catálogo de deportes extremos (Rafting, Parapente, Paintball, Torrentismo) y servicios complementarios (Hotel, Día de Sol).
  - `booking-funnel`: Embudo de reserva multi-paso con cálculo de cotización en COP y generación de mensaje estructurado hacia WhatsApp (+573145034676).
  - `media-gallery`: Sistema de carrusel, galerías y lightbox para fotos y videos de rutas y actividades.
  - `promo-engine`: Motor de promociones y popup de descuento con temporizador regresivo persistente.
  - `theme-ui`: Sistema de diseño basado en shadcn/ui, paleta off-road (#FF5404), tipografías de adrenalina y soporte claro/oscuro.
- **Registro Formal de los 6 Hallazgos Técnicos**: Se documentan exhaustivamente los problemas y oportunidades identificados en el código para su resolución en cambios dedicados:
  1. *Lógica de Cross-Selling en mock.js*: Compatibilidad controlada por arrays de IDs que carecen de tipado o validación de integridad referencial.
  2. *Duplicación de Código en Modales*: ~70% de código duplicado entre `CustomPlanModal.jsx`, `ModalBuggy.jsx` y `ServiceReservationModal.jsx` (~2,600 líneas de código).
  3. *Importación Muerta de body-parser*: Inclusión accidental de una dependencia de backend Node.js (`body-parser`) en el frontend (`src/data/mock.js`).
  4. *Precios Almacenados como Cadenas de Texto*: Precios guardados como `"130.000"` o `"1'190.000"`, dependiendo de expresiones regulares para cálculos matemáticos.
  5. *Datos Marcadores de Posición (Placeholders Clonados)*: Descripciones, itinerarios e incluidos copiados de Cuatrimoto Nivel 1 en servicios de Hotel y Torrentismo.
  6. *Inconsistencia en Rutas Relativas de Medios*: Mezcla de prefijos `../img/...` y `img/...` con potencial de rotura de enlaces según la ruta de navegación.

## Capabilities

### New Capabilities
- `tour-catalog`: Catálogo general y vistas detalladas de rutas en cuatrimoto y buggy, incluyendo especificaciones técnicas, itinerarios, requisitos y galerías multimedia.
- `special-services`: Catálogo y vistas detalladas para deportes extremos y planes especiales, contemplando matriz de compatibilidad para combos cruzados.
- `booking-funnel`: Flujo de reserva interactivo por pasos (fecha, personas, vehículos, extras y resumen) con validaciones comerciales y derivación a WhatsApp.
- `media-gallery`: Visualizador multimedia con reproducción de video, imágenes optimizadas y modo pantalla completa (lightbox).
- `promo-engine`: Sistema de captación promocional con cuenta regresiva vinculada a localStorage y cierre a WhatsApp.
- `theme-ui`: Componentes base UI, alternancia de tema claro/oscuro y diseño responsivo enfocado en mobile-first.

### Modified Capabilities
<!-- No existen especificaciones previas en openspec/specs/, por lo que todas las capacidades son nuevas en este baseline. -->

## Impact

- **Código Afectado**: Ninguno en esta etapa de especificación (cambio 100% enfocado en planificación y documentación según el flujo OpenSpec).
- **Especificaciones**: Se crean las especificaciones maestras iniciales en `openspec/specs/` al momento de sincronizar y archivar este cambio.
- **Flujo de Trabajo Posterior**: Los 6 hallazgos documentados dispondrán de una referencia clara para generar propuestas (`openspec propose`) atómicas de refactorización y corrección de datos.
