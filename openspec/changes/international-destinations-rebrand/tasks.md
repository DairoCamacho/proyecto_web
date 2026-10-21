# Tasks: Transformación Multidestino Internacional y Rebranding

## 1. Reorganización y Depuración del Catálogo de Datos

- [ ] 1.1 Eliminar de forma definitiva las rutas "Nivel 1 - Dos Quebradas" y "Nivel 3 - El Siete" en `src/data/mock.js`, confirmando que solo persisten Nivel 2 Maria Parda, Nivel 4 Rio Melcocho y Buggy Melcocho.
- [ ] 1.2 Crear e importar el arreglo `destinations` en `src/data/mock.js` con las 4 ciudades (Medellín, Cartagena, México, España) y asignar la propiedad `destinationId: "medellin"` a todas las actividades conservadas de Cocorná.
- [ ] 1.3 Agregar las nuevas experiencias internacionales en `src/data/mock.js` para Cartagena, México y España, incorporando la categoría `kayak` junto a opciones de `cuatrimoto` y `parapente`.

## 2. Implementación del Sistema Multidivisa (COP / USD)

- [ ] 2.1 Crear el contexto `CurrencyContext.jsx` con estado para `COP` y `USD`, persistencia en `localStorage` y utilidades de formateo/conversión monetaria.
- [ ] 2.2 Envolver la aplicación en `App.js` con `CurrencyProvider` e integrar el selector visual de moneda en la esquina superior derecha de `Navbar.jsx`.

## 3. Selector Interactivo de Destinos y Rebranding

- [ ] 3.1 Actualizar el nombre e identidad de marca a "4 Aventuras International" en `Navbar.jsx`, `App.js` (footer) y `businessInfo` en `src/data/mock.js`.
- [ ] 3.2 Construir el componente `DestinationsSection.jsx` ("Los mejores destinos") con tarjetas fotográficas interactivas estilo GetYourGuide que permitan seleccionar y alternar la ciudad activa.
- [ ] 3.3 Sustituir `LocationSection` por `DestinationsSection` en `src/App.js` y retirar el mapa estático de Google Maps centrado en Cocorná.

## 4. Filtros por Actividad estilo GetYourGuide y Modales

- [ ] 4.1 Incorporar en `ToursSection.jsx` el buscador de experiencias y las píldoras/chips deslizables de categorías de actividad (`Cuatrimoto`, `Parapente`, `Kayak`, etc.) sincronizadas con el filtro de destino.
- [ ] 4.2 Conectar las tarjetas de actividades con `useCurrency()` para recalcular precios dinámicamente según la divisa activa (`COP` o `USD`).
- [ ] 4.3 Actualizar el generador de mensajes hacia WhatsApp en los modales de reserva para incluir el destino/ciudad y los totales en la divisa seleccionada.

## 5. Verificación y Compilación

- [ ] 5.1 Ejecutar `yarn build` para comprobar que la compilación con CRACO y Webpack 5 se complete exitosamente sin errores de sintaxis ni importaciones rotas.
- [ ] 5.2 Ejecutar `openspec validate international-destinations-rebrand` para verificar la conformidad de todos los artefactos de la propuesta.

## Workflow follow-up

- Sincronizar las especificaciones a `openspec/specs/` tras implementar y verificar.
- Archivar el cambio con `/opsx-archive` para consolidar el nuevo modelo multidestino internacional.
