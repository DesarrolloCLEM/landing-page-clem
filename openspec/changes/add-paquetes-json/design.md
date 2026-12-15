# Design

## Context

Motivación y alcance: ver `proposal.md`. Requisitos: ver `specs/`.

### Estado actual

- `healthPackages` (3 entradas con enlace a AppCLEM) vive en `src/config/site.ts:94-124` y lo consumen tres lugares:
  - `navigation.ts:46-53`: el submenú.
  - `features/app-clem/components/packages-page.tsx`: el índice actual.
  - `config/services/programs.ts`: la función `packageHref(slug)`, usada en 3 tarjetas de "Chequeos médicos preventivos" que ya nombran los 7 portafolios.
- Las reglas de ESLint `boundaries` imponen el orden `app → features → components → config/lib`, y `config` solo puede importar `lib`. Como la navegación vive en `config`, los datos de paquetes **no pueden** vivir en una feature.
- `NavMenu` y `MobileNav` son islas cliente que solo importan el **tipo** `NavItem` desde `config/navigation`. Los datos les llegan por props desde `Header`, que es un Server Component.
- Sistema de movimiento (`add-scroll-motion` y `add-portafolio-cinematico`):
  - CSS puro dentro de `@media (prefers-reduced-motion: no-preference)` y `@supports (animation-timeline: view())`.
  - Un tope de 5 KB de JS y ninguna librería de animación.
  - Las animaciones ligadas al scroll ignoran `animation-delay`; el escalonado se hace desplazando `animation-range`.
  - Piezas reutilizables:
    - `CountUp` (isla cliente que entiende `"$1.000.000"`).
    - `transitionName(href)` en `src/lib/transition-name.ts`.
    - `<ViewTransition>` en `PageHeader` y en las tarjetas de servicio.
- WhatsApp de citas: `contact.whatsappAppointments.href` (`https://wa.me/573173721211`) en `site.ts`.
- Fuente del contenido:
  - Un documento Markdown exportado de Word, con 10 portafolios.
  - 6 portadas de Canva (PNG, 1217–1920 px de ancho) con texto incrustado.
  - Faltan portadas para Mujer Sana, Chequeo Ejecutivo, Listo para Entrenar y Esperando Juntos.

## Goals / Non-Goals

**Goals:**

- Agregar un portafolio = agregar un JSON. Ningún otro archivo cambia.
- Un solo esquema como fuente de verdad del tipo TS, la validación del build y el JSON Schema del futuro panel.
- Páginas con presencia de "presentación Canva" y animaciones de igual o mayor calidad, sin JavaScript nuevo.

**Non-Goals:**

- El panel administrativo, la persistencia remota o un CMS.
- Generalizar el sistema de "diapositivas" a otras páginas del sitio.

## Decisions

### 1. Los datos viven en `src/config/packages/`

```text
src/config/packages/
  schema.ts                  # Zod: portfolioSchema, packageSchema, theme/icon enums, PORTFOLIO_SCHEMA_VERSION
  load-portfolios.ts         # "server-only": descubre, valida y ordena
  index.ts                   # API pública: getPublishedPortfolios(), getPortfolio(slug), packageHref(slug), tipos
  portfolio.schema.json      # JSON Schema generado (versionado)
  portfolios/
    bienestar-digestivo.json
    crecer-bien.json
    ...
```

- **Por qué en `config`:** la navegación (en `config`) y `programs.ts` necesitan los datos, y `config` no puede importar features. La feature `packages` solo pinta.
- *Alternativa descartada:* `content/` en la raíz. Agrega una carpeta nueva a `folder-structure` y obliga a leer fuera de `src/` sin beneficio claro. Cuando exista el panel, la fuente se cambiará detrás de `load-portfolios.ts`.

### 2. Descubrimiento con `fs` en build, protegido con `server-only`

`load-portfolios.ts` hace lo siguiente:

- Lee `portfolios/*.json` con `node:fs`, usando `path.join(process.cwd(), "src/config/packages/portfolios")`.
- Parsea cada archivo con `portfolioSchema.safeParse`.
- Valida la unicidad de slugs y de ids, y que las referencias `includes` apunten a paquetes existentes (`superRefine`).
- Filtra `published` y ordena por `order` y luego por `name` con `localeCompare("es")`.
- Memoriza el resultado a nivel de módulo, para leer una sola vez por proceso de build.
- Si algún archivo falla, lanza un `Error` con `archivo › ruta.del.campo: mensaje` para todos los errores juntos.

