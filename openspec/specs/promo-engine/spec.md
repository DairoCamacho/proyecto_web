# promo-engine Specification

## Purpose
Captar prospectos y estimular reservas tempranas mediante popups promocionales inteligentes con temporizadores de oferta limitada, sincronizados en almacenamiento local y conectados con WhatsApp para reclamo de descuentos.

## Requirements

### Requirement: Popup de oferta por tiempo limitado con cuenta regresiva
El componente `PromoPopup.jsx` debe presentar una oferta flash (ej. 10% de descuento) con un temporizador regresivo que motive la acción del usuario.

#### Scenario: Visualización y temporización regresiva
- **GIVEN** que el usuario ingresa al sitio web y transcurre la inicialización del popup
- **WHEN** el componente `PromoPopup` se renderiza
- **THEN** el sistema debe mostrar el contador de horas, minutos y segundos restantes decrementando cada segundo, ofreciendo un botón destacado de llamada a la acción ("¡Reservar Ahora!").

### Requirement: Persistencia del temporizador en almacenamiento local
El tiempo de expiración de la oferta debe guardarse en el almacenamiento del navegador (`localStorage`) para evitar que el usuario reinicie el contador simplemente recargando la página.

#### Scenario: Mantenimiento del tiempo restante tras recarga
- **GIVEN** que un temporizador de oferta fue iniciado con un tiempo objetivo guardado en `promo-countdown-end`
- **WHEN** el usuario recarga la página o navega a otra ruta antes de que expire
- **THEN** el sistema debe calcular la diferencia de tiempo restante respecto a la fecha guardada en `localStorage` en lugar de generar un nuevo temporizador desde cero.

### Requirement: Minimización automática y reapertura discreta
El popup debe minimizarse automáticamente a un botón flotante tras un intervalo de tiempo sin interacción (8 segundos por defecto) para no perjudicar la navegación.

#### Scenario: Minimización y restauración manual
- **GIVEN** que el popup promocional está expandido en pantalla
- **WHEN** transcurren 8 segundos sin interacción del usuario
- **THEN** el popup debe reducirse a una pastilla o burbuja flotante discreta en la esquina inferior, permitiendo al usuario hacer clic para expandirlo nuevamente en cualquier momento.
