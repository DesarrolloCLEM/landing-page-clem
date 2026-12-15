## Why

El usuario considera que la UI y la UX de casi todas las subpáginas de servicios y especialidades se ven "feas". La auditoría de qa (2026-12-14) lo confirma:

- **Imágenes pixeladas:** 75 de las 82 páginas tienen al menos una imagen pixelada en pantallas retina, y 28 tienen alguna muy pixelada.
- **Portafolio:**
  - En 35 de sus 38 páginas el hero es un banner de 1287×325 px estirado a 723 px de alto, que empuja el título fuera de la pantalla.
  - En Urgencias se usa una captura de pantalla de 721×58 px como imagen.
  - Hay 40 imágenes generadas con IA, de 410 a 1024 px.
- **Sitio principal:** sus 43 páginas son correctas pero planas, con tarjetas blancas idénticas y sin jerarquía.
- **Home:** el bloque "Nuestra capacidad instalada" tiene los números desalineados y no destaca el total.

Ahora la clínica entregó los originales en alta calidad de unas 25 fotos publicadas, más unas 20 fotos nuevas, y aprobó la dirección visual de la vista previa, con el hero en gris como la home.

## What Changes

- **Hero con foto de fondo** a pantalla completa y velo gris `ink`, igual que el de la home. Reemplaza los banners 4:1 del portafolio y se usa en el sitio principal cuando la foto tiene al menos 1600 px de ancho. Si no hay foto suficiente, se usa el hero dividido con foto en 4:3. Si no hay foto, se usa un hero tipográfico con ícono y color.
- **Bloques nuevos y reutilizables** en `components/`:
  - pasos del proceso (stepper en HTML);
  - bloque de imagen y texto alternado;
  - rejilla de tarjetas con ícono, de altura igual y sin huérfanas;
  - galería en mosaico que se adapta al número de fotos;
  - lista de señales o checklist;
  - bloque destacado con cifra o ícono;
  - preguntas frecuentes.
- **Plantillas rediseñadas.** `ServiceDetail` (sitio principal, 43 páginas) y `PortfolioContentPage` con sus bloques (portafolio, 38 páginas) se rehacen con esos bloques. Ambos sitios comparten la misma base visual y cada feature conserva sus datos.
- **Fotos originales de la clínica.** Reemplazan sus copias comprimidas sin recomprimir los originales, y las fotos nuevas se ubican donde aportan. La captura de pantalla de Urgencias pasa a ser un stepper en HTML. Las imágenes de IA sin reemplazo se retiran, y esas secciones usan la variante con ícono.
- **Calidad de imagen.** `next/image` sirve las imágenes con calidad 90 y con un `sizes` realista. Ninguna imagen se muestra más grande que su resolución de origen dividida entre 2 (retina).
- **Home y `StatCard`.** `StatCard` alinea la cifra y la etiqueta arriba, lo que corrige las 5 páginas que lo usan. El bloque de capacidad de la home destaca el total de 107 camas y muestra el desglose con íconos.
- **Textos.** No se inventa contenido. Los bloques nuevos solo aparecen si la página tiene datos para ellos.

## Capabilities

### New Capabilities

- `service-pages`: presentación de las subpáginas de servicios, especialidades, programas y hospitalización en el sitio principal y en el portafolio. Cubre el hero, los bloques, la calidad de imagen y la consistencia entre los dos sitios.

### Modified Capabilities

Ninguna.

## Impact

- **`src/components/ui/` y `src/components/layout/`:** bloques nuevos, `StatCard` y una variante de `PageHeader`.
- **`src/features/services/`:** `service-detail.tsx` y los componentes que usa.
- **`src/features/portfolio/`:**
  - `portfolio-content-page.tsx` y `portfolio-blocks.tsx`;
  - los tipos de bloque;
  - los datos de `data/pages/` y `data/especialidades/` (imágenes y el bloque de pasos de Urgencias).
- **`src/config/services/`:** referencias de imágenes.
- **`src/features/home/`:** `welcome-section.tsx`.
- **`public/images/`:** originales nuevos (unos 100 MB en git, sin LFS). Se retiran las imágenes que queden sin uso.
- **`next.config.ts`:** `images.qualities`.
- **Rutas de `src/app/`:** no cambian. Las 82 páginas siguen prerenderizadas.

## Fuera de alcance

- Fotos nuevas para las especialidades que la clínica no envió: se deja una lista de faltantes.
- Textos nuevos para pasos, preguntas frecuentes o señales que no existan en los datos.
- El hero de los paquetes (va en `add-paquetes-json`), el resto de la home y los menús.
