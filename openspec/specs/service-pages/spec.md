# service-pages Specification

## Purpose
Definir cómo se presentan las subpáginas de servicios, especialidades, programas y opciones de hospitalización del sitio principal y del portafolio, para que se vean con la calidad de la home, con fotos nítidas y jerarquía clara.

## Requirements

### Requirement: Hero según la foto disponible

Cada subpágina SHALL abrir con un hero que contenga el `<h1>` visible en el primer pliegue a 1280×720, un resumen y al menos una acción. El tipo de hero SHALL depender de la foto disponible:

- **Foto de 1600 px de ancho o más:** foto de fondo a todo el ancho con velo gris `ink`, igual que la home. En pantallas anchas el velo va en degradado, más opaco del lado del texto. En móvil el velo es uniforme.
- **Foto de entre 1000 y 1599 px:** hero dividido con la foto en 4:3.
- **Sin foto:** hero tipográfico con ícono y color de marca.

Ningún hero SHALL usar banners panorámicos 4:1 ni imágenes con texto incrustado.

#### Scenario: Unidad con foto grande

- **WHEN** se abre `/servicios/urgencias/` o `/portafolio/urgencias/` a 1440 px
- **THEN** el hero muestra la foto del pasillo de urgencias a todo el ancho con el velo gris, y el `<h1>` "Urgencias" y su acción principal quedan visibles sin desplazarse

#### Scenario: Especialidad sin foto propia

- **WHEN** se abre una especialidad del portafolio sin foto de la clínica
- **THEN** el hero es tipográfico, con ícono y color, y no muestra una imagen ampliada ni borrosa

### Requirement: Imágenes nítidas en retina

Ninguna imagen de contenido de estas páginas SHALL mostrarse a un tamaño en CSS mayor que la mitad de la resolución de su archivo de origen, en el lado que limita el recorte, medido a 1440 px y a 375 px de ancho. La foto de fondo de un hero con velo, como la de la home, SHALL tener al menos la resolución del tamaño en CSS en que se muestra (factor 1×), porque el velo oculta la diferencia con 2×. Las imágenes SHALL servirse con calidad 90 y un `sizes` acorde a su ancho real. Los originales que entregó la clínica SHALL guardarse sin recomprimir.

#### Scenario: Medición de nitidez

- **WHEN** qa mide todas las `<img>` de las 82 páginas con DPR 2
- **THEN** ninguna imagen de contenido tiene un factor real menor que 1, calculado como `1 / (2 × max(ancho mostrado / ancho fuente, alto mostrado / alto fuente))`, y ninguna foto de fondo de hero con velo tiene un factor menor que 0,5

### Requirement: Fotos originales de la clínica

Las imágenes publicadas que tienen original en la entrega de la clínica SHALL reemplazarse por ese original. No SHALL quedar en estas páginas capturas de pantalla usadas como imagen, ni imágenes generadas por IA que no hayan sido entregadas por la clínica.

#### Scenario: Original disponible

- **WHEN** una página usaba `portafolio/chatgpt-image-…-410x231.webp` y la clínica entregó su original en alta resolución
- **THEN** la página usa el original y la copia de baja resolución deja de referenciarse

#### Scenario: Pasos de Urgencias

- **WHEN** se abre `/portafolio/urgencias/`
- **THEN** el modelo de atención (Ingreso, Triage, Valoración médica, Atención) es un stepper en HTML legible y accesible, no una imagen

### Requirement: Bloques con jerarquía y sin huecos

Los bloques de contenido SHALL cumplir lo siguiente:
- Las rejillas de tarjetas SHALL tener tarjetas de igual altura por fila y SHALL NOT dejar una tarjeta sola en la última fila.
- Las galerías SHALL adaptar su composición al número de fotos.
- Un bloque con título y sin cuerpo SHALL presentarse como un bloque destacado o integrarse en el bloque vecino, y no como una franja con un título suelto.
- Un bloque de imagen y texto sin una imagen adecuada SHALL usar la variante con ícono.

#### Scenario: Rejilla de una tarjeta

- **WHEN** una sección tiene una sola tarjeta (por ejemplo, "Evaluación neurológica")
- **THEN** la tarjeta ocupa un ancho proporcionado y no queda una tarjeta angosta junto a 3 columnas vacías

#### Scenario: Galería de 5 fotos

- **WHEN** una galería tiene 5 fotos
- **THEN** la composición no deja una foto sola en la última fila

### Requirement: Contenido solo de los datos

Los bloques SHALL renderizarse solo con contenido existente en los datos de la página. Ningún texto visible SHALL inventarse para completar un bloque.

#### Scenario: Página sin preguntas frecuentes

- **WHEN** una página no tiene preguntas frecuentes en sus datos
- **THEN** no se muestra la sección de preguntas frecuentes

### Requirement: Cifras alineadas y total destacado

`StatCard` SHALL alinear la cifra y la etiqueta arriba, de modo que las cifras de una misma fila queden a la misma altura sin importar cuántas líneas ocupe la etiqueta. El bloque de capacidad instalada de la home SHALL presentar "107 camas habilitadas" como cifra principal y el resto como desglose con ícono, alineado con el inicio del bloque de bienvenida.

#### Scenario: Etiquetas de distinta longitud

- **WHEN** en una fila hay una tarjeta con etiqueta de 1 línea y otra de 3 líneas
- **THEN** sus cifras quedan a la misma altura

### Requirement: Accesibilidad y rendimiento

Las páginas rediseñadas SHALL mantener:
- un solo `<h1>` y encabezados sin saltos;
- contraste AA del texto sobre el velo del hero;
- foco visible;
- animaciones solo dentro de `prefers-reduced-motion: no-preference`;
- prerender estático;
- Lighthouse móvil con Accesibilidad 100, Rendimiento ≥ 90 y CLS < 0,1 en una unidad y en una especialidad de cada sitio.

#### Scenario: Lighthouse

- **WHEN** se mide `/servicios/urgencias/` y `/portafolio/especialidades/neurologia/` en el build de producción
- **THEN** Accesibilidad es 100, Rendimiento es ≥ 90 y CLS es < 0,1
