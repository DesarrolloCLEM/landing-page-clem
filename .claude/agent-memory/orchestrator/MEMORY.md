# Memoria del orquestador

Índice de hechos persistentes: una línea por hecho, `- [Título](archivo.md): resumen` cuando haya detalle aparte. Solo lo que no está en el código ni en git.

## Decisiones del usuario

- 2026-12-05: Equipo de agentes creado. El orquestador (Opus) es el hilo principal y delega en explorer (Haiku), developer (Sonnet) y qa (Sonnet). Sin merges ni push forzado.
- [Servicios por área](project_servicios_por_area.md): 2026-12-14, 9 áreas en portafolio y sitio; ítems sin página → más cercana; apilada sobre paquetes

- [Paquetes desde JSON](project_paquetes_json.md): 2026-12-05, 10 portafolios en JSON+Zod, página c/u, crecerá, panel futuro, CTA WhatsApp

- [Rediseño de servicios](project_rediseno_servicios.md): 2026-12-14, 82 subpáginas + StatCard; usar fotos de la clínica, íconos donde falten, rostros autorizados

## Preferencias de trabajo

- [Mensajes a Mariana](feedback_mensajes_mariana.md): resúmenes por WhatsApp en el estilo casual del usuario, sin que parezca IA

- [Integración y PDFs de Canva](feedback_integracion_y_pdfs.md): commits directos en feat/integracion-diciembre; PDFs de Canva ~65 MB → reducir a ~5 MB

- [GitHub: cuenta camiloparrax8](reference_github_cuenta.md): push/PR de este repo con su token por comando; la activa (Vyrtium) da 403

- [MD de la clínica = fuente de verdad](feedback_md_clinica_fuente_verdad.md): solo se actualiza lo que el MD cubre; el resto queda tal cual

## Lecciones de delegación

- Worktree compartido con agentes en paralelo: antes de commitear, `git diff --cached --stat`; sus `git rm`/`git add` ya están en el índice y se cuelan (pasó 2026-12-14, se rehízo con reset --soft + restore --staged).

- Capturas: pedir viewport de alto real + scroll real; la captura de página completa deja opacity 0 por `motion-stagger`/`view()` (falso hueco en blanco).
- Al sobrescribir colores de `buttonVariants`, sobrescribir también `hover:bg-*` (si no, sobrevive `hover:bg-primary-dark` y rompe contraste).
- Builds en paralelo: un solo `.next` por árbol; el segundo developer va con `isolation: "worktree"`.
- El scratchpad se borra entre días: no dejar ahí nada que el usuario necesite volver a abrir.
