# Memoria del orquestador

Índice de hechos persistentes: una línea por hecho, `- [Título](archivo.md): resumen` cuando haya detalle aparte. Solo lo que no está en el código ni en git.

## Decisiones del usuario

- 2026-12-05: Equipo de agentes creado. El orquestador (Opus) es el hilo principal y delega en explorer (Haiku), developer (Sonnet) y qa (Sonnet). Sin merges ni push forzado.
- [Servicios por área](project_servicios_por_area.md): 2026-12-14, 9 áreas en portafolio y sitio; ítems sin página → más cercana; apilada sobre paquetes

- [Paquetes desde JSON](project_paquetes_json.md): 2026-12-05, 10 portafolios en JSON+Zod, página c/u, crecerá, panel futuro, CTA WhatsApp

## Preferencias de trabajo

## Lecciones de delegación

- Capturas: pedir viewport de alto real + scroll real; la captura de página completa deja opacity 0 por `motion-stagger`/`view()` (falso hueco en blanco).
- Al sobrescribir colores de `buttonVariants`, sobrescribir también `hover:bg-*` (si no, sobrevive `hover:bg-primary-dark` y rompe contraste).
- Builds en paralelo: un solo `.next` por árbol; el segundo developer va con `isolation: "worktree"`.
- El scratchpad se borra entre días: no dejar ahí nada que el usuario necesite volver a abrir.
