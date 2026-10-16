# Design: Arquitectura del Baseline y Análisis de los 6 Hallazgos Técnicos

## Context

Ver `proposal.md` para la motivación general del baseline.
El sistema actual es una SPA en React 19 estructurada sobre `react-router-dom` v7, CRACO, Tailwind CSS v3 y primitivos de shadcn/ui. El estado de negocio reside íntegramente en memoria en `src/data/mock.js`, sin base de datos ni backend activo en producción, y el cierre comercial se canaliza exclusivamente mediante la generación de mensajes preformateados enviados a WhatsApp (+573145034676).

## Goals / Non-Goals

**Goals:**
- Mapear fielmente la arquitectura actual del sistema y el flujo de datos sin alterar código funcional en esta etapa.
- Documentar en detalle los 6 hallazgos técnicos detectados durante la exploración, aportando el análisis técnico de causa raíz, impacto y estrategia de solución recomendada para cada uno.
- Establecer una hoja de ruta ordenada para que los 6 hallazgos puedan abordarse como cambios atómicos independientes en el workflow de OpenSpec.

**Non-Goals:**
- No se refactorizará código fuente ni se modificarán componentes de React en este cambio.
- No se alterará la estructura de `mock.js` ni se eliminarán dependencias en este momento.
- No se integrará pasarela de pagos ni backend en este baseline.

---

## Technical Deep-Dive: Los 6 Hallazgos Técnicos

### 1. Lógica de Cross-Selling en `mock.js`
- **Diagnóstico**: En `src/data/mock.js`, cada servicio especial define compatibilidades mediante arreglos numéricos planos (`toursPermitidos: [1,2,3]` y `servicePermitidos: [2,3,4,5]`).
- **Problema**: Esta relación es frágil. Si un tour cambia de ID o se elimina, no hay validación de integridad referencial. Además, la lógica de validación se replica manualmente en los modales para filtrar qué cards mostrar.
- **Estrategia Futura**: Migrar a identificadores semánticos en formato kebab-case o centralizar un helper `isServiceCompatible(serviceId, tourId)` con tipos y validaciones unitarias.

### 2. Duplicación Masiva en Modales de Reserva
- **Diagnóstico**: Existen tres modales independientes:
  - `CustomPlanModal.jsx` (886 líneas): enfocado en cuatrimotos individuales y de pareja.
  - `ModalBuggy.jsx` (800 líneas): enfocado en buggys de 4 puestos.
  - `ServiceReservationModal.jsx` (932 líneas): enfocado en servicios especiales con tour base opcional.
  Totalizan más de 2,600 líneas de código con ~70% de código duplicado.
- **Problema**: El calendario mensual, la selección de adultos/niños, la captura de edades de menores, la selección de servicios adicionales, el cálculo de totales y la construcción del mensaje de WhatsApp están repetidos con ligeras variaciones de CSS y lógica. Cualquier cambio en la política de reserva exige tocar los tres archivos manualmente.
- **Estrategia Futura**: Diseñar un componente modular unificado `BookingModal` o un custom hook `useBookingFlow()` que extraiga el estado (paso actual, fecha, pasajeros, extras) y descomponga la interfaz en subcomponentes atómicos (`StepDate`, `StepPeople`, `StepVehicles`, `StepExtras`, `StepSummary`).

### 3. Importación Muerta de `body-parser` en `src/data/mock.js`
- **Diagnóstico**: En la línea 3 de `src/data/mock.js` se encuentra:
  ```javascript
  import { text } from "body-parser";
  ```
- **Problema**: `body-parser` es un middleware de Node.js/Express para parsear cuerpos de peticiones HTTP en servidores. No tiene ningún propósito ni uso en un archivo estático de datos de frontend en React. Aunque Webpack o Craco puedan ignorarlo o resolverlo pasivamente, introduce ruido, confusión y riesgo de errores en compilación o tests.
- **Estrategia Futura**: Eliminación directa de la línea en un cambio atómico de limpieza.

### 4. Formato de Precios como Cadenas de Texto
- **Diagnóstico**: En `mock.js`, los precios se guardan como cadenas formateadas:
  ```javascript
  price: "130.000",
  price2: "167.000",
  price: "1'190.000 " // Nótese la comilla y espacio al final
  ```
  Para calcular subtotales, los modales ejecutan repetidamente:
  ```javascript
  const individualPrice = parseFloat(tour.price.replace(/[^0-9]/g, ''));
  ```
- **Problema**: Operación computacionalmente redundante, propensa a errores cuando existen caracteres inesperados (como apóstrofes o decimales implícitos) y difícil de tipar o validar en lógica de descuentos o promociones.
- **Estrategia Futura**: Estandarizar todos los precios en `mock.js` como números enteros en COP (`price: 130000, couplePrice: 167000`) y utilizar una única función utilitaria `formatCOP(value)` basada en `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' })`.