`import "server-only"` evita que una isla cliente lo arrastre por error. `navigation.ts` construye `mainNav` con `getPublishedPortfolios()`. Esto es seguro porque las islas solo importan el tipo, y el desarrollador debe verificar que ninguna isla importe valores de `navigation.ts`.

- *Alternativa descartada:* un índice con `import x from "./portfolios/x.json"` por cada archivo. Rompe el objetivo de "solo agregar un JSON".
- *Alternativa descartada:* `require.context`, porque su soporte en Turbopack no está garantizado.
- El desarrollador debe confirmar en `node_modules/next/dist/docs/` que leer `fs` durante el prerender con `cacheComponents: true` no requiere `"use cache"`. Si lo requiere, se envuelve la lectura en una función con `"use cache"`.

### 3. El esquema (Zod v4)

```ts
const PORTFOLIO_SCHEMA_VERSION = 1;

theme   = z.enum(["coral", "sky", "rose", "lavender", "sand", "teal", "crimson", "navy", "lime", "gold"])
icon    = z.enum([...lista cerrada de nombres de lucide: "heart-pulse", "stethoscope", "baby", "shield-check", ...])
localImage = z.object({ src: z.string().regex(/^\/images\/[\w\-/]+\.(webp|jpg|jpeg|png|avif)$/), alt: z.string().min(1) })

packageSchema = z.strictObject({
  id: kebab, name, audience?: string, price: z.number().int().positive().nullable(),
  description?: string, includes?: kebab /* id de otro paquete */, items: z.array(z.strictObject({ title, detail? })).min(1)
})

portfolioSchema = z.strictObject({
  $schema?: string, schemaVersion: z.literal(1), slug: kebab, published: boolean, order: int,
  name, tagline, description, theme, highlights?: array(1..4) of { icon, label },
  heroImage?: localImage, shareImage?: localImage,
  brochure?: z.strictObject({ src: z.string().regex(/^\/documentos\/paquetes\/[a-z0-9-]+\.pdf$/), sizeBytes: z.number().int().positive() }),
  packages: array(min 1) of packageSchema
})
```

- Todos los campos llevan `.describe("…")` en español, y esas descripciones pasan al JSON Schema.
- `z.strictObject` rechaza campos desconocidos. Esto atrapa errores de tipeo del futuro panel.
- **Los temas son una lista cerrada**, nunca un color hex en el JSON. Cada tema corresponde a tokens en `globals.css`, así que se cumple `brand-theme` (nada de hex en componentes) y el panel ofrecerá un selector.
- **Los íconos son una lista cerrada** (`Record<IconName, LucideIcon>` en la feature): el JSON no puede inyectar componentes arbitrarios.
- Los textos se renderizan como hijos de JSX y nunca con `dangerouslySetInnerHTML`: no hay riesgo de XSS.

### 4. JSON Schema generado con un script

`scripts/generate-packages-schema.mjs` importa `schema.ts` y escribe `portfolio.schema.json` con `z.toJSONSchema(portfolioSchema, { target: "draft-2020-12" })`. La entrada en `package.json` es `"packages:schema"`.

- El script corre con el soporte nativo de TypeScript de Node (`node --experimental-strip-types` o sin flag si la versión lo trae por defecto). Si eso no funciona, `schema.ts` se escribe sin sintaxis exclusiva de TS que impida el strip.
- Cada JSON incluye `"$schema": "../portfolio.schema.json"` para tener autocompletado en VS Code.

### 5. Tokens de tema en `globals.css`

Por cada tema se definen `--color-pkg-<tema>` (acento), `--color-pkg-<tema>-soft` (fondo) y `--color-pkg-<tema>-ink` (texto sobre el acento, que cumple AA).

- Los valores salen de las portadas: naranja digestivo, celeste y rosa infantil, azul pastel maternidad, azul acero urología, gris cálido embarazo, rojo y azul cardio, etc.
- La feature aplica el tema con una clase `data-theme`/`pkg-theme-<tema>` que reasigna variables locales (`--pkg-accent`, `--pkg-soft`, `--pkg-ink`). Los componentes usan `bg-(--pkg-accent)`, nunca hex.
- Se verifica el contraste de cada par texto/fondo usado (spec: accesibilidad).

### 6. Feature `src/features/packages/`

