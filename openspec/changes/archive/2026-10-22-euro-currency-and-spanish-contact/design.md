# Design: Integración de Moneda Euro (EUR), Formato Visual Estandarizado y Actualización de Línea de Contacto a España

## Context

El proyecto "4 Aventuras Cocorná" opera actualmente con un sistema multidivisa para `COP` y `USD` en `src/context/CurrencyContext.jsx` y un canal de contacto centralizado en `src/data/mock.js`. Con la expansión de clientes de la Unión Europea y el establecimiento de la línea telefónica en España (`+34632393332`), se requiere adaptar la arquitectura de conversión, los controles visuales del `Navbar`, las cotizaciones y los enlaces de WhatsApp en toda la plataforma.

## Goals / Non-Goals

**Goals:**
- Extender `CurrencyContext` para soportar `EUR` junto a `COP` y `USD` con tasas fijas: `1 EUR = 3576 COP` y `1 USD = 3184 COP`.
- Implementar las reglas de formato visual solicitadas:
  - Euro: `€<valor> EUR`
  - Dólar: `$<valor> USD`
  - Peso colombiano: `$<valor> COP` (con separador de miles `toLocaleString('es-CO')`).
- Proveer un selector triple accesible tanto en escritorio como en móvil dentro de `Navbar.jsx`.
- Adaptar los modales de reserva (`CustomPlanModal`, `ModalBuggy`, `ServiceReservationModal`) para reflejar subtotales y totales en EUR cuando esté activo, e incluir la divisa en el texto saliente de WhatsApp.
- Centralizar y actualizar el número de WhatsApp a `+34632393332` (`34632393332` para `wa.me/`), eliminando referencias residuales a la línea colombiana anterior.

**Non-Goals:**
- No se implementa consulta de tasas de cambio en tiempo real vía API externa (se utilizan las tasas fijas acordadas por modelo de negocio).
- No se altera la estructura base de los tours o datos del catálogo en `mock.js` (los precios base permanecen en COP y se convierten dinámicamente).
- No se introducen pasarelas de pago directas con tarjeta de crédito (el cierre de venta continúa canalizándose vía WhatsApp).

## Decisions

### 1. Modelo de Tasas y Funciones en `CurrencyContext.jsx`
- **Constantes**:
  ```javascript
  export const EXCHANGE_RATE_COP_TO_USD = 3184;
  export const EXCHANGE_RATE_COP_TO_EUR = 3576;
  export const SUPPORTED_CURRENCIES = ['COP', 'USD', 'EUR'];
  ```
- **Conversión (`convertPrice`)**:
  - `targetCurrency === 'USD'` -> `Math.round(copAmount / EXCHANGE_RATE_COP_TO_USD)`
  - `targetCurrency === 'EUR'` -> `Math.round(copAmount / EXCHANGE_RATE_COP_TO_EUR)`
  - `targetCurrency === 'COP'` -> `copAmount`
- **Formateo (`formatPrice`)**:
  - `targetCurrency === 'EUR'` -> `€${amount} EUR`
  - `targetCurrency === 'USD'` -> `$${amount} USD`
  - `targetCurrency === 'COP'` -> `$${amount.toLocaleString('es-CO')} COP`
- **Alternancia secuencial (`toggleCurrency`)**:
  - `COP -> USD -> EUR -> COP`
- *Alternativas consideradas*: Se consideró utilizar `Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })`, pero fue descartado porque el requerimiento de negocio exige explícitamente la convención visual `€45 EUR` y `$45 USD`.

### 2. Selector Visual en `Navbar.jsx`
- **Desktop**: Segmented pill con 3 botones estilizados:
  - `🇨🇴 COP` | `🇺🇸 USD` | `🇪🇺 EUR`
  - El botón de la moneda activa resalta con fondo `bg-orange-500 text-white shadow-sm`.
- **Mobile**:
  - Barra superior: Botón compacto que muestra la bandera y código activo (`🇪🇺 EUR`), con acción `toggleCurrency` al pulsarlo.
  - Menú lateral (Sheet Drawer): Segmented control completo con las 3 opciones para selección directa sin requerir múltiples pulsaciones.

### 3. Normalización del Número de WhatsApp y Teléfono de Contacto
- En `src/data/mock.js`:
  - `whatsappNumber: "+34632393332"`
  - `phone: "+34 632 39 33 32"`
  - `phoneRaw: "34632393332"` (o sanitización mediante `.replace(/\D/g, '')`)
- En modales y componentes (`CustomPlanModal`, `ModalBuggy`, `ServiceReservationModal`, `PromoPopup`, `SpecialServicesSection`, `Navbar`, `ContactSection`):
  - Uso de la constante `whatsappNumber` importada desde `@/data/mock` o enlace `https://wa.me/34632393332`.

### 4. Mensajes Estructurados de WhatsApp en Modales de Reserva
- En el Paso 5 de cotización, el mensaje incluirá el desglose en la divisa activa:
  - Si es EUR: `Subtotal Motos: €90 EUR\nTotal: €110 EUR`
  - Si es USD: `Subtotal Motos: $100 USD\nTotal: $125 USD`
  - Si es COP: `Subtotal Motos: $320.000 COP\nTotal: $400.000 COP`

## Risks / Trade-offs

- **[Riesgo] Discrepancia por redondeo en montos pequeños** → *Mitigación*: Se utiliza `Math.round()` sobre el valor entero final, garantizando que sumas de ítems individuales y totales conserven coherencia visual sin fracciones de céntimos.
- **[Riesgo] Enlaces de WhatsApp rotos por caracteres no numéricos** → *Mitigación*: Normalizar el número eliminando `+` o espacios (`whatsappNumber.replace(/\D/g, '')` produciendo `34632393332`) en el atributo `href` o `window.open`.
- **[Riesgo] Desalineación visual del Navbar en pantallas medianas (tablets)** → *Mitigación*: El selector en desktop usa clases responsivas compactas (`text-xs px-2 py-1`) para no desplazar el botón de llamada ni el toggler de tema.
