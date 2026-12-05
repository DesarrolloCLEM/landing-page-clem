---
name: code-quality
description: Buenas prácticas de código de la landing de Clínica La Esperanza (TypeScript estricto, React 19 y Server Components, nombres, accesibilidad WCAG AA, rendimiento y Core Web Vitals, SEO, manejo de errores, legibilidad). Úsala al escribir, refactorizar o revisar cualquier código de src/.
---

# Buenas prácticas

Complementa a `project-architecture` (dónde va cada cosa) y a `security` (qué no puede pasar). Esta skill trata de **cómo** escribir el código.

## TypeScript

- Modo estricto. Prohibidos `any`, `@ts-ignore` y `as` para forzar tipos; usa `unknown` y estrecha con guardas. `@ts-expect-error` solo con un comentario del motivo.
- Tipa las props con `type` y exporta los tipos que consume otra capa desde `types.ts`.
- Contenido estático con `as const` y `satisfies` para conservar los literales y validar la forma.
- Prefiere uniones discriminadas a banderas booleanas combinables (`{ status: "ok" } | { status: "error"; message: string }`).
- Funciones puras en `lib/`, sin efectos colaterales ni dependencias de React.

## React y Next

- Server Components por defecto. `"use client"` solo en la hoja interactiva más pequeña posible, con props serializables.
- Componentes pequeños con una responsabilidad. Si un archivo pasa de unas 150 líneas o mezcla varias secciones, divídelo.
- Sin estado derivado: calcula durante el render en vez de sincronizar con `useEffect`. `useEffect` solo para sincronizar con sistemas externos.
- `key` estables (id o slug), nunca el índice si la lista puede cambiar.
- Imágenes con `next/image` (`alt` descriptivo en español, `sizes` correcto, `priority` solo en la imagen LCP del hero). Fuentes con `next/font` desde `src/config/fonts.ts`.
- Enlaces internos con `next/link`. Metadata por página con `export const metadata`.
- Antes de usar una API de Next, lee su guía en `node_modules/next/dist/docs/`, porque la versión 16 cambió APIs.

## Plataforma web moderna

- Antes de implementar UI, CSS o JS de cliente, consulta la skill `modern-web-guidance:modern-web-guidance` (plugin de Google Chrome instalado en el proyecto). Prefiere la solución nativa que recomiende (`<dialog>`, `popover`, `:has()`, container queries, view transitions, scroll-driven animations) frente a JS a mano o a una dependencia.
- Las guías se adaptan al proyecto: Tailwind v4 con tokens, Server Components y `"use client"` mínimo. Si una guía choca con una skill del proyecto, gana la del proyecto.

## Nombres y legibilidad

- Código en inglés y textos visibles en español de Colombia (ver `project-architecture`).
- Nombres que dicen qué es, no cómo se implementa: `appointmentSteps` en vez de `arr2`; `isOpen` para booleanos; verbos para funciones (`formatPhone`).
- Sin números ni strings mágicos repetidos: constantes con nombre o `src/config/`.
- Comentarios para el **porqué**, no para el qué. Sin código comentado ni `console.log` olvidados.
- Retornos tempranos en lugar de anidar condiciones.
- No dupliques: si el mismo bloque aparece tres veces, extrae un componente o función. Dos veces, aún no.

## Accesibilidad (WCAG 2.2 AA, obligatoria)

- HTML semántico: un solo `<h1>` por página, encabezados sin saltos de nivel, `<nav>`, `<main>`, `<section aria-labelledby>`, `<button>` para acciones y `<a>` para navegación.
- Todo control interactivo es alcanzable y operable con teclado y tiene foco visible (`focus-visible:`).
- Imágenes informativas con `alt` útil; las decorativas con `alt=""`. Iconos solos con `aria-label` o texto `sr-only`.
- Contraste: solo las parejas AA documentadas en `globals.css`.
- Formularios: `<label>` asociado a cada campo, errores con `aria-describedby` y `aria-invalid`, y anuncio de resultado con `role="status"` o `aria-live`.
- Respeta `prefers-reduced-motion` en animaciones.
- Áreas táctiles de al menos 24×24 px (ideal 44×44 en móvil).

## Rendimiento

- Las rutas de contenido deben salir como `○` (estáticas) en `pnpm build`. Si una pasa a dinámica, justifícalo.
- Nada de JavaScript de cliente para lo que resuelven HTML o CSS (`<details>`, `:hover`, anclas, `scroll-snap`).
- Importa iconos individualmente (`lucide-react`), no la librería entera.
- Evita CLS: dimensiones explícitas en imágenes e iframes, y nada de contenido que empuje al cargar.
- Iframes y contenido bajo el pliegue con carga diferida.

## SEO

- `title` y `description` únicos por página, en español.
- URLs públicas iguales a las del WordPress actual. Si cambia una, se añade la redirección 301 en `src/config/redirects.ts` y se corre `pnpm check:redirects`.
- Datos estructurados solo desde `src/config/structured-data.ts`.
- Al añadir una página, se actualiza `sitemap.ts` si no es automático.

## Manejo de errores

- Las Server Actions devuelven resultados tipados (`{ ok: true } | { ok: false; errors }`) en vez de lanzar errores hacia la UI.
- Mensajes al usuario en español, claros y sin detalles técnicos.
- No te tragues errores en silencio: si capturas, registra sin datos personales (ver `security`).

## Verificación

```bash
pnpm lint && pnpm format:check && pnpm build
```

Un cambio no está terminado con estos comandos en rojo.
