## Context

El motivo está en `proposal.md` y los requisitos en `specs/service-pages/spec.md`.

- **Sitio principal:** sus 43 páginas de detalle usan `ServiceDetail` (`src/features/services/components/service-detail.tsx`): `PageHeader` dividido + `ContentSections` + galería + relacionados + `CtaBand`. Los datos vienen de `src/config/services/`.
- **Portafolio:** sus 38 páginas usan `PortfolioContentPage` + `portfolio-blocks.tsx`, con 14 tipos de bloque. Los más usados son `feature` (83), `cards` (42), `intro` (38), `closing` (35), `banner` (35) y `gallery` (24). Los datos están en `src/features/portfolio/data/`.
- **Componentes existentes que se reutilizan:** `PageHeader`, `CtaBand`, `IconBox`, `StatCard`, `Accordion`, `ImageGallery`, `Card`, `Section`, `Container`, `Heading`, `Text` y `Eyebrow`.
- **Referencia visual aprobada:** la vista previa del 2026-12-14 (Urgencias, Urología y bloque de capacidad), con el velo del hero gris `ink` igual que `home-hero.tsx`: `bg-ink/75` en móvil y `from-ink/85 via-ink/75 via-65% to-ink/10` en `lg`.
- **Fotos de la clínica:** están en `~/Downloads/Portafolio web/`, son 46. El emparejamiento con las imágenes publicadas por correlación de píxeles está en el scratchpad (`match-result.txt`) y el catálogo visual en `catalogo-fotos.md`. La auditoría de nitidez está en `audit-servicios/`.

## Goals / Non-Goals

**Goals:**

- Una base visual común para los dos sitios, con bloques en `components/`, sin acoplar las features entre sí.
- Que la nitidez sea verificable con números, no solo con una revisión visual.
- Reutilizar y extender componentes existentes antes de crear nuevos.

**Non-Goals:**

- Unificar los datos de servicios entre el sitio y el portafolio.
- Cambiar rutas, el SEO por página o los textos.

## Decisions

### 1. Bloques en `components/`, datos en cada feature

Los bloques nuevos son presentacionales: reciben props tipadas y no saben de dónde salen los datos. Van en `src/components/ui/` (piezas) o en `src/components/layout/` (secciones completas).

- **`PhotoHero`** (layout): foto de fondo a todo el ancho con el velo `ink` de la home, eyebrow, `h1`, resumen, acciones y una barra opcional de datos clave. Server Component. Se descarta extender `PageHeader` con más variantes, porque mezclaría tres layouts en un componente. `PageHeader` queda para el hero dividido.
- **`ProcessSteps`** (ui): lista ordenada `<ol>` con un número o ícono por paso. Es horizontal desde `lg` y vertical en móvil.
- **`MediaSplit`** (layout): imagen y texto alternados (`reverse`). Sin imagen, usa una variante con `IconBox` grande y fondo `brand-50`.
- **`IconCardGrid`** (ui): rejilla de tarjetas con `IconBox`, de altura igual (`grid` + `h-full`). La regla de columnas depende de `n`: si `n ≤ 2`, se centra con ancho máximo; si `n` es 3 o múltiplo de 3, va a 3 columnas; si `n` es 4, a 2 en `md` y 4 en `xl`; en otro caso usa `auto-fit` con `minmax`. Así no quedan huérfanas.
- **`MosaicGallery`** (ui): plantillas por número de fotos. Con 1, una sola ancha; con 2, mitad y mitad; con 3, una grande y dos pequeñas; con 4, 2×2; con 5, una grande y 4; con 6 o más, 3 columnas. Usa `next/image` con `sizes` por celda.
- **`SignalList`** (ui): checklist de señales con ícono en una caja de color suave.
- **`HighlightBlock`** (ui): título y cifra o ícono grande sobre `brand-50`. Es el destino de los bloques `feature` que tienen título y no tienen cuerpo.
- **`StatCard`:** pasa a `justify-start`, con la cifra arriba.
- **`CtaBand`:** se reutiliza como cierre en los dos sitios.

### 2. Elección del hero según la foto

La elección se resuelve en los datos: cada página declara su imagen principal con su ancho intrínseco. Un helper puro `heroKind(width)` devuelve `"photo"` si el ancho es de 1600 px o más, `"split"` si es de 1000 px o más, y `"type"` en otro caso.

