# Memoria del desarrollador

Trampas del proyecto ya descubiertas: una línea por hecho. No repitas lo que dicen las skills.

- Next 16.5 con `cacheComponents`: consulta `node_modules/next/dist/docs/` antes de usar cualquier API de Next.
- `trailingSlash: true`: las rutas internas terminan en `/`.
- ESLint `react-hooks/immutability` prohíbe reasignar variables (`let n; n += 1`) durante el render: precalcula con `map`/`slice` en vez de contadores.
- `src/config/**` puede importar `src/config/stats.ts` (lint lo permite); `lib/` solo importa `lib/`.
