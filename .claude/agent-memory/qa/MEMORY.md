# Memoria del vigilante (QA)

Errores recurrentes que revisar primero y falsos positivos ya descartados (con motivo): una línea por hecho.

## Revisar primero

- Datos personales en `console.*` dentro de Server Actions o de `src/lib/form-delivery.ts`.
- `"use client"` en secciones completas en lugar de islas.
- Imports entre features (los detecta `boundaries`, pero confirma con `pnpm lint`).

## Falsos positivos descartados
