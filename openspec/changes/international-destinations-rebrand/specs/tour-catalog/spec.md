# Spec Delta

## MODIFIED Requirements

### Requirement: Catálogo general de rutas off-road
El sistema debe exponer el catálogo de actividades y tours en la página principal (`/`) asociando cada experiencia a un destino geográfico (Medellín, Cartagena, México o España) y a una categoría (Cuatrimoto, Parapente, Kayak, etc.), excluyendo las rutas deprecadas Nivel 1 y Nivel 3 de Cocorná y agrupando las rutas de Cocorná bajo el destino Medellín.

#### Scenario: Visualización de tarjetas de tours
- **GIVEN** que el usuario navega a la sección de actividades en la página principal
- **WHEN** se carga el catálogo de experiencias
- **THEN** el sistema debe renderizar las tarjetas mostrando imagen, badge de ciudad/país, categoría, duración, badges de dificultad o tipo de plan y precio base en la moneda activa (COP o USD).

#### Scenario: Ausencia de rutas Nivel 1 y Nivel 3
- **GIVEN** que el usuario consulta las actividades de cuatrimotos disponibles en Medellín / Cocorná
- **WHEN** se inspecciona la lista de rutas
- **THEN** las opciones "Nivel 1 - Dos Quebradas" y "Nivel 3 - El Siete" no deben figurar en el catálogo, manteniéndose activas únicamente "Nivel 2 - Maria Parda", "Nivel 4 - Rio Melcocho Cuatrimoto" y "Nivel 4 - Rio Melcocho en Buggy".

## ADDED Requirements

### Requirement: Filtrado por categorías de actividad
El sistema debe presentar controles tipo chip o píldoras deslizables con las categorías de actividad disponibles (Cuatrimoto, Parapente, Kayak, etc.) para permitir el filtrado temático complementario al filtro de destino.

#### Scenario: Filtrado por categoría de Kayak
- **GIVEN** que el usuario está explorando experiencias en cualquier destino o en un destino específico
- **WHEN** el usuario pulsa el filtro de categoría "Kayak"
- **THEN** el sistema debe mostrar únicamente las actividades correspondientes a paseos o travesías en Kayak (por ejemplo, en Cartagena, México o España).

## REMOVED Requirements

### Requirement: Rutas Cuatrimoto Nivel 1 y Nivel 3 de Cocorná
**Reason**: Depuración del catálogo de Cocorná solicitada por el negocio para concentrar la operación comercial en las experiencias más demandadas y rentables (Nivel 2 Maria Parda y Nivel 4 Rio Melcocho).
**Migration**: Las solicitudes para principiantes se reorientan a la Ruta Nivel 2 Maria Parda.
