# Spec Delta: theme-ui

## ADDED Requirements

### Requirement: Esquema de colores distintivo interactivo por destino
El sistema DEBE (SHALL) dotar a las tarjetas de destinos y de actividades de comportamiento dinámico en estado hover mediante variables CSS, adaptando bordes, títulos y sombras al color temático de cada ciudad.

#### Scenario: Hover sobre tarjeta de experiencia o destino
- **GIVEN** que el usuario pasa el cursor sobre una tarjeta de destino o de tour asociada a una ciudad
- **WHEN** se activa el estado `:hover`
- **THEN** el borde de la tarjeta y el título deben transicionar al color distintivo de la ciudad (Medellín amarillo `#F4B01D`, Cartagena azul rey `#4169E1`, México verde `#10B981`, España rojo `#E52922`) con un resplandor luminoso suave (`box-shadow`) correspondiente.
