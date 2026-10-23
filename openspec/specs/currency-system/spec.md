# currency-system Specification

## Purpose
Gestionar la selección y conversión global de divisa (Peso Colombiano `COP`, Dólar Estadounidense `USD` y Euro `EUR`), asegurando la visualización coherente de precios adaptados en todo el catálogo de experiencias y en el flujo de cotización de reservas.

## Requirements

### Requirement: Selector multidivisa en barra de navegación
El sistema SHALL incorporar en el `Navbar` un control interactivo que permita alternar en cualquier momento entre las tres monedas soportadas (`COP`, `USD` y `EUR`), tanto en vista desktop como en mobile.

#### Scenario: Alternar de Pesos Colombianos a Dólares
- **GIVEN** que la interfaz se encuentra configurada en moneda `COP`
- **WHEN** el usuario hace clic en el selector y escoge `USD`
- **THEN** el sistema debe actualizar el estado global de moneda a `USD`, persistir la preferencia en `localStorage` y actualizar de inmediato las etiquetas de precio en todas las tarjetas de actividades visibles.

#### Scenario: Alternar de Pesos Colombianos a Dólares o Euros en Desktop
- **GIVEN** que la interfaz se encuentra configurada en cualquier moneda activa
- **WHEN** el usuario hace clic en una de las tres opciones (`COP`, `USD`, `EUR`) en el selector de la barra de navegación
- **THEN** el sistema debe actualizar el estado global a la divisa seleccionada, persistir la preferencia en `localStorage` y actualizar de inmediato todas las etiquetas de precios visibles en la aplicación.

#### Scenario: Alternar cíclicamente la moneda en dispositivo móvil
- **GIVEN** que el usuario navega desde un dispositivo móvil con moneda `COP`
- **WHEN** el usuario pulsa el botón compacto de divisa en el navbar superior
- **THEN** la divisa debe cambiar siguiendo el ciclo secuencial `COP -> USD -> EUR -> COP`, actualizando el icono/bandera y el texto del botón.

### Requirement: Formateo monetario localizado de precios
El sistema SHALL formatear los valores monetarios aplicando los símbolos, códigos y separadores de miles especificados según la moneda activa: Euro (`€X EUR`), Dólar (`$X USD`) y Peso Colombiano (`$X COP`), utilizando conversión basada en tasas fijas oficiales (`1 EUR = 3576 COP`, `1 USD = 3184 COP`).

#### Scenario: Formateo de precio en Dólares Estadounidenses
- **GIVEN** que la moneda activa es `USD`
- **WHEN** se presenta el costo de una actividad con valor equivalente de 57 dólares
- **THEN** el sistema debe mostrar la cifra formateada exactamente como `$57 USD`.

#### Scenario: Formateo de precio en Pesos Colombianos
- **GIVEN** que la moneda activa es `COP`
- **WHEN** se presenta el costo de una actividad con valor de 180000 pesos
- **THEN** el sistema debe mostrar la cifra formateada exactamente como `$180.000 COP` con separador de miles.

#### Scenario: Formateo de precio en Euros
- **GIVEN** que la moneda activa es `EUR`
- **WHEN** se presenta el costo de una actividad con valor equivalente de 45 euros
- **THEN** el sistema debe mostrar la cifra formateada exactamente como `€45 EUR`, evitando decimales innecesarios en valores enteros.
