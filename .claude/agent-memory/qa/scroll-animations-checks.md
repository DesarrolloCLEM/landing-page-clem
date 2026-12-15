---
name: scroll-animations-checks
description: Trampas verificadas de animation-timeline view(), sticky apilado y Lighthouse en las páginas de paquetes (pkg-*) y similares
metadata:
  type: feedback
---

- `view()` dentro de un ancestro con `overflow-hidden` NO funciona: ese ancestro pasa a ser el scroller y el progreso queda en `finished` (opacity 1 siempre). Usar `overflow-clip`. Se detecta con CDP: `li.getAnimations()[0].effect.getComputedTiming().phase` debe ser `before` si el elemento está bajo el pliegue.
- Una animación ligada al scroll que arranca en `opacity` entre 0 y 1 (p. ej. 0.4) en un bloque con texto baja Lighthouse Accesibilidad (color-contrast mide el estado inicial al cargar). El precedente `motion-reveal` arranca en `opacity: 0`.
- Diapositivas `sticky` apiladas: el foco por teclado en una diapositiva cubierta queda oculto (WCAG 2.4.11); mitigar con `.pkg-slide:focus-within { z-index }`. Verificar con `document.elementFromPoint` sobre el elemento enfocado.
- `html { scroll-padding-top: 6rem }` se suma a `scroll-mt-*`: el salto por ancla aterriza más abajo de lo necesario (no tapa, solo desperdicia espacio).
- `pnpm lint` a nivel raíz falla si existe `.claude/worktrees/*/.next` sin ignorar; correr `pnpm exec eslint src` para separar ruido de entorno.
- Lighthouse con `npx -y lighthouse` funciona con `CHROME_PATH` de Google Chrome; la corrida 1 sale ruidosa (TBT alto) por descarga de npx: usar la mediana.
- Detener solo el servidor por su pid; `pkill` amplio lo bloquea el clasificador de permisos.
