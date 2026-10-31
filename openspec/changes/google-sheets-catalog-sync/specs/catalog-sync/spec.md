# catalog-sync Specification

## Purpose
Proveer un mecanismo confiable de sincronización, validación y transformación de datos tabulares desde Google Sheets hacia estructuras estáticas locales en el proyecto, permitiendo que las actualizaciones operativas del cliente se reflejen automáticamente en la plataforma web sin comprometer su arquitectura estática.

## ADDED Requirements

### Requirement: Descarga automatizada de datos desde Google Sheets
El sistema DEBE (SHALL) permitir la consulta y descarga de datos tabulares publicados desde Google Sheets mediante un script de sincronización local (`yarn sync:catalog`), sin requerir autenticación compleja por parte del cliente final.

#### Scenario: Descarga exitosa de hoja pública o CSV
- **GIVEN** que el cliente ha configurado el ID o URL pública de la hoja de cálculo de Google Sheets en las variables de entorno o archivo de configuración
- **WHEN** el desarrollador o proceso de build ejecuta el comando `yarn sync:catalog`
- **THEN** el script debe conectarse a Google Sheets, descargar las filas correspondientes a las actividades de cada ciudad y almacenarlas en memoria para su procesamiento.

#### Scenario: Manejo de fallos de conexión o URL inaccesible
- **GIVEN** que la URL de Google Sheets no es accesible (falta de conexión o permisos insuficientes)
- **WHEN** se ejecuta el comando `yarn sync:catalog`
- **THEN** el script debe emitir un mensaje de advertencia claro en consola y abortar la sincronización sin sobrescribir ni corromper los archivos de datos locales previos.

### Requirement: Validación de esquema e integridad de datos
El sistema DEBE (SHALL) validar que cada fila procesada cumpla con el esquema requerido: identificadores únicos, destino válido (`medellin`, `cartagena`, `mexico`, `espana`), categorías existentes y valores de precio estructurados con `priceCOP` obligatorio y las tarifas opcionales `priceForCouplesCOP`, `priceUSD` y `priceEUR`.

#### Scenario: Validación exitosa de registros completos
- **GIVEN** una fila con todos los campos obligatorios diligenciados (id, destino, nombre, priceCOP numérico y duración)
- **WHEN** el validador procesa el registro
- **THEN** el registro es admitido para la transformación sin emitir errores de validación.

#### Scenario: Detección de fila con precios o destino inválido
- **GIVEN** una fila que contiene un destino no registrado o priceCOP no convertible a número
- **WHEN** el validador examina el registro
- **THEN** el script debe registrar un error descriptivo con el número de fila y nombre del tour, impidiendo la generación de datos corruptos.

### Requirement: Transformación de campos complejos y mapeo de iconos
El sistema DEBE (SHALL) transformar cadenas con delimitadores provistas en la hoja de cálculo (para incluidos, características, itinerarios y requerimientos) en arreglos de objetos estructurados con iconos válidos de la librería `lucide-react`.

#### Scenario: Parsing de listas con iconos por defecto
- **GIVEN** una celda de incluidos con el texto `"Fiambre tradicional:Sandwich | Casco certificado:HardHat | Seguro:ShieldCheck"` o texto simple `"Fiambre tradicional | Casco certificado"`
- **WHEN** el script transforma la actividad
- **THEN** genera la propiedad `included` como un arreglo `[{ text: "Fiambre tradicional", icon: "Sandwich" }, ...]` asignando un icono por defecto cuando no se especifique uno explícito.

#### Scenario: Parsing de itinerarios cronológicos
- **GIVEN** una celda de itinerario con pasos ordenados
- **WHEN** el script procesa la celda
- **THEN** genera la estructura de itinerario con paso, actividad y descripción requerida por `TourDetail.jsx`.

### Requirement: Generación de datos estáticos locales
El script DEBE (SHALL) generar un archivo de datos estáticos estructurado (`.json` o módulo JS) dentro de `src/data/`, el cual servirá como fuente de verdad directa para los componentes de la aplicación.

#### Scenario: Escritura atómica de datos sincronizados
- **GIVEN** que todas las filas fueron validadas y transformadas exitosamente
- **WHEN** finaliza el ciclo de sincronización
- **THEN** el script escribe el archivo de actividades estático en `src/data/` de forma atómica y reporta en consola el total de tours actualizados por destino.

#### Scenario: Actualización de la plantilla local de respaldo (catalogo_actividades_template.csv)
- **GIVEN** que el script ha descargado y validado exitosamente el contenido más reciente desde Google Sheets
- **WHEN** se generan los archivos estáticos de catálogo
- **THEN** el script DEBE (SHALL) además sobrescribir el archivo local `public/templates/catalogo_actividades_template.csv` con el CSV descargado, asegurando que el respaldo local refleje la última versión de la nube.

#### Scenario: Mapeo de precios y alias de retrocompatibilidad
- **GIVEN** registros con `priceCOP`, `priceForCouplesCOP`, `priceUSD` y `priceEUR`
- **WHEN** se generan los archivos de datos estáticos en `src/data/`
- **THEN** cada objeto de actividad DEBE (SHALL) incluir las propiedades `priceCOP`, `priceForCouplesCOP`, `priceUSD` y `priceEUR`, conservando adicionalmente los alias `price` (igual a `priceCOP`) y `price2` (igual a `priceForCouplesCOP`) para no romper componentes existentes.
