# Reglas y Convenciones del Proyecto para Agentes de IA (AGENTS.md)

Este repositorio sigue directrices estrictas de desarrollo y control de versiones que cualquier agente de IA (Antigravity, OpenSpec, o asistentes automatizados) debe cumplir obligatoriamente.

---

## 1. Política de Ramas Git (Regla Fundamental)

> [!IMPORTANT]
> **ESTÁ ESTRICTAMENTE PROHIBIDO REALIZAR CAMBIOS DIRECTAMENTE EN LA RAMA `main`.**

1. **Creación de Rama de Trabajo:**
   - Antes de modificar cualquier archivo de código o iniciar una tarea, verificar la rama actual (`git branch --show-current`).
   - Si se encuentra en `main`, crear inmediatamente y cambiar a una rama de trabajo descriptiva:
     ```bash
     git checkout -b feature/<nombre-del-cambio>
     # o fix/<nombre-del-bug>
     ```

2. **Desarrollo y Verificación Aislada:**
   - Todas las ediciones de código, refactorizaciones, estilos y documentación deben commitearse en la rama de trabajo creada.
   - Ejecutar la verificación de compilación (`yarn build`) y pruebas en la rama de trabajo antes de considerar el trabajo terminado.

3. **Merge a `main` al Finalizar:**
   - Únicamente cuando todas las tareas estén completadas, probadas y validadas sin errores, se procede a integrar los cambios a `main`:
     ```bash
     git checkout main
     git merge feature/<nombre-del-cambio>
     ```

---

## 2. Stack Tecnológico y Comandos

- **Runtime & Framework:** React 19 (^19.0.0), React Router DOM v7 (^7.5.1).
- **Bundler:** Create React App con `@craco/craco` (^7.1.0).
- **Gestor de Paquetes:** `yarn` (yarn@1.22.22). Usar `yarn` (o `npx --yes yarn`) para instalar dependencias, ejecutar y compilar (`yarn start`, `yarn build`, `yarn test`).
- **Estilos:** Tailwind CSS v3 con variables CSS en `src/index.css`.
- **Componentes UI:** shadcn/ui en JSX (`src/components/ui/`).
- **Rutas y Alias:** Usar siempre el alias `@/...` configurado en `craco.config.js` y `jsconfig.json`.

---

## 3. Metodología OpenSpec

- Toda nueva funcionalidad o cambio de arquitectura debe seguir el flujo OpenSpec:
  1. `openspec propose` (Exploración, propuesta, especificaciones delta, diseño y tareas).
  2. `openspec apply` (Implementación tarea por tarea en la rama `feature/*`).
  3. `openspec archive` (Sincronización a especificaciones base duraderas y merge a `main`).
- Idioma de especificaciones y copys de usuario: **Español**.
- Términos técnicos de código: **Inglés** o convención existente.
