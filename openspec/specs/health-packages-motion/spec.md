# health-packages-motion Specification

## Purpose
Da a las páginas de paquetes integrales animaciones de presentación al nivel de Canva o mejores (entradas, revelados al hacer scroll y transiciones entre páginas) sin sacrificar rendimiento, accesibilidad ni la visibilidad del contenido.

## Requirements

### Requirement: Animación de entrada del hero

Al cargar una página de portafolio, el hero SHALL presentar una secuencia de entrada coreografiada:

- El título aparece palabra por palabra.
- Una franja del color de acento barre y revela el eslogan.
- La foto o el fondo hace un acercamiento lento.
- Los destacados entran en cascada.

La secuencia completa SHALL durar como máximo 1,6 s y no repetirse en bucle, salvo los adornos decorativos de flotación suave.

#### Scenario: Primera carga

- **WHEN** un visitante con movimiento permitido abre una página de portafolio
- **THEN** ve la secuencia de entrada y, al terminar, el hero queda estático y completo

### Requirement: Diapositivas al hacer scroll

Cada paquete SHALL comportarse como una diapositiva al recorrer la página:

- Entra con una escala ligada al scroll (sin bajar la opacidad del texto).
- Sus ítems incluidos se revelan escalonados.
- El precio cuenta hasta su valor una vez visible.

En pantallas de al menos 64 rem de ancho y 58 rem de alto, las diapositivas SHALL apilarse: la siguiente se superpone a la anterior. En pantallas más bajas SHALL entrar animadas sin fijarse, para que una diapositiva fijada nunca tape su propio contenido. Un elemento enfocado dentro de una diapositiva cubierta SHALL quedar visible.

#### Scenario: Recorrido de un portafolio con tres paquetes

- **WHEN** un visitante con una ventana de 1440 × 900 hace scroll por las diapositivas
- **THEN** cada diapositiva entra animada y se apila sobre la anterior, y el precio cuenta hasta el valor final

#### Scenario: Ventana baja de portátil

- **WHEN** un visitante con una ventana de 1366 × 768 hace scroll por las diapositivas
- **THEN** las diapositivas entran animadas pero no se fijan, y ningún contenido queda tapado

#### Scenario: Foco en una diapositiva cubierta

- **WHEN** un usuario de teclado enfoca con Shift+Tab un botón de una diapositiva cubierta por la siguiente
- **THEN** la diapositiva enfocada se muestra por encima y el botón es visible

### Requirement: Transición entre índice y portafolio

Al navegar desde una tarjeta del índice a su portafolio, la imagen o el fondo de la tarjeta SHALL transformarse en el hero de la página de destino mediante una transición de elemento compartido.

#### Scenario: Clic en una tarjeta

- **WHEN** un visitante pulsa la tarjeta de "Crecer Bien" en el índice
- **THEN** la imagen de la tarjeta se expande hacia el hero de `/paquetes-integrales/crecer-bien/`

### Requirement: Movimiento reducido y degradación

Con `prefers-reduced-motion: reduce`, sin soporte de animaciones ligadas al scroll o al imprimir, SHALL ocurrir lo siguiente:

- Se desactivan todas las animaciones de las páginas de paquetes.
- El contenido se muestra completo desde el primer render.
- El precio muestra su valor final.

Ningún contenido SHALL depender de una animación para hacerse visible.

#### Scenario: Movimiento reducido

- **WHEN** un visitante con movimiento reducido abre una página de portafolio
- **THEN** ve todo el contenido inmediatamente y sin animaciones

#### Scenario: Navegador sin animaciones ligadas al scroll

- **WHEN** el navegador no soporta `animation-timeline`
- **THEN** las diapositivas y sus ítems se ven completos y sin animación de scroll

### Requirement: Presupuesto de rendimiento

Las animaciones de las páginas de paquetes SHALL cumplir lo siguiente:

- No agregan librerías de animación.
- No agregan más JavaScript de cliente que el ya existente en el sitio.
- No causan cambios de layout (CLS = 0 atribuible a animaciones).
- Animan solo `transform`, `opacity`, `clip-path` o `filter`.

Lighthouse móvil de una página de portafolio SHALL mantener Rendimiento ≥ 90 y Accesibilidad = 100.

#### Scenario: Medición de una página de portafolio

- **WHEN** se mide `/paquetes-integrales/latidos-de-vida/` con Lighthouse móvil en build de producción
- **THEN** obtiene Rendimiento ≥ 90, Accesibilidad 100 y CLS 0
