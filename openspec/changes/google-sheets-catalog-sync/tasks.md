# Tasks: Implementación de Sincronización de Catálogo desde Google Sheets

## 1. Configuración y Plantilla de Datos

- [x] 1.1 Crear la plantilla de referencia y documentación de columnas en `public/templates/catalogo_actividades_template.csv` con los datos base de Medellín, Cartagena, México y España, verificando que contenga los encabezados requeridos.
- [x] 1.2 Configurar las variables de entorno para el ID de Google Sheets y agregar el comando `"sync:catalog": "node scripts/sync-catalog.js"` en `package.json`, verificando su registro correcto.

## 2. Implementación del Script Sincronizador (`scripts/sync-catalog.js`)

- [x] 2.1 Implementar la rutina de descarga del CSV público de Google Sheets con manejo de timeouts y códigos HTTP no exitosos, verificando que reporte errores sin romper archivos previos.
- [x] 2.2 Implementar la validación de esquema con `zod` para cada fila (precios numéricos en COP y USD, destinos permitidos y cadenas requeridas), verificando que rechace filas inválidas con mensajes claros.
- [x] 2.3 Implementar los parsers de campos complejos (`features`, `included`, `itinerary`, `requirements`, `gallery`) con soporte de delimitadores `|` y mapeo de iconos de Lucide con respaldo por defecto.
- [x] 2.4 Implementar la escritura atómica del archivo `src/data/tours.generated.json` y la salida informativa en consola con el conteo de tours por destino.
- [x] 2.5 Actualizar el archivo local `public/templates/catalogo_actividades_template.csv` con el contenido CSV descargado de Google Sheets tras validar exitosamente los datos.
- [x] 2.6 Actualizar el parser y esquema de validación en `scripts/sync-catalog.js` para procesar `priceCOP`, `priceForCouplesCOP`, `priceUSD` y `priceEUR` (con alias de retrocompatibilidad `price` y `price2`).
- [x] 2.7 Regenerar la plantilla `public/templates/catalogo_actividades_template.csv` con los nuevos encabezados y el orden requerido.

## 3. Integración en el Frontend y Retrocompatibilidad

- [x] 3.1 Actualizar `src/data/mock.js` para importar y exportar `tours` desde `src/data/tours.generated.json`, verificando que la aplicación compile sin dependencias rotas.
- [x] 3.2 Comprobar que los componentes `ToursSection`, `TourDetail`, `DestinationsSection` y los modales `ModalBuggy` y `CustomPlanModal` sigan funcionando y mostrando los datos actualizados.

## 4. Documentación y Verificación Integral

- [x] 4.1 Documentar en `README.md` la guía de uso de Google Sheets para el cliente: formato de la hoja, cómo compartirla y cómo correr `yarn sync:catalog`.
- [x] 4.2 Ejecutar `yarn build` para certificar la compilación sin errores y validar la integridad del bundle estático.

## Workflow follow-up

- Verificar la sincronización ejecutando `yarn sync:catalog` contra una hoja de prueba real o local.
- Archivar el cambio en OpenSpec una vez completadas y validadas todas las tareas.
