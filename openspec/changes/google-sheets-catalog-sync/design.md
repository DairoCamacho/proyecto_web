# Design: Sincronización de Catálogo desde Google Sheets

## Context

El catálogo de actividades y tours turísticos vive actualmente en `src/data/mock.js` como un arreglo estático de objetos en JavaScript. El proyecto es una Single Page Application (SPA) en React 19 empaquetada mediante Create React App y CRACO, con despliegue 100% estático. (Ver motivación completa en `proposal.md`).

## Goals / Non-Goals

**Goals:**
- Proveer al cliente una interfaz accesible y no técnica (Google Sheets) para modificar precios, títulos, duraciones, requerimientos e itinerarios.
- Implementar un script local (`scripts/sync-catalog.js`) ejecutable vía `yarn sync:catalog` que descargue, valide y transforme los datos de la hoja en estructuras estáticas listas para el proyecto.
- Garantizar que los componentes existentes (`ToursSection`, `TourDetail`, modales de reserva y embudo a WhatsApp) sigan funcionando de forma idéntica sin romper tipos ni propiedades.
- Preservar la arquitectura 100% estática: cero peticiones a APIs externas en tiempo de ejecución (runtime) por parte de los visitantes de la web.

**Non-Goals:**
- No se implementa una base de datos dinámica en producción (PostgreSQL, MongoDB) ni backend en Node.js.
- No se habilita consulta a Google Sheets en tiempo real desde el navegador del usuario final (evita latencia, consumo de cuotas y caídas por fallos de red de terceros).
- No se modifica el flujo de servicios especiales (`specialServices`, Hotel, etc.), manteniéndose enfocado en el catálogo de actividades y tours por ciudad.

## Decisions

### 1. Método de Ingestión: Exportación CSV Pública de Google Sheets
- **Decisión:** El script consultará el endpoint de exportación CSV público de Google Sheets (`https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet={SHEET_NAME}`).
- **Razón:** No requiere configurar proyectos en Google Cloud Console, ni claves de API (API Keys), ni tokens OAuth que expiren. El cliente únicamente debe compartir la hoja como lectura con enlace o publicarla en la web.
- **Alternativas consideradas:**
  - *Google Sheets API v4:* Requiere credenciales de Service Account JSON, configuración de Google Cloud y manejo de cuotas complejas innecesarias para una consulta local de build.

### 2. Formato de Columnas y Manejo de Datos Anidados
- **Decisión:** Cada fila representará un tour con encabezados estandarizados y orden estricto de precios:
  `id, destinationId, category, name, shortDescription, priceCOP, priceForCouplesCOP, priceUSD, priceEUR, individual, pareja, capacidad, duration, difficulty, image, features, fullDescription, included, itinerary, requirements, gallery`
  - `priceCOP`: Tarifa base o individual en pesos colombianos (obligatoria).
  - `priceForCouplesCOP`: Tarifa en pareja o compartida en pesos colombianos (opcional).
  - `priceUSD`: Tarifa en dólares USD (opcional, número).
  - `priceEUR`: Tarifa en euros EUR (opcional, número).
  Los campos complejos se formatearán con delimitadores estándar:
  - `features`: `Terrenos variados:Mountain | Rutas panorámicas:Eye | 2 charcos:Droplets`
  - `included`: `Fiambre tradicional:Sandwich | Cuatrimoto 200cc:Bike | Casco DOT:HardHat`
  - `itinerary`: `1:Bienvenida y preparación:Registro y firma de documentos | 2:Off-road:Al primer Charco Las Arenosas`
  - `requirements`: `+8 años:CreditCard | Ropa cómoda:Shirt | Sobriedad:WineOff`
  - `gallery`: `../img/nivel 2/1.webp | ../img/nivel 2/2.webp | ../img/nivel 2/3.webp`
- **Mapeo de iconos:** Si el cliente omite el `:IconName` (ej. simplemente escribe `Fiambre tradicional`), el script asignará automáticamente un icono contextual predeterminado (ej. `CheckCircle2` o regla de palabras clave).
- **Retrocompatibilidad en salida:** El script genera las propiedades normalizadas (`priceCOP`, `priceForCouplesCOP`, `priceUSD`, `priceEUR`) y además inyecta los alias `price: priceCOP` y `price2: priceForCouplesCOP` para que ningún componente JSX deba ser modificado.

### 3. Validación de Datos con Zod
- **Decisión:** Usar `zod` (que ya está instalado como dependencia en `package.json`) dentro de `scripts/sync-catalog.js` para validar el esquema de cada tour antes de generar los archivos finales.
- **Razón:** Si el cliente deja un precio vacío, introduce un texto no numérico o escribe mal el destino (`medelin` en lugar de `medellin`), el script detiene la sincronización e imprime exactamente la fila y el campo con error.

### 4. Salida Generada e Integración con `src/data/mock.js`
- **Decisión:** El sincronizador escribirá `src/data/tours.generated.json`. En `src/data/mock.js`, el export de `tours` consumirá este archivo:
  ```javascript
  import generatedTours from './tours.generated.json';
  export const tours = generatedTours;
  ```
- **Razón:** Mantiene 100% de compatibilidad con todos los componentes que importan `{ tours } from '@/data/mock'` sin necesidad de refactorizar múltiples archivos JSX. Además, tras validar y descargar exitosamente el CSV desde Google Sheets, el script sobrescribe `public/templates/catalogo_actividades_template.csv` para garantizar que la copia local de respaldo siempre permanezca sincronizada con la nube para su uso offline.

### 5. Configuración y Parámetros
- **Decisión:** El ID de la hoja se definirá en una variable en `.env` (`REACT_APP_GOOGLE_SHEET_ID` o `CATALOG_SHEET_ID`) con un valor predeterminado de respaldo en el script o un archivo de configuración `scripts/config.js`.

## Risks / Trade-offs

- **[Riesgo] El cliente altera el nombre de las columnas en Google Sheets:**
  → *Mitigación:* El script validará que los encabezados obligatorios existan. Si falta una columna crítica, se abortará el proceso con un mensaje de alerta guiando al usuario.
- **[Riesgo] El cliente escribe iconos inexistentes en Lucide:**
  → *Mitigación:* Si el icono especificado no pertenece a la lista de iconos soportados por `iconMap`, se asignará automáticamente un icono genérico seguro (`Sparkles` o `CheckCircle2`).
- **[Riesgo] Fallo de conexión a Internet al sincronizar:**
  → *Mitigación:* El archivo previo `src/data/tours.generated.json` se mantiene en el repositorio Git. Si la sincronización falla, el proyecto continúa compilando con la última versión exitosa.

## Migration Plan

1. Crear la plantilla modelo en Google Sheets importando `public/templates/catalogo_actividades_template.csv` con las actividades actuales de Medellín, Cartagena, México y España.
2. Implementar `scripts/sync-catalog.js` y agregar el script `yarn sync:catalog` en `package.json`.
3. Ejecutar la sincronización inicial para crear `src/data/tours.generated.json` a partir del sheet o los datos existentes.
4. Conectar `src/data/mock.js` con `tours.generated.json`.
5. Probar la navegación, filtros y apertura de modales (`ModalBuggy`, `CustomPlanModal`).
6. Si se requiere rollback, basta con restaurar la definición de `tours` en `mock.js` desde el historial de Git.
