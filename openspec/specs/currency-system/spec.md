# currency-system Specification

## Purpose
Gestionar la selección y conversión global de divisa (Peso Colombiano `COP` y Dólar Estadounidense `USD`), asegurando la visualización coherente de precios adaptados en todo el catálogo de experiencias y en el flujo de cotización de reservas.

## Requirements

### Requirement: Selector multidivisa en barra de navegación
El sistema debe incorporar en la esquina superior derecha del `Navbar` un control interactivo compacto que permita alternar en cualquier momento entre las monedas soportadas (`COP` y `USD`).

#### Scenario: Alternar de Pesos Colombianos a Dólares
- **GIVEN** que la interfaz se encuentra configurada en moneda `COP`
- **WHEN** el usuario hace clic en el selector y escoge `USD`
- **THEN** el sistema debe actualizar el estado global de moneda a `USD`, persistir la preferencia en `localStorage` y actualizar de inmediato las etiquetas de precio en todas las tarjetas de actividades visibles.

### Requirement: Formateo monetario localizado de precios
El sistema debe formatear los valores monetarios aplicando los símbolos, códigos y separadores de miles adecuados para la moneda activa.

#### Scenario: Formateo de precio en Dólares Estadounidenses
- **GIVEN** que la moneda activa es `USD`
- **WHEN** se presenta el costo de una actividad con valor equivalente de 45 dólares
- **THEN** el sistema debe mostrar la cifra formateada como `$45 USD` (o `$45`), evitando decimales innecesarios cuando el valor sea entero.

#### Scenario: Formateo de precio en Pesos Colombianos
- **GIVEN** que la moneda activa es `COP`
- **WHEN** se presenta el costo de una actividad con valor de 180000 pesos
- **THEN** el sistema debe mostrar la cifra formateada como `$180.000 COP` respetando los separadores de miles colombianos.
