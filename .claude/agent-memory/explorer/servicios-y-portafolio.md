---
name: servicios-y-portafolio
description: Dónde viven los datos de servicios (sitio principal) y del micrositio /portafolio, y qué componentes de menú los consumen
metadata:
  type: reference
---

- Datos del catálogo de servicios del sitio principal: `src/config/services/` (`units.ts`, `specialties.ts`, `programs.ts`, `hospitalization.ts`, `catalog.ts` con `allServices` y `catalogGroups`). `src/features/services/` solo renderiza.
- Los `id` de sección de unidades están en `units.ts` (p. ej. `especialidades` en hospitalización y consulta externa). Los ids de los grupos del catálogo son `unidades`, `especialidades`, `especialidades-<area>`, `programas`.
- Datos del portafolio: `src/features/portfolio/data/` (`portfolio-pages.ts`, `portfolio-specialties.ts`, `portfolio-nav.ts`). Las páginas `diagnostico` y `cuidado-critico` del portafolio no tienen anclas.
- Menú principal: `src/config/navigation.ts` (`NavItem.children` tipado como `NavLink[]`, sin anidación). Lo renderizan `src/components/layout/nav-menu.tsx` y `mobile-nav.tsx`. El footer usa `footerNav`, no hijos.
- Sin tests de enlaces de menú. `scripts/check-redirects.mjs` solo valida redirecciones; `src/app/sitemap.ts` usa `serviceHrefs()`.
- No existe `MANY_CHILDREN` en el repo.

**Why:** atajos para no repetir la exploración de rutas y datos de servicios.
**How to apply:** verificar antes de usar; si cambia la estructura de `src/config/services/`, actualizar esta nota.
