# Design: Sincronización de Catálogo de Actividades y Combos desde Google Sheets

## Context

El catálogo de actividades y combos turísticos vivía históricamente en `src/data/mock.js` como arreglos estáticos de objetos en JavaScript. El proyecto es una Single Page Application (SPA) en React 19 empaquetada mediante Create React App y CRACO, con despliegue 100% estático. (Ver motivación completa en `proposal.md`).

## Goals / Non-Goals

**Goals:**
- Proveer al cliente una interfaz accesible en Google Sheets para modificar precios, títulos, duraciones, requerimientos e itinerarios tanto de actividades individuales (`Tours`) como de paquetes combinados (`Combos`).
- Permitir fijar tarifas manuales para parejas en moneda extranjera (`priceForCouplesUSD`, `priceForCouplesEUR`), manteniendo fallback por tasa de conversión si se omiten.
- Implementar un script local (`scripts/sync-catalog.js`) ejecutable vía `yarn sync:catalog` que descargue, valide y transforme los datos de ambas pestañas en estructuras estáticas listas para producción.
- Garantizar que los componentes existentes (`ToursSection`, `TourDetail`, `SpecialServicesSection`, `ServiceDetail`, modales de reserva y embudo a WhatsApp) sigan funcionando de forma idéntica sin romper tipos ni propiedades.
- Preservar la arquitectura 100% estática: cero peticiones a APIs externas en tiempo de ejecución (runtime) por parte de los visitantes de la web.
- Mantener copias locales de respaldo (`catalogo_actividades_template.csv` y `catalogo_combos_template.csv`) siempre sincronizadas para uso offline.

**Non-Goals:**
- No se implementa una base de datos dinámica en producción (PostgreSQL, MongoDB) ni backend en Node.js.
- No se habilita consulta a Google Sheets en tiempo real desde el navegador del usuario final (evita latencia, consumo de cuotas y caídas por fallos de red de terceros).

## Decisions

### 1. Método de Ingestión Multi-Pestaña: Exportación CSV Pública de Google Sheets
- **Decisión:** El script consultará el endpoint de exportación CSV público de Google Sheets dos veces, especificando la pestaña deseada:
  - Actividades: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Tours`
  - Combos: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/gviz/tq?tqx=out:csv&sheet=Combos`
- **Razón:** No requiere configurar proyectos en Google Cloud Console, ni API Keys, ni tokens OAuth. Ambas pestañas conviven en el mismo archivo compartido.

### 2. Formato de Columnas y Manejo de Precios Manuales

#### Hoja `Tours` (Actividades):
Columnas en orden estricto:
`id, destinationId, category, name, shortDescription, priceCOP, priceForCouplesCOP, priceUSD, priceForCouplesUSD, priceEUR, priceForCouplesEUR, individual, pareja, capacidad, duration, difficulty, image, features, fullDescription, included, itinerary, requirements, gallery`

#### Hoja `Combos` (Servicios Especiales / Paquetes):
Columnas en orden estricto:
`id, destinationId, category, name, name2, shortDescription, priceCOP, priceForCouplesCOP, priceUSD, priceForCouplesUSD, priceEUR, priceForCouplesEUR, individualPrice, individual, pareja, capacidad, duration, difficulty, image, fullDescription, toursPermitidos, servicePermitidos, features, included, itinerary, requirements, gallery`

#### Reglas de precios:
- `priceCOP`: Tarifa base o individual en COP (obligatoria).
- `priceForCouplesCOP`: Tarifa en pareja en COP (opcional).
- `priceUSD`: Tarifa individual en USD (opcional, fallback: `priceCOP / 3184`).
- `priceForCouplesUSD`: Tarifa en pareja en USD (opcional, manual; si está vacía: `priceForCouplesCOP / 3184`).
- `priceEUR`: Tarifa individual en EUR (opcional, fallback: `priceCOP / 3576`).
- `priceForCouplesEUR`: Tarifa en pareja en EUR (opcional, manual; si está vacía: `priceForCouplesCOP / 3576`).

#### Campos complejos:
- `toursPermitidos`: Arreglo numérico delimitado con `|` (ej. `2` o `2 | 4` -> `[2, 4]`).
- `servicePermitidos`: Arreglo de IDs de servicios vinculados delimitados con `|`.
- `features`, `included`, `itinerary`, `requirements`: cadenas delimitadas con `|` e iconos opcionales tras `:IconName`.
- `gallery`: Rutas o URLs delimitadas con `|`.

### 3. Validación de Datos con Zod
- **Decisión:** Dos esquemas Zod en `scripts/sync-catalog.js`:
  - `tourSchema`: Validación de actividades.
  - `comboSchema`: Validación de combos y paquetes con sus campos relacionales.
- **Razón:** Garantiza que cualquier error en filas de combos (como IDs inválidos en `toursPermitidos`) sea detectado inmediatamente antes de compilar.

### 4. Salida Generada e Integración con `src/data/mock.js`
- **Decisión:** El sincronizador escribirá:
  - `src/data/tours.generated.json` y `src/data/tours.generated.js`
  - `src/data/combos.generated.json` y `src/data/combos.generated.js`
  - `public/templates/catalogo_actividades_template.csv`
  - `public/templates/catalogo_combos_template.csv`
  En `src/data/mock.js`, los exports desacoplados consumen estos módulos:
  ```javascript
  import generatedTours from './tours.generated.js';
  import generatedCombos from './combos.generated.js';

  export const tours = generatedTours;
  export const specialServices = generatedCombos;
  ```
- **Razón:** Compatibilidad absoluta con Node 24 ESM, Webpack 5/CRACO y todos los componentes consumidores.

## Risks / Trade-offs

- **[Riesgo] El cliente nombra diferente la pestaña de combos:**
  → *Mitigación:* Si la pestaña `Combos` no responde o devuelve 404, el script emite una advertencia clara indicando que debe llamarse exactamente `Combos`.
- **[Riesgo] Fallo de conexión a Internet:**
  → *Mitigación:* Los módulos generados y las plantillas locales existen en el repositorio. Si no hay conexión, el proyecto continúa funcionando con los últimos datos estáticos.

## Migration Plan

1. Actualizar `scripts/sync-catalog.js` para soportar las 6 columnas de precios y la descarga de `Tours` y `Combos`.
2. Crear la plantilla local `public/templates/catalogo_combos_template.csv` con los combos actuales.
3. Generar `src/data/combos.generated.js` y `src/data/combos.generated.json`.
4. Conectar `src/data/mock.js` con `combos.generated.js`.
5. Validar con `yarn sync:catalog` y `npm run build`.
