# booking-funnel Specification

## Purpose
Guiar al usuario a través de un embudo interactivo de reserva y cotización por pasos para tours y servicios turísticos, validando fechas, pasajeros, capacidad de vehículos y extras, para finalmente generar un mensaje estructurado y redirigir la conversión directamente hacia la línea oficial de WhatsApp.

## Requirements

### Requirement: Validación de fechas en calendario de reserva
Los modales de reserva (`CustomPlanModal`, `ModalBuggy`, `ServiceReservationModal`) deben incluir un selector de calendario mensual que restrinja la selección de fechas pasadas.

#### Scenario: Intento de seleccionar una fecha anterior al día actual
- **GIVEN** que el usuario se encuentra en el Paso 1 (Selección de Fecha) de cualquier modal de reserva
- **WHEN** el usuario visualiza los días del mes en el calendario
- **THEN** los días correspondientes a fechas anteriores a hoy (`date < today`) deben aparecer deshabilitados visualmente (`cursor-not-allowed`, menor opacidad) e ignorar eventos de clic, impidiendo avanzar al Paso 2 sin una fecha válida seleccionada.

### Requirement: Gestión de pasajeros y validación de edades de menores
El Paso 2 del embudo debe permitir especificar el número de adultos y menores de edad, solicitando individualmente las edades de cada menor participante.

#### Scenario: Configuración de menores y rango de edades
- **GIVEN** que el usuario incrementa el contador de menores a un valor mayor a cero
- **WHEN** se despliegan los selectores de edad por cada menor
- **THEN** el sistema debe exigir la asignación de una edad para cada menor en el rango permitido (12 a 18 años para cuatrimotos), bloqueando la transición al siguiente paso si las edades no han sido seleccionadas o no cumplen con la edad mínima.

### Requirement: Asignación de vehículos y validación de capacidad estricta
El Paso 3 de `CustomPlanModal` debe permitir la asignación balanceada de motos de pareja (2 pasajeros) y motos individuales (1 pasajero) hasta cubrir exactamente la cantidad total de personas del grupo.

#### Scenario: Control de capacidad exacta de personas en motos
- **GIVEN** un grupo con un total de personas $T = \text{adultos} + \text{menores}$
- **WHEN** el usuario añade o quita motos individuales ($M_i$) y de pareja ($M_p$)
- **THEN** el sistema debe habilitar el botón "Siguiente" únicamente cuando la capacidad total cubierta $(2 \times M_p + M_i)$ sea exactamente igual a $T$, impidiendo avanzar si faltan pasajeros por asignar o si se excede la capacidad requerida.

### Requirement: Asignación de capacidad para vehículo Buggy
El Paso 3 de `ModalBuggy` debe calcular el número de buggys requeridos asumiendo una capacidad fija de 4 personas por vehículo.

#### Scenario: Cobertura de grupo en buggys
- **GIVEN** un grupo de usuarios cotizando el tour en buggy
- **WHEN** se calculan los puestos totales $(\text{buggys} \times 4)$
- **THEN** el usuario debe poder incrementar o decrementar la cantidad de buggys asegurando que todo el grupo disponga de asientos suficientes.

### Requirement: Selección de servicios complementarios y cálculo en COP
El Paso 4 SHALL listar los servicios adicionales permitidos y calcular el desglose financiero del plan respetando la divisa activa en el sistema (Pesos Colombianos `COP`, Dólares Estadounidenses `USD` o Euros `EUR`).

#### Scenario: Cálculo acumulado de tour y servicios extras
- **GIVEN** una reserva con selección de motos y servicios adicionales en moneda `COP`
- **WHEN** se calcula el precio final en el modal
- **THEN** el sistema debe sumar el costo de las motos (`motosTotal`) y el costo de los servicios extras por persona (`servicesTotal = precioPorPersona * totalPersonas`), formateando los montos como moneda colombiana (`es-CO`, COP) sin decimales.

#### Scenario: Cálculo de cotización en Dólares Estadounidenses
- **GIVEN** que el usuario tiene seleccionada la divisa `USD` en la aplicación
- **WHEN** se calculan los subtotales de vehículos y servicios adicionales en el modal de reserva
- **THEN** los montos mostrados y el total consolidado deben expresarse en Dólares (`USD`), formateados sin decimales cuando correspondan a valores enteros.

#### Scenario: Cálculo de cotización en Euros
- **GIVEN** que el usuario tiene seleccionada la divisa `EUR` en la aplicación
- **WHEN** se calculan los subtotales de vehículos y servicios adicionales en el modal de reserva
- **THEN** los montos mostrados y el total consolidado deben expresarse en Euros (`EUR`), formateados con la convención `€<valor> EUR`.

### Requirement: Generación de mensaje y redirección a WhatsApp
Al completar el Paso 5 (Resumen Final) y pulsar "Confirmar Reserva", el sistema SHALL formatear un mensaje estructurado con todos los detalles de la cotización, indicando explícitamente el destino/ciudad y la divisa empleada (`COP`, `USD` o `EUR`), para redirigir al usuario al endpoint oficial internacional de WhatsApp (`wa.me/34632393332`).

#### Scenario: Estructura del mensaje de reserva saliente a WhatsApp
- **GIVEN** una cotización completada con fecha, personas, vehículos, extras, ciudad y moneda activa (`COP`, `USD` o `EUR`)
- **WHEN** el usuario hace clic en el botón de confirmación
- **THEN** el sistema debe construir una URL codificada `https://wa.me/34632393332?text=...` que incluya:
  1. Encabezado enérgico (`🔥 ¡PLAN PERSONALIZADO - 4 AVENTURAS INTERNATIONAL! 🔥`)
  2. Nombre del tour y destino/ciudad (por ejemplo: `📍 Destino: Cartagena`)
  3. Fecha formateada en español
  4. Desglose de adultos y menores con sus edades
  5. Cantidad de vehículos o plazas
  6. Lista de servicios adicionales con precio
  7. Desglose detallado y Total en la moneda activa (`COP`, `USD` o `EUR`)
  8. Solicitud de confirmación de disponibilidad
  y abrir la URL en una nueva pestaña del navegador mediante `window.open(..., '_blank')`.
