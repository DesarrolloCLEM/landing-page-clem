---
name: menus-desplegables-cierre-por-blur
description: Los paneles de menú del portafolio no cierran al salir el foco con Tab; revisar onBlur en cada desplegable nuevo
metadata:
  type: feedback
---

Al revisar menús desplegables con isla cliente, comprobar que el panel se cierra cuando el foco sale por Tab (`onBlur` con `relatedTarget` en el `li`). El de `src/components/layout/nav-menu.tsx` lo hace; el de `src/features/portfolio/components/portfolio-nav-menu.tsx` no (ya faltaba antes de `reorganize-services-by-area`).

**Why:** con el panel abierto, el siguiente Tab cae en elementos de la página tapados por el panel (WCAG 2.4.11 foco no oculto). Se midió con `elementFromPoint` sobre el elemento enfocado.

**How to apply:** en toda revisión de menús, tabular más allá del último enlace del panel y verificar `aria-expanded=false` y que el foco no quede cubierto. Al probar Escape, no abrir con Enter si el panel ya quedó abierto (Enter lo alterna y falsea el resultado).

Falsos positivos descartados: `tsc --noEmit` falla por `LayoutProps`/`PageProps` si no existe `.next/types`; son globales generados por `next build` y también aparecen en `feat/paquetes-json`. Tras un build, `tsc` pasa. axe `region` sobre `.lg\:block` no viene de los menús.