```text
components/
  packages-index-page.tsx      # hero corto + grid de PortfolioCard + nota de precios + CtaBand
  portfolio-card.tsx           # tarjeta con imagen/fondo de tema, nombre, eslogan, # paquetes, "desde"
  portfolio-page.tsx           # compone hero + slides + CTA final
  portfolio-hero.tsx           # hero tipo portada Canva
  package-slide.tsx            # una "diapositiva" por paquete
  package-cta.tsx              # enlace WhatsApp (ExternalLink) con mensaje prellenado
  theme-decor.tsx              # adornos SVG decorativos por tema (aria-hidden)
lib/ (dentro de la feature)
  format-price.ts              # Intl.NumberFormat("es-CO") → "$1.000.000" / "Precio a consultar"
  whatsapp-href.ts             # `${contact.whatsappAppointments.href}?text=${encodeURIComponent(msg)}`
data/packages-copy.ts          # textos fijos de la UI (títulos, nota de precios, etiqueta del CTA)
index.ts                       # exporta PackagesIndexPage, PortfolioPage
```

- Rutas:
  - `src/app/(site)/paquetes-integrales/page.tsx` renderiza `<PackagesIndexPage />`.
  - `src/app/(site)/paquetes-integrales/[slug]/page.tsx` define `generateStaticParams` desde `getPublishedPortfolios()`, `ensureStatic = "navigation"` (en Next 16.5, `dynamicParams` no está disponible con Cache Components; un slug desconocido cae en `notFound()`), `generateMetadata` y llama a `notFound()`. Antes hay que consultar la guía de rutas dinámicas y metadata de Next 16.5 en `node_modules/next/dist/docs/`, porque los `params` son una Promise.
- Se elimina `PackagesPage` de `app-clem` y su texto `packagesPage` en `data/app-clem.ts`.

### 7. Diseño visual de la página de portafolio ("presentación")

- **Hero:** ocupa casi toda la altura (`min-h-[min(100svh,56rem)]`), en dos columnas en escritorio y apilado en móvil.
  - A la izquierda:
    - El nombre en tipografía de títulos muy grande, con una palabra en acento.
    - Una franja con el eslogan sobre el color de acento, imitando las "píldoras" de Canva.
    - La descripción.
    - Los destacados como fila de íconos dentro de círculos suaves, con su etiqueta.
  - A la derecha, la foto limpia (`heroImage`) con `next/image` `priority` y máscara redondeada orgánica. Sin foto, se usa una composición de formas del tema (blobs y adornos SVG).
- **Barra de paquetes:** una navegación de anclas fija bajo el hero ("Esencial · Integral") para saltar entre diapositivas. Es CSS `sticky`, sin JS.
- **Diapositivas:** tarjetas grandes de 16:9 en escritorio, con fondo `--pkg-soft` y número grande de fondo ("01").
  - A la izquierda: nombre (`h2`), audiencia como etiqueta, precio enorme con `CountUp`, descripción y CTA.
  - A la derecha: los ítems incluidos como lista con íconos de check en acento. Si el paquete declara `includes`, la lista abre con "Incluye todo lo de *X*, más:".
- **Cierre:** una banda con "¿Tienes dudas? Escríbenos" (WhatsApp general), la nota "Precios sujetos a cambio sin previo aviso" y enlaces a otros portafolios (los 3 siguientes por `order`).

### 8. Animaciones ("tipo Canva o mejor") sin JavaScript nuevo

Todas las reglas `pkg-*` viven en un bloque propio de `globals.css`, bajo `screen and (prefers-reduced-motion: no-preference)`, y las ligadas al scroll además bajo `@supports (animation-timeline: view())`. `@media print` las anula.

| Efecto Canva | Implementación |
|---|---|
| "Rise" palabra por palabra en el título | Cada palabra va en un `span` con `overflow: clip` y la clase `pkg-word`, con un `--i` como índice. La animación es `translateY(105%)` → 0, de 600 ms, con `animation-delay: calc(var(--i) * 60ms)` (de carga, no de scroll, así que el delay sí aplica). |
| "Block reveal" en el eslogan | Un pseudo-elemento `::after` en acento hace `scaleX` 0→1→0 con `transform-origin` cambiando, y el texto aparece con `clip-path: inset(0 100% 0 0)` → `inset(0)`. Dura unos 900 ms. |
| "Ken Burns" en la foto | `scale(1.12)` → `scale(1)` en 1,6 s, más un leve parallax con `animation-timeline: scroll(root)` al salir. |
| "Pop" en cascada de los destacados | `scale(.6)` y opacidad → 1, con `cubic-bezier(.34,1.56,.64,1)` (rebote) y delay escalonado. |
| Adornos flotantes | Las formas SVG del tema flotan con `translateY` de ±6 px, en 6 s de ida y vuelta. Es el único bucle permitido: es decorativo y se apaga con movimiento reducido. |
| Transición de diapositiva | `.pkg-slide` usa `animation-timeline: view()` con `animation-range: entry 0% cover 30%`: escala de 0,92 a 1 desde el borde superior (sin opacidad, para no bajar el contraste). Con ≥ 64 rem de ancho y ≥ 58 rem de alto (decisión del usuario del 2026-12-12: en pantallas más bajas una diapositiva fijada taparía su contenido), `position: sticky` con `top` creciente (`--i`), de modo que cada diapositiva se apila sobre la anterior. Es el patrón `cine-stack-item`, más `:focus-within { z-index: 1 }` para que el foco no quede tapado (WCAG 2.4.11). |
| Ítems que entran escalonados | Cada `li` usa `animation-timeline: view()` con un rango desplazado por `--i` (`entry calc(var(--i)*4%) ...`), según la lección de `add-scroll-motion`. |
| Precio que "cuenta" | Se reutiliza `CountUp`, sin JS nuevo. |
| Transición entre páginas | Un `<ViewTransition name={transitionName(href)} share="auto" default="none">` envuelve la imagen o el fondo de `PortfolioCard` y la del hero. Se reutiliza el patrón de `PageHeader`. |

