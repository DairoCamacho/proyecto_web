# Tasks

## 1. Sistema de Divisas y Formateo

- [x] 1.1 Extender `src/context/CurrencyContext.jsx` incorporando la moneda `EUR`, tasas de conversión fijas (`1 EUR = 3576 COP`, `1 USD = 3184 COP`), alternancia cíclica `COP -> USD -> EUR` y reglas de formato visual (`€X EUR`, `$X USD`, `$X COP`).
- [x] 1.2 Actualizar `src/components/Navbar.jsx` con selector triple (`🇨🇴 COP`, `🇺🇸 USD`, `🇪🇺 EUR`) en desktop y botón compacto/drawer en mobile, verificando la alternancia entre divisas.

## 2. Actualización de Contacto y Enlaces WhatsApp a España

- [x] 2.1 Actualizar en `src/data/mock.js` la constante `whatsappNumber` a `"+34632393332"` y los datos telefónicos visibles en `businessInfo` a `"+34 632 39 33 32"`.
- [x] 2.2 Auditar y actualizar referencias de WhatsApp en `src/components/PromoPopup.jsx`, `src/components/SpecialServicesSection.jsx` y `src/components/ContactSection.jsx` para redirigir a `https://wa.me/34632393332`.

## 3. Integración en Flujo de Reserva y Cotización

- [x] 3.1 Actualizar `CustomPlanModal.jsx`, `ModalBuggy.jsx` y `ServiceReservationModal.jsx` para calcular y desplegar subtotales y totales en Euros (`EUR`) con el formato visual `€<valor> EUR`.
- [x] 3.2 Modificar la plantilla de mensaje de WhatsApp en los modales de reserva para incluir la divisa activa y redirigir al número internacional `34632393332`.

## 4. Pruebas y Verificación de Compilación

- [x] 4.1 Ejecutar `yarn build` en la rama de trabajo y comprobar compilación limpia sin advertencias críticas ni errores.
- [x] 4.2 Validar la coherencia de especificaciones con `openspec validate euro-currency-and-spanish-contact`.

## Workflow follow-up

- Verificar el cumplimiento de la especificación con `/openspec-verify-change`.
- Archivar el cambio con `/openspec-archive-change` y realizar merge a la rama `main`.
