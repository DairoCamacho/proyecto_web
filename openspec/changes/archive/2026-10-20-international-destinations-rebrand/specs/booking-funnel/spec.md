# Spec Delta

## MODIFIED Requirements

### Requirement: Selección de servicios complementarios y cálculo en COP
El Paso 4 debe listar los servicios adicionales permitidos y calcular el desglose financiero del plan respetando la divisa activa en el sistema (Pesos Colombianos `COP` o Dólares Estadounidenses `USD`).

#### Scenario: Cálculo acumulado de tour y servicios extras
- **GIVEN** una reserva con selección de motos y servicios adicionales en moneda `COP`
- **WHEN** se calcula el precio final en el modal
- **THEN** el sistema debe sumar el costo de las motos (`motosTotal`) y el costo de los servicios extras por persona (`servicesTotal = precioPorPersona * totalPersonas`), formateando los montos como moneda colombiana (`es-CO`, COP) sin decimales.

#### Scenario: Cálculo de cotización en Dólares Estadounidenses
- **GIVEN** que el usuario tiene seleccionada la divisa `USD` en la aplicación
- **WHEN** se calculan los subtotales de vehículos y servicios adicionales en el modal de reserva
- **THEN** los montos mostrados y el total consolidado deben expresarse en Dólares (`USD`), formateados sin decimales cuando correspondan a valores enteros.

### Requirement: Generación de mensaje y redirección a WhatsApp
Al completar el Paso 5 (Resumen Final) y pulsar "Confirmar Reserva", el sistema debe formatear un mensaje estructurado con todos los detalles de la cotización, indicando explícitamente el destino/ciudad y la divisa empleada, para redirigir al usuario al endpoint de WhatsApp (`wa.me/+573145034676`).

#### Scenario: Estructura del mensaje de reserva saliente a WhatsApp
- **GIVEN** una cotización completada con fecha, personas, vehículos, extras, ciudad y moneda activa
- **WHEN** el usuario hace clic en el botón de confirmación
- **THEN** el sistema debe construir una URL codificada `https://wa.me/+573145034676?text=...` que incluya:
  1. Encabezado enérgico (`🔥 ¡PLAN PERSONALIZADO - 4 AVENTURAS INTERNATIONAL! 🔥`)
  2. Nombre del tour y destino/ciudad (por ejemplo: `📍 Destino: Cartagena`)
  3. Fecha formateada en español
  4. Desglose de adultos y menores con sus edades
  5. Cantidad de vehículos o plazas
  6. Lista de servicios adicionales con precio
  7. Desglose detallado y Total en la moneda activa (`COP` o `USD`)
  8. Solicitud de confirmación de disponibilidad
  y abrir la URL en una nueva pestaña del navegador mediante `window.open(..., '_blank')`.
