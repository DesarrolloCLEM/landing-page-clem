# Memoria del vigilante (QA)

Errores recurrentes que revisar primero y falsos positivos ya descartados (con motivo): una línea por hecho.

## Revisar primero

- Datos personales en `console.*` dentro de Server Actions o de `src/lib/form-delivery.ts`.
- `"use client"` en secciones completas en lugar de islas.
- Imports entre features (los detecta `boundaries`, pero confirma con `pnpm lint`).
- Al subir Next, probar `next dev` en una copia y revisar qué escribe en `AGENTS.md` (16.5 sincroniza bloques gestionados en cada arranque, salvo con `experimental.agentUpgrade: false`).

- [Nitidez con fill + object-cover](image-sizes-object-cover.md): `sizes="100vw"` deja borroso el hero en móvil; comparar `w` pedido con el ancho pintado.

- [Animaciones ligadas al scroll](scroll-animations-checks.md): `view()` + `overflow-hidden` inerte, opacity inicial 0.4 baja a11y, foco oculto bajo sticky.

## Falsos positivos descartados

- [Verificación de CSP y cabeceras](csp-headers-verification.md): `next start` no pone `headers()` en las redirecciones (en Vercel sí, verificado); el 404 de `/_vercel/insights/script.js` en local es normal.
- [Menús: cierre por blur y falsos positivos](feedback_menus_teclado_blur.md) — el menú del portafolio no cierra al tabular fuera; tsc/LayoutProps y axe region son ruido
