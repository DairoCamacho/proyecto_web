# catalog-sync Specification

## Purpose
Proveer un mecanismo confiable de sincronización, validación y transformación de datos tabulares desde Google Sheets (pestañas `Tours` y `Combos`) hacia estructuras estáticas locales en el proyecto, permitiendo que las actualizaciones operativas del cliente se reflejen automáticamente en la plataforma web sin comprometer su arquitectura estática.

## ADDED Requirements

### Requirement: Descarga automatizada multi-pestaña desde Google Sheets
El sistema DEBE (SHALL) permitir la consulta y descarga de datos tabulares de las pestañas `Tours` y `Combos` publicadas desde Google Sheets mediante el script local (`yarn sync:catalog`).

#### Scenario: Descarga exitosa de hojas de Tours y Combos
- **GIVEN** que el cliente ha configurado el ID de la hoja de cálculo de Google Sheets en `.env`
- **WHEN** el desarrollador ejecuta el comando `yarn sync:catalog`
- **THEN** el script debe conectarse a Google Sheets, descargar las filas de la pestaña `Tours` y de la pestaña `Combos`, y procesarlas en memoria.

#### Scenario: Manejo de fallos de conexión o URL inaccesible
- **GIVEN** que la URL de Google Sheets no es accesible por falta de conexión a Internet
- **WHEN** se ejecuta el comando `yarn sync:catalog`
- **THEN** el script debe emitir un mensaje de advertencia claro en consola y abortar la sincronización sin corromper los archivos de datos locales previos.

### Requirement: Validación de esquema e integridad de datos
El sistema DEBE (SHALL) validar que cada fila cumpla con los esquemas requeridos para actividades y combos, incluyendo identificadores únicos, destino válido y precios numéricos con tarifas para parejas en moneda extranjera.

#### Scenario: Validación de esquema de tours con tarifas de pareja en divisa
- **GIVEN** una fila de actividad con `priceCOP` obligatorio y valores numéricos opcionales en `priceForCouplesCOP`, `priceUSD`, `priceForCouplesUSD`, `priceEUR` y `priceForCouplesEUR`
- **WHEN** el validador procesa el registro
- **THEN** el registro es admitido validando que las tarifas especificadas sean números positivos mayores a cero.

#### Scenario: Validación de esquema de combos y paquetes
- **GIVEN** una fila en la pestaña `Combos` con identificador, destino, nombre, `priceCOP` y `toursPermitidos`
- **WHEN** el validador procesa el combo
- **THEN** el registro es admitido verificando que los IDs de tours vinculados correspondan a números válidos.

### Requirement: Transformación de campos complejos y mapeo de iconos
El sistema DEBE (SHALL) transformar cadenas delimitadas con `|` (para incluidos, características, itinerarios, requerimientos y tours permitidos) en estructuras de datos enriquecidas con iconos válidos de `lucide-react`.

#### Scenario: Parsing de listas con iconos por defecto
- **GIVEN** una celda de incluidos con el texto `"Fiambre tradicional:Sandwich | Casco certificado:HardHat"` o `"Fiambre tradicional | Casco certificado"`
- **WHEN** el script transforma la actividad o combo
- **THEN** genera la propiedad `included` como un arreglo `[{ text: "Fiambre tradicional", icon: "Sandwich" }, ...]` asignando un icono por defecto cuando no se especifique uno explícito.

#### Scenario: Parsing de tours permitidos en combos
- **GIVEN** una celda `toursPermitidos` con el valor `"2"` o `"2 | 4"`
- **WHEN** el script procesa el combo
- **THEN** genera la propiedad `toursPermitidos` como un arreglo numérico `[2]` o `[2, 4]`.

### Requirement: Generación de datos estáticos locales y respaldo
El script DEBE (SHALL) generar los archivos estáticos estructurados (`.json` y `.js`) para tours y combos dentro de `src/data/`, y actualizar automáticamente las plantillas locales de respaldo en `public/templates/`.

#### Scenario: Escritura atómica de tours y combos
- **GIVEN** que todas las filas de tours y combos fueron validadas exitosamente
- **WHEN** finaliza el ciclo de sincronización
- **THEN** el script escribe `tours.generated.js`, `tours.generated.json`, `combos.generated.js` y `combos.generated.json` en `src/data/`.

#### Scenario: Actualización de plantillas locales de respaldo
- **GIVEN** que el script ha descargado y validado exitosamente el contenido de Google Sheets
- **WHEN** se generan los archivos estáticos
- **THEN** el script DEBE (SHALL) sobrescribir `public/templates/catalogo_actividades_template.csv` y `public/templates/catalogo_combos_template.csv` con los datos actualizados.

#### Scenario: Manejo de tarifas de pareja manuales y calculadas
- **GIVEN** una actividad o combo con `priceForCouplesUSD` o `priceForCouplesEUR` definidos en la hoja
- **WHEN** el script genera los objetos estáticos
- **THEN** utiliza el valor manual especificado, o calcula el equivalente mediante tasa de cambio si el campo se encuentra en blanco en la hoja.
