# Tasks: Establecimiento del Baseline Inicial y Verificación de Hallazgos

## 1. Consolidación y Verificación de Especificaciones del Baseline

- [x] 1.1 Validar que las 6 especificaciones delta (`tour-catalog`, `special-services`, `booking-funnel`, `media-gallery`, `promo-engine`, `theme-ui`) reflejen fielmente el comportamiento en código y los escenarios BDD verificando contra `src/App.js`, `src/components/` y `src/data/mock.js`.
- [x] 1.2 Contrastar formalmente cada uno de los 6 hallazgos descritos en `design.md` frente al código fuente real, confirmando líneas de impacto (import de body-parser, regex de precios, duplicación de modales, inconsistencia de rutas de imágenes y placeholders en Hotel/Torrentismo).

## 2. Validación de Compilación y Salud del Proyecto

- [x] 2.1 Ejecutar `yarn build` para comprobar que la compilación con CRACO y Webpack 5 se complete con éxito sin advertencias críticas de módulos o dependencias.
- [x] 2.2 Ejecutar `openspec validate baseline-system-spec` para comprobar que la estructura del cambio cumpla con todas las reglas del esquema `spec-driven`.

## 3. Matriz de Priorización de los 6 Hallazgos para Cambios Futuros

- [x] 3.1 Documentar la matriz de orden de ejecución recomendada para abordar los 6 hallazgos en cambios atómicos individuales (Limpieza de `body-parser` → Normalización de rutas de imágenes → Corrección de contenido en `mock.js` → Modelo numérico de precios → Unificación de modales de reserva → Refactorización de cross-selling).

## Workflow follow-up

- Una vez revisadas y aprobadas las tareas, sincronizar las especificaciones a la carpeta principal `openspec/specs/`.
- Archivar este cambio con `/opsx-archive` para establecer la línea base formal permanente del repositorio.