- Para que el ancho no se escriba a mano, las imágenes locales se importan de forma estática (`import foto from "@/../public/..."`) o se usa un registro de dimensiones generado. Se elige el **import estático** de `next/image`: da `width`, `height` y `blurDataURL` sin scripts nuevos.
- Si en un archivo de datos el import estático resulta incómodo, se admite pasar `{ src, width, height }` explícito. Todo se verifica con la medición de qa.

### 3. Mapeo de bloques del portafolio

`portfolio-blocks.tsx` conserva su API de datos y cambia el render:

- `banner` → `PhotoHero` o hero tipográfico. Los banners 4:1 se retiran de los datos.
- `intro` → se integra en el hero (eyebrow, `h1` y resumen).
- `feature` → `MediaSplit`. Si no tiene imagen o la imagen es de menos de 1000 px, usa la variante con ícono. Si tiene título y no tiene cuerpo, se convierte en `HighlightBlock`.
- `cards` → `IconCardGrid`.
- `gallery` → `MosaicGallery`.
- `closing` → `CtaBand`.
- Nuevo bloque `steps` → `ProcessSteps`. Reemplaza la captura de pantalla de Urgencias, con los 4 pasos que la captura mostraba: Ingreso, Triage, Valoración médica y Atención.

Los otros 8 tipos se ajustan a la nueva escala visual sin cambiar su API.

### 4. `ServiceDetail` del sitio principal

- **Hero:** `PhotoHero` cuando la foto tiene 1600 px o más (unidades y programas con fotos de la clínica). Si no, `PageHeader` dividido.
- **Secciones:** `ContentSections` mapea las secciones existentes, según su `layout`, a `IconCardGrid`, `MediaSplit`, `SignalList` (para listas de señales, como "Cuándo acudir") y `MosaicGallery`.
- **Fondos:** se alternan blanco, `surface` y `brand-50`, no solo blanco y gris.

### 5. Imágenes

- **Sin recomprimir:** los originales de la clínica se copian a `public/images/services/` o `public/images/portafolio/` con nombres en kebab-case y sin tildes. Se mantiene la convención existente de nombres en español por ser contenido.
- **Reemplazo:** cuando el emparejamiento por píxeles da ≥ 0,9, el original reemplaza al publicado, se actualizan las referencias y se borra el `.webp` viejo si queda sin uso.
- **Fotos nuevas:** se ubican según `catalogo-fotos.md` (tema real de cada foto).
- **IA:** las imágenes generadas por IA que no tienen original se retiran, y esa sección usa la variante con ícono. Se deja en el PR una lista de fotos faltantes por especialidad.
- **Calidad:** `next.config.ts` deja solo `images.qualities: [90]`, así todas las imágenes se sirven a 90 y la `quality` por defecto cae en el valor permitido más cercano. Se confirma en `node_modules/next/dist/docs/` antes de cambiarlo.
- **Rostros:** la clínica tiene autorización para las fotos con rostros de pacientes (decisión del usuario del 2026-12-14).

### 6. Home

`welcome-section.tsx`:
- **Total destacado:** 107 camas en una tarjeta principal con degradado de `primary` a `navy`.
- **Desglose:** el resto de cifras con un ícono cada una (cama, pediatría, UCI, urgencias y quirófano).
- **Alineación:** `items-start` para que las dos columnas arranquen juntas.
- **Texto:** el párrafo no se cambia, porque es contenido de la clínica. Se anota en el PR que repite el título.

## Risks / Trade-offs

- **[82 páginas con datos heterogéneos]** → El mapeo de bloques es genérico y qa revisa una muestra por tipo, más la medición automática de nitidez en todas.
- **[El repo crece unos 100 MB]** → Lo aceptó el usuario; no hay LFS.
- **[Rendimiento con calidad 90]** → `sizes` realista y `preload` solo en el hero. Lighthouse lo verifica.
- **[Conflictos con el hero de paquetes]** → Esa parte toca solo `src/config/packages/` y `src/features/packages/`; este change no los toca.

## Migration Plan

La rama `feat/rediseno-servicios` sale de la integración. Al terminar, con qa en verde, se fusiona en `feat/integracion-diciembre`, que luego va a `develop` en un único PR.

## Open Questions

- El desglose de camas (60 + 7 + 14 = 81) no explica el total de 107. Es una pregunta de contenido para la clínica y no cambia el diseño.
