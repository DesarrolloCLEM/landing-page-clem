## 1. Fuente única de áreas

- [ ] 1.1 Crear `src/config/services/areas.ts` con `ServiceArea`, `serviceAreas` (9 áreas, 61 servicios en el orden del documento) y los destinos de la tabla de `design.md` decisión 8. Exportarlo desde `src/config/services/index.ts`. Se verifica contando 9 áreas y 61 servicios, y comparando nombres y orden con la spec.
- [ ] 1.2 Agregar en `areas.ts` la validación de `href` contra `allServices`, `/servicios/` y `/servicios/programas/`, y verificarla: con un slug inválido temporal, `pnpm build` falla con `Servicios por área › <servicio>: destino inexistente <href>`; al revertirlo, el build pasa.

## 2. Menú del sitio principal

- [ ] 2.1 En `src/config/navigation.ts`, añadir `NavGroup` y `groups?` a `NavItem`, y declarar "Nuestros servicios" con `groups` desde `serviceAreas` y `children` con "Programas especiales" y "Todos los servicios". Se verifica con `pnpm lint` y con que los demás ítems del menú queden igual.
- [ ] 2.2 En `src/components/layout/nav-menu.tsx`, pintar el panel de grupos (decisiones 4 y 5): columnas, `break-inside-avoid`, `max-h` con desplazamiento interno, pie y `aria-current` único. Se verifica a 1280 × 720 que el panel no se sale de la ventana y que se llega a "Terapia respiratoria"; que Escape devuelve el foco al botón; y que en `/servicios/especialidades/medicina-interna/` hay un solo `aria-current` en el panel.
- [ ] 2.3 En `src/components/layout/mobile-nav.tsx`, pintar un `<details>` por área dentro de "Nuestros servicios", cerrado por defecto y con filas de al menos 44 px (decisión 6). Se verifica a 375 px que "Pediatría especializada" muestra sus 7 servicios.

## 3. Menú del portafolio

- [ ] 3.1 En `src/features/portfolio/data/portfolio-nav.ts`:
  - Quitar "Nuestros servicios" de `portfolioMainNav`.
  - Crear `portfolioServiceAreas` desde `serviceAreas`, con la validación de `portfolioHref` de la decisión 2, y `portfolioServicesFooter`.
  - Eliminar `portfolioSpecialtyGroups` y `portfolioStandaloneSpecialties`, y eliminar `PortfolioSpecialtyGroup` de `types.ts`.

  Se verifica con `pnpm build`: un `portfolioHref` inválido temporal hace fallar el build con el nombre del servicio, y al revertirlo pasa.
- [ ] 3.2 En `portfolio-nav-menu.tsx`, renombrar el desplegable a "Nuestros servicios", ubicarlo tercero (`slice(0, 2)`), pintar las áreas en `columns-2 lg:columns-3` con pie, quitar "Otras especialidades" y aplicar `aria-current` único. Se verifica a 1280 × 720 que el orden es Inicio, ¿Quiénes somos?, Nuestros servicios, Nueva infraestructura, Historias, y que el panel cabe con desplazamiento interno.
- [ ] 3.3 En `portfolio-mobile-nav.tsx`, usar `portfolioServiceAreas` con el acordeón anidado y el pie, y quitar "Otras especialidades". Se verifica a 375 px que cada área abre sus servicios.

## 4. Verificación

- [ ] 4.1 Ejecutar `pnpm lint && pnpm format:check && pnpm build` y que pase.
- [ ] 4.2 Comprobar en el build que `/servicios/especialidades/alergologia/`, `/servicios/especialidades/fonoaudiologia/` y `/portafolio/especialidades/fonoaudiologia/` responden 200 y que `sitemap.xml` sigue listando las dos primeras.
- [ ] 4.3 Pasar la revisión de `qa` del diff completo: arquitectura (`config` sin importar features), teclado, axe en ambos menús, y capturas a 375, 768, 1280 × 720 y 1440 px de los dos sitios. El veredicto debe ser APROBADO.