Restricciones:

- Solo se animan `transform`, `opacity`, `clip-path` y `filter`.
- La duración máxima es de 1,6 s y no hay bucles salvo los adornos.
- El estado base, sin animación, es el contenido completo y visible.

### 9. Navegación escalable

- `mainNav` deriva los hijos de "Paquetes integrales" de los datos con `label: portfolio.name` y `href: /paquetes-integrales/<slug>/`, sin `external`.
- `NavMenu`: cuando un submenú tiene más de 8 hijos, el panel usa `grid-cols-2` (o 3 a partir de `xl`), con `max-h-[calc(100svh-var(--header-h))]` y `overflow-y-auto`. No se toca el comportamiento de teclado existente; solo se ajustan las clases del panel. Se sigue la skill `create-ui-component`.
- `MobileNav`: el acordeón ya hace scroll vertical. Solo se verifica con 20 ítems.

### 10. Enlaces, sitemap y redirecciones

- `sitemap.ts` agrega `getPublishedPortfolios().map(p => "/paquetes-integrales/" + p.slug + "/")`.
- `redirects.ts`: `/latidos-de-vida` y `/mujer-sana` pasan a su página propia. `scripts/check-redirects.mjs` debe seguir pasando.
- `programs.ts`: `packageHref(slug)` pasa a vivir en `config/packages` y devuelve la ruta interna. Las 7 tarjetas de "Nuestros chequeos" enlazan a su portafolio cuando existe y se quita `external: true`. Se corrige "Creciendo Bien" a "Crecer Bien" para que coincida con el portafolio.
- `catalog.ts`: se actualiza el resumen de `/paquetes-integrales/`.

### 11. Imágenes

- Las 6 portadas de Canva se convierten a WebP (≤ 200 KB, 1200 × 675) en `public/images/paquetes/<slug>-portada.webp` y se usan **solo** como `shareImage` (og:image), porque tienen el texto incrustado.
- `heroImage` queda vacío hasta que lleguen las fotos limpias exportadas de Canva (sin capas de texto). La página se ve completa con el fondo de tema. Agregar la foto es editar un JSON.
- Las portadas originales se guardan fuera de `public/`, en `assets/paquetes/`, como fuente.

### 12. Folleto PDF desde Canva

- **Fuente:** el diseño de Canva de cada portafolio (los 10 links del documento), exportado como PDF.
  - Con el MCP de Canva conectado, el orquestador exporta los PDFs.
  - Sin el MCP, el usuario los exporta a mano.
  - El PDF se guarda en `public/documentos/paquetes/<slug>.pdf`, con un objetivo de ≤ 5 MB (se usa la calidad "estándar" de Canva o se comprime).
- **El JSON referencia el PDF** con `brochure: { src, sizeBytes }`.
  - El cargador verifica en build que el archivo exista con `fs.stat`.
  - Si el valor de `sizeBytes` no coincide con el archivo real, emite una advertencia, no un error, para no romper el build por una recompresión.
- **Botón:** se reutiliza `DocumentLink` de `components/ui`, que ya existe para los PDFs institucionales. Hay que revisar si ya soporta `download` y el tamaño; si no, se extiende siguiendo `create-ui-component`. El enlace usa `download="clinica-la-esperanza-<slug>.pdf"`.
  - Va en el hero (botón secundario junto al CTA) y en la banda de cierre.
  - En la tarjeta del índice va como enlace secundario, fuera del enlace principal para no anidar enlaces.
