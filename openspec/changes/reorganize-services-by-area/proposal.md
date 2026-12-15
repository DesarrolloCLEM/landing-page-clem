## Why

La clínica reorganizó su oferta en el documento "Servicios por área - Clínica La Esperanza": 9 áreas y 61 servicios. Hoy los menús no lo reflejan. El sitio principal muestra 9 enlaces planos en "Nuestros servicios" y el portafolio muestra 8 grupos de especialidades más "Otras especialidades", con una agrupación distinta. El paciente debe encontrar el mismo servicio en el mismo lugar en ambos sitios.

## What Changes

- **Fuente única.** Se crea una fuente única de las 9 áreas y sus 61 servicios en el orden del documento. Cada servicio tiene su destino en el sitio principal y su destino en el portafolio.
- **Sitio principal.** El desplegable "Nuestros servicios" pasa de 9 enlaces planos a un menú grande con las 9 áreas. En móvil cada área es un acordeón. Al pie del panel se mantienen "Programas especiales" y "Todos los servicios". El enlace "Especialidades" (`/servicios/#especialidades`) sale del menú.
- **Portafolio (`/portafolio/`).**
  - El desplegable "Nuestras especialidades" se reemplaza por las 9 áreas y se fusiona con el enlace "Nuestros servicios" en un solo desplegable "Nuestros servicios". Así no conviven dos entradas de servicios.
  - El ancla `#NuestrosServicios` queda como "Ver todos los servicios" al pie del panel, junto a "Programas especiales".
- **Servicios sin página propia** (Vacunación, Mastología, Laboratorio clínico…). Enlazan a la página más cercana que los describe, decisión del usuario del 2026-12-14. Ningún enlace del menú puede quedar roto: el build falla si un destino no existe.
- **Especialidades que no están en el documento.** Psiquiatría, Fonoaudiología, Alergología, Neonatología, Hemodinamia, Medicina del dolor, Radiología intervencionista, Hemato-oncología pediátrica, entre otras, salen del menú. **Sus páginas siguen publicadas y en el sitemap**, así que no hay redirecciones ni URLs perdidas.
- **Se eliminan** `portfolioSpecialtyGroups`, `portfolioStandaloneSpecialties` y el tipo `PortfolioSpecialtyGroup`, que reemplaza la fuente única.

## Capabilities

### New Capabilities

- `services-navigation`: organización de los servicios por área en los menús del sitio principal y del portafolio. Cubre la fuente única, los destinos de cada servicio, el comportamiento del desplegable en escritorio y en móvil, y la garantía de que no haya enlaces rotos.

### Modified Capabilities

Ninguna. Las capacidades existentes (`brand-theme`, `code-architecture`, `contribution-workflow`) no cambian sus requisitos.

## Impact

- **Configuración:** `src/config/services/areas.ts` (nuevo) y su exportación en `src/config/services/index.ts`. `src/config/navigation.ts` añade el tipo de grupo y arma "Nuestros servicios" desde las áreas.
- **Componentes de layout:** `src/components/layout/nav-menu.tsx` (panel de grupos en escritorio) y `src/components/layout/mobile-nav.tsx` (acordeón por área).
- **Feature `portfolio`:**
  - `src/features/portfolio/data/portfolio-nav.ts` y `src/features/portfolio/types.ts`.
  - `src/features/portfolio/components/portfolio-nav-menu.tsx` y `portfolio-mobile-nav.tsx`.
- **Rutas:** no se crean ni se eliminan rutas de `src/app/`. Los menús se ven en todas las páginas de `(site)` y de `portafolio/`.
- **Dependencias:** ninguna nueva.
- **Riesgo de integración:** la rama `feat/paquetes-json`, sin fusionar, también toca `nav-menu.tsx` y `navigation.ts`. La rama que se fusione segunda deberá rebasarse y resolver el conflicto.

## Fuera de alcance

- Crear páginas nuevas para los servicios que no tienen página propia (unos 30). Quedan enlazados a la más cercana.
- Reagrupar el catálogo de `/servicios/`, que hoy usa 4 áreas. Se puede hacer en un change posterior si la clínica lo pide.
- Cambiar el contenido de las páginas de especialidades o unidades.
- Eliminar o redirigir las páginas de las especialidades que salen del menú.
- El pie de página (`footer.tsx` y `portfolio-footer.tsx`), que no lista especialidades.
