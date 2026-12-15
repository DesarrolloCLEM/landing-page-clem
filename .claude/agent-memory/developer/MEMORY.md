# Memoria del desarrollador

Trampas del proyecto ya descubiertas: una línea por hecho. No repitas lo que dicen las skills.

- Next 16.5 con `cacheComponents`: consulta `node_modules/next/dist/docs/` antes de usar cualquier API de Next.
- `trailingSlash: true`: las rutas internas terminan en `/`.
- ESLint `react-hooks/immutability` prohíbe reasignar variables (`let n; n += 1`) durante el render: precalcula con `map`/`slice` en vez de contadores.
- `src/config/**` puede importar `src/config/stats.ts` (lint lo permite); `lib/` solo importa `lib/`.
- Grid con hijo de ancho fijo (`style={{width}}`): la columna `auto` desborda en móvil; usa `grid-cols-[minmax(0,1fr)]` de base y `lg:grid-cols-[auto_...]`.
- `heroKind` (src/lib/hero-kind.ts) exige 1600 px para foto; el portafolio usa 1500 en `page-hero.tsx`. Capturas: scripts de puppeteer-core en scratchpad `g5tools/`.
