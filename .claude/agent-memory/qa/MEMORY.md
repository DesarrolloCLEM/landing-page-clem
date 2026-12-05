# Memoria del vigilante (QA)

Errores recurrentes que revisar primero y falsos positivos ya descartados (con motivo): una línea por hecho.

## Revisar primero

- Datos personales en `console.*` dentro de Server Actions o de `src/lib/form-delivery.ts`.
- `"use client"` en secciones completas en lugar de islas.
- Imports entre features (los detecta `boundaries`, pero confirma con `pnpm lint`).

## Falsos positivos descartados
- Al subir Next, probar `next dev` en una copia y revisar qué escribe en `AGENTS.md` (16.5 sincroniza bloques gestionados en cada arranque).