- **Riesgo de desactualización:** el PDF no se regenera solo. Si cambia un precio en el JSON hay que reexportar el PDF.
  - Se documenta en `CONTENT-TODO.md` y en la descripción del campo del JSON Schema.
  - El futuro panel podrá subir el PDF junto con el JSON.
  - *Alternativa futura:* generar el PDF en build a partir del JSON, si el desfase se vuelve un problema.
- **Seguridad:** los PDFs son material comercial público y no contienen datos personales. Antes de publicarlos se revisa que no traigan metadatos con datos personales del autor (`exiftool`) y se limpian si hace falta.

### 13. Componentes de `ui` y `layout`

- **Se reutilizan:** `Container`, `Section`, `Grid`, `CtaBand`, `Breadcrumbs`, `Badge`, `Eyebrow`, `ExternalLink`, `buttonVariants`, `IconBox`, `CountUp`, `Text`.
- **Se modifican:** `NavMenu`, para el submenú en columnas con scroll, y `DocumentLink` si necesita `download` y tamaño.
- **Se crean:** ninguno en `components/`; todo lo nuevo es de la feature `packages`.
- **Islas `"use client"` nuevas:** ninguna. Se reutilizan `CountUp`, `NavMenu` y `MobileNav`, que ya existían.

## Risks / Trade-offs

- [Leer `fs` desde `config` podría colarse en un bundle de cliente] → Se mitiga con `import "server-only"` en el cargador, y `qa` verifica que ninguna isla importe valores de `navigation.ts`.
- [`cacheComponents` podría exigir `"use cache"` para E/S en el prerender] → Se consulta la documentación de Next 16.5 antes de implementar; el cambio está aislado en `load-portfolios.ts`.
- [Datos incompletos del documento] → Se cargan tal cual con `TODO(clinica)` en un archivo de notas y se listan en Open Questions. Un precio faltante se publica como "Precio a consultar".
- [Sin fotos limpias, el hero pierde la foto de la portada] → El fondo de tema con adornos se diseña para verse terminado por sí solo.
- [Muchas animaciones pueden afectar Lighthouse o causar mareo] → Son CSS puro con duraciones cortas y se mide Lighthouse móvil con 3 corridas en un portafolio.
- [Nueva dependencia (`zod`)] → Se fija la versión exacta, es solo de build y servidor, y pasa por revisión de `qa` con la skill `security`.

## Mediciones (2026-12-14)

Lighthouse móvil sobre el build de producción, mediana de 3 corridas:

| URL | Rendimiento | Accesibilidad | Mejores prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/paquetes-integrales/` | 100 | 100 | 96 | 100 | 906 ms | 0 | 11,5 ms |
| `/paquetes-integrales/latidos-de-vida/` | 100 | 100 | 96 | 100 | 905 ms | 0 | 8 ms |

Mejores prácticas pierde 4 puntos solo por el 404 local de `/_vercel/insights/script.js`, que no ocurre en Vercel.

axe (WCAG 2.2 AA) da 0 violaciones a 375 y 1440 px en el índice y en 3 portafolios.

## Migration Plan

1. Agregar `zod`, el esquema, el cargador, el JSON Schema y los 10 JSON. El build valida.
2. Crear la feature `packages` y las rutas nuevas, y eliminar `PackagesPage`.
3. Conectar la navegación, el sitemap, las redirecciones y `programs.ts`, y eliminar `healthPackages`.
4. Agregar las animaciones `pkg-*` y medir.
5. **Rollback:** revertir los commits del change. No hay datos persistentes ni migraciones externas.

## Open Questions

Estas preguntas son para la clínica y no bloquean la implementación:

- **Embarazo Seguro:** "Inicio seguro" no tiene precio. Se publica como "Precio a consultar".
- **Crecer Bien:** la portada menciona 3 etapas (Primeros años, Crecer aprendiendo, Etapa joven), pero el documento solo trae 2. Además, "Etapa joven" dice "12 a17".
- **Nace con Esperanza:** precios sin signo `$` (6.000.000 y 7.000.000). Se asume que son pesos colombianos.
- **Chequeo Ejecutivo:** los 4 paquetes listan las mismas categorías genéricas. Falta el detalle real de cada uno.
- **Mujer Sana:** "Escudo Rosa" no incluye consulta en su lista, a diferencia de los otros paquetes. Hay que confirmar que es así.
- Faltan las fotos limpias de los 10 portafolios y las portadas de 4 de ellos.
- Hay que confirmar que los 10 diseños de Canva están actualizados con los precios del documento antes de exportarlos como PDF.
