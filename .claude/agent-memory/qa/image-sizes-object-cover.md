---
name: image-sizes-object-cover
description: Imágenes con fill + object-cover en cajas más altas que la foto salen borrosas en móvil si sizes="100vw"; cómo verificarlo
metadata:
  type: project
---

En heros con `next/image` `fill` + `object-cover`, el ancho pintado es `max(ancho de la caja, alto de la caja x proporción de la foto)`. Con `sizes="100vw"` el móvil descarga una variante muy pequeña y la estira (detectado el 2026-12-05 en el hero del home: 375 px a 2x pedía 750w para pintar unos 2177 px).

**Why:** revisar solo el `srcset`, `quality` y el peso no detecta la pérdida de nitidez.

**How to apply:** en CDP, comparar `currentSrc` (parámetro `w`) con `getBoundingClientRect()` del `<img>` a 375 px y DPR 2/3. Revisar otros heros con `object-cover` y `sizes="100vw"`. En local `/_next/image` sin barra final responde 308 (`trailingSlash`): usar `/_next/image/` o `curl -L`.

En heros anchos (1920 x 576, unas 3:1) mover `object-position` hacia arriba para salvar el techo recorta el borde inferior: antes de sugerirlo, calcular las filas visibles a 1920 px. El parallax del home oculta además 80 px arriba.
