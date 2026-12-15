---
name: servicios-por-area
description: 2026-12-14, la clínica pide reorganizar los menús de servicios (portafolio y sitio principal) en 9 áreas; decisiones de enlaces y especialidades que salen
metadata:
  type: project
---

La clínica entregó "Servicios por área - Clínica La Esperanza.md" (9 áreas, ~70 ítems) para reorganizar los menús de servicios.

Decisiones del usuario (2026-12-14):
- Aplica en el portafolio (/portafolio/, desplegable "Nuestras especialidades") **y** en el sitio principal ("Nuestros servicios").
- Ítems sin página propia enlazan a la página más cercana (como ya hacía el portafolio), nunca enlaces rotos.
- Especialidades del menú actual que no están en la lista (Psiquiatría, Fonoaudiología, Alergología, Radiología, Neonatología...) salen del menú pero sus páginas siguen en línea y en el sitemap.
- En producción desde el PR #12 (2026-12-15); change archivado. Spec vigente: openspec/specs/services-navigation.

**Why:** la clínica reorganizó su oferta por áreas; no quieren perder URLs ya compartidas.
**How to apply:** destinos por confirmar con la clínica (Cardiología → Medicina interna, Vacunación → Consulta externa…); se cambian en src/config/services/areas.ts.
