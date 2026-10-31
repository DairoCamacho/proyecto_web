# Proposal: Sincronización del Catálogo de Actividades y Combos desde Google Sheets

## Why

Actualmente, las actualizaciones de actividades, combos turísticos, precios, duraciones, requerimientos e itinerarios por ciudad en Medellín y demás destinos turísticos requerían edición manual directa sobre el archivo `src/data/mock.js` (un archivo monolítico de JavaScript). Esta gestión es lenta, propensa a errores de sintaxis y requiere la intervención constante de un desarrollador para modificaciones operativas que el cliente define con frecuencia. Se requiere un mecanismo ágil y no técnico mediante el cual el cliente gestione su oferta en una hoja de cálculo estructurada en Google Sheets (pestañas `Tours` y `Combos`), y un proceso automatizado sincronice y valide estos datos en tiempo de compilación local, preservando al 100% la arquitectura estática, la velocidad y la seguridad de la aplicación.

## What Changes

- **Integración de Google Sheets multi-pestaña como fuente de datos operativa**: Conexión a la hoja de Google Sheets pública accesible para el cliente con dos pestañas principales:
  1. `Tours`: Catálogo de actividades individuales y grupales por destino.
  2. `Combos`: Paquetes y servicios especiales combinados (ej. Plan Día de Sol + Cuatrimotos).
- **Script de sincronización y transformación local (`scripts/sync-catalog.js`)**: Script ejecutable mediante `yarn sync:catalog` o `npm run sync:catalog` que descarga la información de ambas pestañas, valida la integridad de tipos con Zod y genera los módulos estáticos en `src/data/`.
- **Estandarización completa de columnas de precios (6 columnas)**:
  - En `Tours` y `Combos`: `priceCOP, priceForCouplesCOP, priceUSD, priceForCouplesUSD, priceEUR, priceForCouplesEUR`.
  - Permite definir tarifas manuales fijas para parejas tanto en USD como en EUR (`priceForCouplesUSD`, `priceForCouplesEUR`), con cálculo por tasa de cambio como respaldo si se dejan vacías.
- **Preservación del contrato de datos de `mock.js`**: Los datos sincronizados alimentan tanto `tours` como `specialServices` manteniendo estricta compatibilidad con todos los componentes (`ToursSection`, `TourDetail`, `SpecialServicesSection`, `ServiceDetail`, `ModalBuggy`, `CustomPlanModal`, `ServiceReservationModal` y embudo a WhatsApp).
- **Actualización automática de plantillas locales de respaldo**: Cada sincronización exitosa actualiza automáticamente tanto `public/templates/catalogo_actividades_template.csv` como `public/templates/catalogo_combos_template.csv`, manteniendo actualizados los datos para desarrollo offline o contingencia.
- **Comandos y tooling en `package.json`**: Mantenimiento del script `"sync:catalog": "node scripts/sync-catalog.js"`.
- **Documentación de uso para el cliente y desarrollador**: Guía en `README.md` con el formato de columnas de ambas hojas, cómo activar/desactivar registros y procedimiento de sincronización.

## Capabilities

### New Capabilities
- `catalog-sync`: Pipeline de ingestión, validación, mapeo de iconos de Lucide, estructuración de itinerarios/incluidos, relaciones de combos (`toursPermitidos`) y transformación de datos tabulares remotos de Google Sheets a estructuras estáticas locales listas para producción.

### Modified Capabilities
- `tour-catalog`: Carga desacoplada y estática del catálogo de actividades a partir de la fuente sincronizada (`tours.generated.js`), preservando filtros, modales y reservas.
- `special-services`: Carga desacoplada y estática de combos y servicios especiales a partir de la fuente sincronizada (`combos.generated.js`), permitiendo al cliente dar de alta o editar combos con sus rutas permitidas y detalles completos.

## Impact

- **Código afectado**:
  - `scripts/sync-catalog.js`: Ingestión de pestañas `Tours` y `Combos`, esquemas Zod ampliados y generación de archivos JSON/JS.
  - `public/templates/catalogo_actividades_template.csv` y `public/templates/catalogo_combos_template.csv`: Plantillas locales de respaldo.
  - `src/data/tours.generated.json`, `src/data/tours.generated.js`.
  - `src/data/combos.generated.json`, `src/data/combos.generated.js`.
  - `src/data/mock.js`: Desacopla `tours` y `specialServices` importando las fuentes generadas.
  - Componentes consumidores (`ToursSection`, `SpecialServicesSection`, modales de reserva): Consumen los datos sincronizados sin alterar sus props.
- **APIs / Sistemas externos**:
  - Google Sheets (vía exportación pública CSV por pestaña `/gviz/tq?tqx=out:csv&sheet=...`). Sin backend intermediario.
- **Flujos de reserva a WhatsApp**:
  - Sin impacto negativo; las claves, identificadores y precios se preservan íntegramente.
