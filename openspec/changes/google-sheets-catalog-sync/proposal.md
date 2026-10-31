# Proposal: Sincronización del Catálogo de Actividades desde Google Sheets

## Why

Actualmente, las actualizaciones de actividades, precios, duraciones, requerimientos e itinerarios por ciudad en Cocorná y demás destinos turísticos requieren edición manual directa sobre el archivo `src/data/mock.js` (un archivo monolítico de más de 950 líneas en JavaScript). Esta gestión es lenta, propensa a errores de sintaxis y requiere la intervención constante de un desarrollador para modificaciones operativas que el cliente define con frecuencia. Se requiere un mecanismo ágil y no técnico mediante el cual el cliente gestione su oferta en una hoja de cálculo estructurada en Google Sheets, y un proceso automatizado sincronice y valide estos datos en tiempo de compilación local, preservando al 100% la arquitectura estática, la velocidad y la seguridad de la aplicación.

## What Changes

- **Integración de Google Sheets como fuente de datos operativa**: Creación de una plantilla estandarizada en Google Sheets accesible para el cliente (con pestañas/columnas definidas para metadatos del tour, itinerarios, incluidos, requisitos e imágenes).
- **Script de sincronización y transformación local (`scripts/sync-catalog.js`)**: Nuevo script ejecutable mediante `yarn sync:catalog` que descarga la información de la hoja (vía exportación CSV pública o endpoint estructurado), valida la integridad de tipos (precios numéricos, identificadores válidos, destinos existentes) y genera/actualiza los datos estáticos locales en `src/data/`.
- **Preservación del contrato de datos de `mock.js`**: Los datos sincronizados mantendrán estricta compatibilidad con los componentes actuales (`ToursSection`, `TourDetail`, `DestinationsSection`, `ModalBuggy`, `CustomPlanModal` y embudo a WhatsApp).
- **Comandos y tooling en `package.json`**: Incorporación de los scripts `yarn sync:catalog` y pre-build hook opcional para asegurar datos frescos al compilar producción.
- **Estandarización y claridad en columnas de precios**: Renombrado de `price` a `priceCOP`, de `price2` a `priceForCouplesCOP`, y adición de la columna `priceEUR` para tarifas fijas en Euros, organizadas en la secuencia: `priceCOP, priceForCouplesCOP, priceUSD, priceEUR`.
- **Actualización automática del respaldo local (`catalogo_actividades_template.csv`)**: Cada sincronización exitosa desde Google Sheets actualiza automáticamente la plantilla local de respaldo en `public/templates/`, manteniendo sincronizados los datos para su consulta offline.
- **Documentación de uso para el cliente y desarrollador**: Guía en el repositorio con el enlace a la plantilla, formato de campos y procedimiento de sincronización.

## Capabilities

### New Capabilities
- `catalog-sync`: Gestión del pipeline de ingestión, validación, mapeo de iconos de Lucide, estructuración de itinerarios/incluidos y transformación de datos tabulares remotos de Google Sheets a estructuras estáticas locales listas para producción.

### Modified Capabilities
- `tour-catalog`: Modificación de la especificación para admitir la carga dinámica/estática del catálogo de actividades a partir de la fuente de datos sincronizada, garantizando que los filtros por destino, categorías, resolución de iconos, modales especializados (`ModalBuggy`) y reservas hacia WhatsApp sigan funcionando sin interrupciones.

## Impact

- **Código afectado**:
  - `package.json`: adición de dependencias ligeras para consulta HTTP/parseo CSV si son requeridas, y nuevo script `sync:catalog`.
  - `src/data/mock.js` (o nuevo `src/data/tours.json` / `src/data/activities.json` importado por `mock.js`): se desacopla la definición estática manual para nutrirse de la salida del sincronizador.
  - Componentes consumidores (`src/components/ToursSection.jsx`, `src/components/TourDetail.jsx`, `src/components/DestinationsSection.jsx`): consumen los datos validados manteniendo intactos sus props y contratos.
- **APIs / Sistemas externos**:
  - Google Sheets (vía Google Drive / exportación web pública en CSV o API de hojas de cálculo). No se requiere backend intermedio.
- **Flujos de reserva a WhatsApp**:
  - Sin impacto negativo; los campos de precio, nombre y destino se preservan para que los mensajes de WhatsApp generen cotizaciones idénticas.
