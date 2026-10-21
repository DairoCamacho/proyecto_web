# Proposal: Transformación Multidestino Internacional y Rebranding a 4 Aventuras International

## Why

La plataforma web opera actualmente bajo una identidad monomarca y monolocal focalizada de forma exclusiva en Cocorná, Antioquia ("4 Aventuras Cocorná"). Para escalar el modelo de negocio hacia un operador y marketplace internacional de turismo de aventura, es necesario expandir el catálogo para ofrecer experiencias en múltiples destinos de alto impacto turístico (Medellín, Cartagena, México y España), habilitar el descubrimiento de actividades con filtrado por ciudad y categoría (siguiendo patrones de usabilidad probados como los de GetYourGuide), permitir la visualización de precios en Pesos Colombianos (COP) y Dólares (USD), y depurar el catálogo histórico de rutas eliminando los niveles 1 y 3.

## What Changes

- **Rebranding General**: Actualización del nombre e identidad visual de la plataforma a **"4 Aventuras International"** en barra de navegación, pie de página, metadata y mensajes de reserva.
- **Selector de Moneda (COP / USD)**: Incorporación de un control interactivo en la esquina superior derecha del `Navbar` que permite al usuario alternar entre Pesos Colombianos (`COP`) y Dólares Estadounidenses (`USD`), recalculando y formateando dinámicamente los precios en toda la interfaz y modales de reserva.
- **Selector Interactivo de Destinos ("Los mejores destinos")**: Reemplazo de la sección estática de mapa local (`LocationSection`) por un carrusel/grid interactivo con imágenes atractivas de las ciudades disponibles:
  - **Medellín** (incluye las rutas y deportes de Cocorná y alrededores de Antioquia).
  - **Cartagena** (actividades acuáticas y playeras en Barú, Tierra Bomba e Islas del Rosario).
  - **México** (rutas extremas y deportes en Valle de Bravo, Cancún/Bacalar).
  - **España** (experiencias en Costa Brava, Mallorca y Pirineos).
- **Filtros Dinámicos estilo GetYourGuide**: 
  - Barra de búsqueda superior para encontrar actividades y lugares rápidamente.
  - Pestañas/chips deslizables de categorías de actividad: Cuatrimotos, Parapente, Kayak, Rafting y Servicios Especiales.
  - Filtrado reactivo en pantalla que combina la ciudad seleccionada con la categoría deseada.
- **Depuración y Expansión del Catálogo de Datos (`src/data/mock.js`)**:
  - **Eliminación permanente**: Se remueven *RUTA NIVEL I - Dos Quebradas* y *RUTA NIVEL III - El Siete*.
  - **Reubicación**: Las actividades remanentes de Cocorná (Nivel 2 Maria Parda, Nivel 4 Rio Melcocho Cuatrimoto, Nivel 4 Buggy Melcocho, Rafting, Parapente, Paintball, etc.) se agrupan bajo el destino **Medellín**.
  - **Nuevas actividades**: Se introducen experiencias de **Kayak**, Parapente y Cuatrimoto en Cartagena, México y España.
- **Adaptación del Embudo de Reserva a WhatsApp**: El mensaje saliente de confirmación incluirá el destino/ciudad seleccionado y el total calculado en la moneda activa (COP o USD).

## Capabilities

### New Capabilities
- `destination-catalog`: Catálogo de destinos turísticos internacionales con imágenes de portada, metadatos geográficos y lógica de filtrado reactivo de actividades por ciudad.
- `currency-system`: Sistema global de selección y conversión de divisa (COP/USD) con persistencia en cliente, formateo monetario localizado y propagación hacia componentes de catálogo y modales.

### Modified Capabilities
- `tour-catalog`: Reestructuración del inventario de actividades para incorporar Kayak y nuevos destinos, eliminar las rutas Nivel 1 y Nivel 3 de Cocorná, y vincular cada tour a su respectivo destino geográfico.
- `theme-ui`: Actualización de la identidad a "4 Aventuras International", integración del selector de moneda en el `Navbar` y sustitución del componente de mapa local por el componente de selección de destinos.
- `booking-funnel`: Adaptación del cálculo de totales y generación de mensajes hacia WhatsApp para reflejar la divisa seleccionada (COP o USD) y la ciudad de la actividad reservada.

## Impact

- **Código Afectado**:
  - `src/data/mock.js`: Estructura expandida con destinos, actividades categorizadas y precios duales/tasas.
  - `src/components/Navbar.jsx`: Inclusión de selector de moneda COP/USD y nuevo título comercial.
  - `src/App.js`: Reemplazo de `LocationSection` por `DestinationsSection` y ajuste de footer.
  - `src/components/LocationSection.jsx`: Sustituido o transformado en selector visual de destinos estilo GetYourGuide.
  - `src/components/ToursSection.jsx` y `SpecialServicesSection.jsx`: Integración de filtros por destino y categorías de actividades (Kayak, Cuatrimoto, Parapente).
  - Modales de reserva (`CustomPlanModal.jsx`, `ModalBuggy.jsx`, etc.): Soporte de moneda USD/COP y detalle de ciudad.
- **Riesgo de Regresión**: Bajo; las rutas conservadas (Nivel 2, Nivel 4 cuatrimoto y buggy) mantienen su lógica funcional base adaptándose a la nueva estructura multidestino.
