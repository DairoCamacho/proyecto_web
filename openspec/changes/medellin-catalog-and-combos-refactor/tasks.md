# Tasks: Reestructuración del Catálogo de Medellín y Optimización de Combos

## 1. Gestión de Activos Multimedia

- [x] 1.1 Mover y ubicar las imágenes `comuna_13.jpeg`, `guatape.jpeg` y `ruta_del_cafe.jpeg` en el directorio de imágenes del proyecto (`public/img/tours/` o ruta equivalente) y verificar que sean accesibles desde el navegador.

## 2. Reestructuración de Datos en `mock.js`

- [x] 2.1 Emancipar e incorporar Parapente Cañón de Cocorná, Rafting Río Santo Domingo y Torrentismo en Cascadas dentro del array `tours` de `src/data/mock.js` como actividades independientes de Medellín con atributos completos.
- [x] 2.2 Crear los registros de datos para las 3 nuevas actividades de Medellín en `tours` (`Tour Comuna 13`, `Tour Guatapé & Piedra del Peñol`, `Tour Ruta del Café Tradicional`) con descripciones, itinerarios, requisitos y precios.
- [x] 2.3 Depurar la colección `specialServices` en `src/data/mock.js` para conservar únicamente el Plan Día de Sol (id: 2) y establecer `toursPermitidos: [2]` para restringir la selección únicamente a CUATRIMOTO BÁSICO.

## 3. Componentes UI y Flujo de Reserva

- [x] 3.1 Actualizar la lista de categorías y chips en `src/components/ToursSection.jsx` para permitir filtrar las nuevas experiencias culturales, de río y aventura en Medellín.
- [x] 3.2 Rediseñar el footer de la tarjeta en `src/components/SpecialServicesSection.jsx` reubicando el botón "RESERVAR" en el centro, con tamaño expandido, tipografía de impacto y estilo visual llamativo.
- [x] 3.3 Verificar en `src/components/ServiceReservationModal.jsx` que en el paso 4 únicamente se muestre y autoseleccione la ruta "CUATRIMOTO BÁSICO".
- [x] 3.4 Rediseñar la barra fija inferior (*sticky booking bar*) en `TourDetail.jsx` y `ServiceDetail.jsx`, reubicando el botón "RESERVAR" en el centro con tamaño grande, gradiente de fuego, tipografía Teko y halo luminoso.
- [x] 3.5 Remover el botón duplicado "RESERVAR AHORA" de la tarjeta CTA inferior "¿LISTO PARA LA AVENTURA?" en `TourDetail.jsx` y `ServiceDetail.jsx` para canalizar la conversión a la barra fija.

## 4. Verificación y Compilación

- [x] 4.1 Ejecutar `yarn build` en la rama de trabajo y comprobar que la compilación de producción se complete sin errores ni advertencias críticas.
- [x] 4.2 Verificar la navegación interactiva, el correcto filtrado de actividades por destino y el flujo modal de reserva del combo.

## Workflow follow-up

- Ejecutar `/opsx-apply` para realizar la implementación de las tareas.
- Tras la validación y pruebas finales, proceder con `/opsx-archive` para sincronizar las especificaciones y fusionar a la rama `main`.
