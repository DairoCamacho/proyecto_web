# media-gallery Specification

## Purpose
Ofrecer una experiencia visual inmersiva mediante carruseles multimedia interactivos, galerías fotográficas de rutas y visor lightbox en pantalla completa para proyectar la adrenalina y los paisajes naturales de Cocorná.

## Requirements

### Requirement: Reproductor multimedia automatizado en sección Hero
El encabezado principal (`HeroSection.jsx`) debe presentar una secuencia alternada de imágenes de alta resolución y videos alojados en CDN/Cloudinary.

#### Scenario: Transición temporizada y control de fin de video
- **GIVEN** que el usuario visualiza la sección Hero de la página principal
- **WHEN** se está reproduciendo un elemento multimedia
- **THEN** las imágenes fijas deben permanecer visibles durante 5 segundos antes de avanzar al siguiente slide, y los elementos de video deben reproducirse con volumen desactivado (autoplay mutado) hasta su evento de finalización (`ended`), avanzando automáticamente al terminar.

### Requirement: Galería general y vista lightbox
La sección de galería (`GallerySection.jsx`) y las vistas de detalle (`TourDetail.jsx`, `ServiceDetail.jsx`) deben permitir la visualización ampliada de fotografías en un modal de superposición oscura.

#### Scenario: Apertura y navegación en lightbox
- **GIVEN** que el usuario hace clic sobre una fotografía de la galería
- **WHEN** se activa el estado del visor ampliado
- **THEN** el sistema debe superponer una capa oscura a pantalla completa, centrar la imagen en alta definición y proveer controles de navegación hacia la imagen anterior, imagen siguiente y cierre del visor mediante la tecla Escape o el botón de cierre.
