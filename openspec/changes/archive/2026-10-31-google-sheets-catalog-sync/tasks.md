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

## 5. Tarifas Manuales de Pareja en Divisas

- [x] 5.1 Actualizar el esquema de validación y parser en `scripts/sync-catalog.js` para soportar las 6 columnas de precios (`priceCOP, priceForCouplesCOP, priceUSD, priceForCouplesUSD, priceEUR, priceForCouplesEUR`), manejando valores manuales y fallback automático.
- [x] 5.2 Actualizar `public/templates/catalogo_actividades_template.csv` incorporando `priceForCouplesUSD` y `priceForCouplesEUR` en las cabeceras y filas.

## 6. Sincronización y Plantilla de Combos (`specialServices`)

- [x] 6.1 Crear el generador de plantilla y archivo base `public/templates/catalogo_combos_template.csv` a partir de `specialServices` en `src/data/mock.js`.
- [x] 6.2 Adaptar `scripts/sync-catalog.js` para descargar la pestaña `Combos` desde Google Sheets (`sheet=Combos`), validar con Zod y parsear `toursPermitidos` y campos complejos.
- [x] 6.3 Implementar la generación de `src/data/combos.generated.json` y `src/data/combos.generated.js` y la actualización automática de `public/templates/catalogo_combos_template.csv`.

## 7. Integración Frontend de Combos

- [x] 7.1 Actualizar `src/data/mock.js` para importar y exportar `specialServices` desde `src/data/combos.generated.js`.
- [x] 7.2 Verificar que `SpecialServicesSection`, `ServiceDetail` y `ServiceReservationModal` funcionen correctamente con los datos sincronizados.

## 8. Documentación y Verificación Final

- [x] 8.1 Actualizar `README.md` documentando la estructura de ambas pestañas (`Tours` y `Combos`) y las columnas de tarifas de pareja manuales.
- [x] 8.2 Ejecutar la sincronización (`yarn sync:catalog`) y compilar con `yarn build` para certificar que no existan errores ni regresiones.
