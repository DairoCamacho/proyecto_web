# Proposal: Integración de Moneda Euro (EUR), Formato Visual Estandarizado y Actualización de Línea de Contacto a España

## Why

Para expandir la captación y facilitar el proceso de cotización a clientes europeos y visitantes internacionales, es indispensable incorporar el Euro (`EUR`, `€`) como divisa oficial en la plataforma junto a `COP` y `USD`. Asimismo, la agencia ha establecido su línea de atención y reservas internacional con un número de contacto de España (`+34632393332`), requiriendo la actualización integral de todos los enlaces de WhatsApp y referencias de soporte en la plataforma web.

## What Changes

- **Moneda Euro (EUR)**:
  - Soporte para Euro (`EUR`) como tercera opción en el sistema de divisas global (`CurrencyContext`).
  - Tasa de cambio oficial definida: `1 EUR = 3.576 COP` y `1 USD = 3.184 COP`.
  - Formato visual de precios estricto y unificado:
    - **Euro**: `€` + valor entero + ` EUR` (ejemplo: `€45 EUR`).
    - **Dólar**: `$` + valor entero + ` USD` (ejemplo: `$45 USD`).
    - **Peso Colombiano**: `$` + valor entero con separador de miles + ` COP` (ejemplo: `$180.000 COP`).
- **Selector de Divisa en Navbar**:
  - Selector triple interactivo en desktop (`🇨🇴 COP`, `🇺🇸 USD`, `🇪🇺 EUR`).
  - Control optimizado en mobile con alternancia cíclica y selector en el menú lateral desplegable.
- **Embudo de Cotización y Reserva**:
  - Desglose y cálculo de totales de vehículos y servicios adicionales en modales de reserva (`CustomPlanModal`, `ModalBuggy`, `ServiceReservationModal`) soportando `EUR` con el formato `€<valor> EUR`.
  - Inclusión de la moneda activa (`COP`, `USD` o `EUR`) en el cuerpo del mensaje estructurado de WhatsApp.
- **Canal de Contacto y WhatsApp Oficial**:
  - Actualización del número oficial de contacto en `src/data/mock.js` a `+34632393332` (formato visual: `+34 632 39 33 32`).
  - Actualización de todos los enlaces directos a WhatsApp (`https://wa.me/34632393332`) en modales de reserva, botón flotante, navbar, popups promocionales, sección de servicios especiales y sección de contacto.

## Capabilities

### New Capabilities
<!-- Ninguna nueva capacidad duradera; se extienden y adaptan capacidades existentes del sistema. -->

### Modified Capabilities
- `currency-system`: Incorpora la divisa Euro (`EUR`), tasas fijas de conversión (`1 EUR = 3576 COP`, `1 USD = 3184 COP`) y reglas de formato visual explícitas (`€X EUR`, `$X USD`, `$X COP`).
- `booking-funnel`: Soporta cotización y desglose en Euro (`EUR`) en todos los modales de reserva y actualiza el número de destino para la redirección a WhatsApp a la línea internacional de España (`+34632393332`).

## Impact

- **Código Afectado**:
  - `src/context/CurrencyContext.jsx`: lógica de conversión, estados, ciclo de monedas y `formatPrice`.
  - `src/components/Navbar.jsx`: selector multidivisa (3 opciones) y enlaces directos de WhatsApp.
  - `src/data/mock.js`: variables `whatsappNumber` y datos de negocio en `businessInfo`.
  - `src/components/modals/CustomPlanModal.jsx`, `ModalBuggy.jsx`, `ServiceReservationModal.jsx`: cálculos en EUR y generación de enlace `wa.me/34632393332`.
  - `src/components/PromoPopup.jsx`: enlace de WhatsApp actualizado a `34632393332`.
  - `src/components/SpecialServicesSection.jsx`: enlace de cotización de WhatsApp actualizado.
  - `src/components/ContactSection.jsx`: presentación del número `+34 632 39 33 32` y enlace directo.
- **APIs y Dependencias**: Sin nuevas dependencias en `package.json`.