### 5. Contenido Clonado (Placeholders) en Hotel y Torrentismo
- **Diagnóstico**: En `src/data/mock.js`, los servicios `Hotel campestre` (id: 5) y `Torrentismo` (id: 6) tienen descripciones e itinerarios copiados literalmente del tour de cuatrimotos:
  - Preguntan "¿Primera vez en una cuatrimoto?" en lugar de describir el hospedaje o la bajada por cascadas.
  - El itinerario incluye "Cuatrimoto 200cc automática", "Casco certificado DOT" e "Inicio de ruta en cuatrimoto".
- **Problema**: Deterioro de la experiencia de usuario y pérdida de credibilidad cuando un turista consulta los detalles de hospedaje o torrentismo y lee especificaciones de cuatrimotos.
- **Estrategia Futura**: Redactar los itinerarios, incluidos y descripciones reales correspondientes a hotelería campestre y torrentismo en Cocorná, sincronizando las tarjetas y modales.

### 6. Inconsistencia en Rutas Relativas de Medios
- **Diagnóstico**: Los arreglos de imágenes y portadas mezclan estilos de ruta:
  - `../img/paintball/portada.jpg` (ruta con escape relativo)
  - `img/rafting/3.jpg` (ruta sin barra inicial ni escape)
  - `/img/logo.jpg` (ruta absoluta a public)
- **Problema**: Dependiendo de la profundidad de la URL (`/` vs `/tour/1` vs `/servicio/3`), las rutas relativas no precedidas de `/` pueden resolverse de forma incorrecta y generar enlaces de imágenes rotas (404) al navegar directamente o refrescar vistas hijas.
- **Estrategia Futura**: Normalizar todas las rutas de assets locales para que comiencen con la raíz absoluta `/img/...` o se gestionen mediante imports de Webpack en `src/assets/`.

---

## Decisions

### Decisión 1: Formalizar Baseline sin tocar código
- **Elección**: Separar la captura de especificaciones maestras de cualquier modificación de código.
- **Alternativa Descartada**: Intentar corregir los 6 hallazgos al mismo tiempo que se documentan las specs.
- **Razón**: Mezclar la especificación inicial con refactorizaciones genera cambios gigantescos e inestables. OpenSpec promueve cambios pequeños, atómicos y verificables.

### Decisión 2: Estructura de 6 Capacidades Cohesivas
- **Elección**: Crear 6 capacidades modulares (`tour-catalog`, `special-services`, `booking-funnel`, `media-gallery`, `promo-engine`, `theme-ui`).
- **Alternativa Descartada**: Una única capacidad monolítica `web-app`.
- **Razón**: Permite evolucionar el embudo de reserva, el catálogo o las promociones independientemente a lo largo del ciclo de vida del proyecto.

---

## Risks / Trade-offs

- **[Riesgo: Divergencia entre spec y código durante futuras refactorizaciones]** → Mitigación: Cada cambio futuro que aborde uno de los 6 hallazgos deberá actualizar su correspondiente delta spec y sincronizarlo contra las especificaciones maestras.
- **[Riesgo: Especificación de comportamiento inconsistente en placeholders (Hallazgo 5)]** → Mitigación: Se especificó la capacidad a nivel estructural reconociendo el texto actual como provisional, de modo que el cambio futuro actualice la spec de requerimientos con el contenido definitivo.

---

## Roadmap de Atención para los 6 Hallazgos (Matriz de Ejecución)

Para resolver los hallazgos de forma metódica, atómica y segura sin comprometer la estabilidad de producción, se establece la siguiente matriz de priorización y orden de ejecución:

| Fase / Orden | Cambio Sugerido (OpenSpec) | Hallazgo Asociado | Impacto & Razón de Precedencia |
|---|---|---|---|
| **1 (Inmediato)** | `cleanup-unused-imports` | Hallazgo 3: `body-parser` en `mock.js` | Cambio de bajo riesgo, elimina advertencias y confusión en frontend. |
| **2 (Inmediato)** | `fix-image-paths` | Hallazgo 6: Rutas relativas inconsistentes | Asegura que todos los assets resuelvan a `/img/...` evitando 404 al navegar rutas anidadas. |
| **3 (Rápido)** | `fix-mock-content-placeholders` | Hallazgo 5: Textos clonados en Hotel y Torrentismo | Corrige la experiencia del turista con textos e itinerarios verídicos para Cocorná. |
| **4 (Medio)** | `normalize-prices-cop` | Hallazgo 4: Formato de precios como enteros numéricos | Elimina regex repetitivas y estandariza `formatCOP()`, preparando la base para los modales. |
| **5 (Estructural)** | `refactor-booking-modals` | Hallazgo 2: Duplicación en modales (~2,600 líneas) | Unifica `CustomPlanModal`, `ModalBuggy` y `ServiceReservationModal` consumiendo los precios limpios de la fase 4. |
| **6 (Estructural)** | `refactor-cross-selling-matrix` | Hallazgo 1: Matriz de compatibilidad en `mock.js` | Implementa identificadores semánticos y helper reutilizable para validación de combos cruzados. |

