---
name: folder-structure
description: Mapa completo de carpetas del repositorio de la landing de Clínica La Esperanza (raíz, src/, .claude/, openspec/, public/, scripts/, assets/) y reglas de dónde va cada archivo nuevo. Úsala antes de crear, mover o renombrar cualquier archivo o carpeta del repositorio, incluidos agentes, skills, memoria y configuración. Para el detalle interno de src/ remite a project-architecture.
---

# Estructura de carpetas

```
landing-page-clem/
├── .claude/                   # Configuración de Claude Code (versionada salvo lo indicado)
│   ├── settings.json          # Permisos y agente principal del equipo (compartido)
│   ├── settings.local.json    # Ajustes personales (NO se versiona)
│   ├── agents/                # Subagentes: orchestrator, explorer, developer, qa
│   ├── agent-memory/<agente>/ # Memoria persistente de cada agente (MEMORY.md + notas)
│   ├── skills/<skill>/        # SKILL.md + references/ opcionales
│   └── commands/<grupo>/      # Comandos slash (/opsx:*)
├── openspec/
│   ├── config.yaml            # Contexto y reglas del proyecto para OpenSpec
│   ├── specs/<capability>/    # Specs vigentes (fuente de verdad del comportamiento)
│   └── changes/<change>/      # Changes en curso; archive/ para los terminados
├── src/                       # Código de la app → ver skill project-architecture
├── public/                    # Estáticos servidos tal cual en la URL raíz (logos, PDFs públicos)
├── assets/                    # Material fuente que NO se sirve (originales, exportaciones de diseño)
├── scripts/                   # Scripts de Node de mantenimiento (*.mjs), p. ej. check-redirects
├── AGENTS.md / CLAUDE.md      # Instrucciones del proyecto para agentes (CLAUDE.md importa AGENTS.md)
├── README.md
└── *.config.* / tsconfig.json # Configuración de herramientas en la raíz
```

## Dónde va cada cosa nueva

| Quiero agregar... | Va en |
|---|---|
| Una página o sección | `src/app/(site)/<slug-en-español>/page.tsx` + `src/features/<feature>/` (skill `create-feature`) |
| Un componente genérico | `src/components/ui/` o `src/components/layout/` (skill `create-ui-component`) |
| Datos globales del sitio (nav, contacto, horarios) | `src/config/<tema>.ts` |
| Una utilidad pura | `src/lib/<nombre-kebab>.ts` |
| Una imagen o PDF que se enlaza públicamente | `public/` (en subcarpeta por tipo: `public/images/`, `public/documents/`) |
| Un original de diseño o una imagen fuente | `assets/` |
| Un script de mantenimiento o verificación | `scripts/<nombre>.mjs` + entrada en `package.json` |
| Un subagente | `.claude/agents/<nombre-kebab>.md` |
| Una skill | `.claude/skills/<nombre-kebab>/SKILL.md` (+ `references/*.md` si pasa de unas 200 líneas) |
| Una propuesta de cambio funcional | `openspec/changes/<change>/` vía `/opsx:propose` |

## Reglas

- **Nombres** de carpetas y archivos en `kebab-case` e inglés, **excepto** los segmentos de `src/app/`, que conservan los slugs en español de las URLs públicas.
- No crees carpetas genéricas tipo `utils/`, `helpers/`, `common/` o `misc/`. Si no sabes dónde va, probablemente es `lib/` (puro), `config/` (datos) o `components/` (UI).
- No crees archivos sueltos en `src/` fuera de las carpetas definidas: ESLint (`boundaries/no-unknown-files`) falla.
- Nada sensible en `public/`: todo lo que está ahí es descargable por cualquiera.
- Archivos que no se versionan: `.env*` (salvo `.env.example`), `.claude/settings.local.json`, `.next/`, `node_modules/`.
- Al mover o renombrar, actualiza los imports y las referencias en skills y docs (`grep -r` del nombre antiguo).
- Las skills se escriben en español, con un `description` que diga **cuándo** usarlas; los nombres de carpeta, en inglés `kebab-case`.
