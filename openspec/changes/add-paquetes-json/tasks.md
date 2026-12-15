# Tasks

> Decisiones: `design.md`. Fuente del contenido: `~/Downloads/PAQUETES CON INFORMACION (1).md` (10 portafolios) y sus 6 portadas extraídas. Las preguntas abiertas de contenido no bloquean: se cargan como dice el documento y se marcan `TODO(clinica)`.

## 1. Estándar de datos y contenido

- [x] 1.1 Agregar `zod` (v4, versión exacta) con `pnpm add`. Verificar que `pnpm install --frozen-lockfile` pasa y que `pnpm audit --prod` no reporta vulnerabilidades altas ni críticas.
- [x] 1.2 Crear `src/config/packages/schema.ts` con `portfolioSchema`, `packageSchema`, los enums de tema e ícono, `localImage`, `PORTFOLIO_SCHEMA_VERSION = 1`, descripciones `.describe()` en español y las validaciones cruzadas (ids únicos e `includes` existente) (decisión 3). Verificar con un JSON de prueba temporal que se rechazan un campo desconocido, una imagen `https://…` y un `includes` inexistente.
- [x] 1.3 Crear `src/config/packages/load-portfolios.ts` (`server-only`; descubre, valida, detecta slugs duplicados, filtra `published` y ordena) e `index.ts` con `getPublishedPortfolios()`, `getPortfolio(slug)`, `packageHref(slug)` y los tipos inferidos (decisión 2). Antes, consultar en `node_modules/next/dist/docs/` si la E/S durante el prerender con `cacheComponents` requiere `"use cache"`. Verificar que un JSON inválido hace fallar `pnpm build` con un mensaje que incluye el archivo y la ruta del campo.
- [x] 1.4 Crear `scripts/generate-packages-schema.mjs` y el script `packages:schema` en `package.json`. Generar `src/config/packages/portfolio.schema.json` (decisión 4). Verificar que el archivo existe, que contiene las descripciones en español y que VS Code autocompleta un JSON que lo referencia con `$schema`.
- [x] 1.5 Cargar los 10 portafolios en `src/config/packages/portfolios/*.json` a partir del documento: bienestar-digestivo, crecer-bien, nace-con-esperanza, bienestar-urologico, embarazo-seguro, latidos-de-vida, mujer-sana, chequeo-ejecutivo, listo-para-entrenar y esperando-juntos.
  - Precios como enteros COP.
  - `null` en "Inicio seguro".
  - `includes` en Bienestar Integral → Esencial, Activo → Esencial y Élite → Activo.
  - Textos limpiados de errores de tipeo evidentes, sin alterar el sentido.
  - Las dudas de contenido van a `src/config/packages/CONTENT-TODO.md`.
  - Verificar que `pnpm build` valida los 10 sin errores.
- [x] 1.6 Convertir las 6 portadas a WebP de 1200 × 675 y ≤ 200 KB en `public/images/paquetes/<slug>-portada.webp` y referenciarlas como `shareImage`. Guardar los PNG originales en `assets/paquetes/`. Verificar los tamaños con `ls -l`.
- [x] 1.7 Exportar los 10 diseños de Canva a PDF (con el MCP de Canva si está conectado; si no, los exporta el usuario) en `public/documentos/paquetes/<slug>.pdf`, con ≤ 5 MB cada uno y los metadatos personales limpiados. Agregar `brochure` a cada JSON y la validación de existencia en el cargador. Verificar que un `brochure` con una ruta inexistente hace fallar el build y que los 10 PDFs pesan ≤ 5 MB (`ls -l`).
- [x] 1.8 Commit: `feat(paquetes): agrega estándar JSON validado y los 10 portafolios`.

## 2. Páginas de paquetes

- [x] 2.1 Agregar a `globals.css` los tokens `--color-pkg-<tema>`, `-soft` e `-ink` para los 10 temas y las clases `pkg-theme-<tema>` que reasignan `--pkg-accent`, `--pkg-soft` e `--pkg-ink` (decisión 5). Verificar el contraste AA de cada par texto/fondo usado con el script o la herramienta de contraste del proyecto.
- [x] 2.2 Crear la feature `src/features/packages/` con `format-price`, `whatsapp-href`, `packages-copy` e `index.ts` (decisión 6). Verificar que `formatPrice(1000000)` devuelve `"$1.000.000"`, que `formatPrice(null)` devuelve `"Precio a consultar"` y que el href de WhatsApp lleva el mensaje codificado.
- [x] 2.3 Crear `PortfolioHero`, `ThemeDecor`, `PackageSlide`, `PackageCta` y `PortfolioPage` según la decisión 7: un `h1`, un `h2` por paquete, la barra de anclas, el "Incluye todo lo de X, más:", el cierre con otros portafolios y la nota de precios. Verificar a 375, 768 y 1440 px que la página se ve completa sin `heroImage`.
- [x] 2.4 Agregar el botón "Descargar portafolio (PDF)" en el hero, en el cierre y en la tarjeta, reutilizando o extendiendo `DocumentLink` (decisión 12). Verificar que descarga con el nombre `clinica-la-esperanza-<slug>.pdf`, que el nombre accesible incluye "PDF" y el tamaño, y que sin `brochure` no aparece.
- [x] 2.5 Crear `PortfolioCard` y `PackagesIndexPage`. Reescribir `src/app/(site)/paquetes-integrales/page.tsx` y crear `[slug]/page.tsx` con `generateStaticParams`, `ensureStatic = "navigation"` (`dynamicParams` no es compatible con Cache Components), `generateMetadata` (canonical y og:image desde `shareImage`) y `notFound()`. Verificar en la salida de `pnpm build` que se prerenderizan las 10 rutas y que `/paquetes-integrales/no-existe/` da 404.
- [x] 2.6 Eliminar `PackagesPage` y `packagesPage` de la feature `app-clem` y actualizar su `index.ts`. Verificar con `pnpm lint` que no quedan importaciones rotas.
- [x] 2.7 Commit: `feat(paquetes): agrega índice y páginas de portafolio con CTA de WhatsApp`.

## 3. Navegación, enlaces y SEO

- [x] 3.1 Derivar los hijos de "Paquetes integrales" en `navigation.ts` desde `getPublishedPortfolios()` y eliminar `healthPackages` y `HealthPackage` de `site.ts`. Verificar que ninguna isla cliente importa valores, solo tipos, de `navigation.ts` (`grep`), y que el menú muestra los 10 enlaces internos.
- [x] 3.2 Ajustar el panel de submenú de `NavMenu`: más de 8 hijos → 2 o 3 columnas, alto máximo y scroll, siguiendo la skill `create-ui-component` (decisión 9). Verificar con 20 ítems simulados a 1280 × 720 que no se sale del viewport y que el orden de Tab es correcto. Verificar el menú móvil con los mismos 20.
- [x] 3.3 Actualizar `sitemap.ts`, `redirects.ts` (`/latidos-de-vida` y `/mujer-sana` hacia su página), `services/programs.ts` (`packageHref` interno, sin `external`, enlaces para los 7 chequeos y "Crecer Bien") y `services/catalog.ts` (decisión 10). Verificar con `pnpm check:redirects` y revisando `sitemap.xml` en el build.
- [x] 3.4 Commit: `feat(navegacion): deriva el menú, el sitemap y los enlaces de paquetes desde los JSON`.

## 4. Animaciones de presentación

- [x] 4.1 Animaciones de entrada del hero: `pkg-word`, el block reveal del eslogan, el Ken Burns, el pop de los destacados y la flotación de los adornos (decisión 8). Verificar que la secuencia dura ≤ 1,6 s, que con movimiento reducido emulado no hay animaciones y que el hero se ve completo.
- [x] 4.2 Diapositivas con `animation-timeline: view()`, apilado `sticky` con ≥ 64 rem de ancho y ≥ 58 rem de alto, ítems escalonados por `animation-range` y precio con `CountUp`. Verificar en escritorio el apilado y, en un navegador sin `animation-timeline` (o con la regla desactivada), que todo se ve completo.
- [x] 4.3 Transición de elemento compartido entre `PortfolioCard` y el hero con `<ViewTransition>` y `transitionName`. Verificar con navegación real de índice → portafolio → atrás que la imagen se transforma y que la restauración del scroll al volver funciona.
- [x] 4.4 Commit: `feat(paquetes): agrega animaciones de presentación a los portafolios`.

## 5. Verificación final

- [x] 5.1 Ejecutar `pnpm lint && pnpm format:check && pnpm build` sin errores.
- [x] 5.2 Revisión de `qa`:
  - Arquitectura: boundaries; `config` no importa features.
  - Accesibilidad: axe sin errores en el índice y en 2 portafolios; teclado; encabezados; contraste.
  - Seguridad con la skill `security`: dependencia `zod`, sin `dangerouslySetInnerHTML`, imágenes solo locales, enlaces de WhatsApp con `rel` correcto.
- [x] 5.3 Medir con Lighthouse móvil (3 corridas, build de producción) `/paquetes-integrales/` y `/paquetes-integrales/latidos-de-vida/`. Verificar Rendimiento ≥ 90, Accesibilidad 100 y CLS 0, y registrar los valores en `design.md`.
- [x] 5.4 Revisión responsive a 375, 768 y 1440 px de índice, portafolio con 1 paquete (Bienestar Urológico) y portafolio con 4 (Chequeo Ejecutivo).

## 6. Hero con la diapositiva de Canva

- [x] 6.1 Agregar `coverSlide` al esquema (imagen local con `alt`) y a los 10 JSON con la primera diapositiva de cada PDF en WebP de 2880 px (calidad 92), y usar una versión de 1200 px como `shareImage`. Regenerar el JSON Schema con `pnpm packages:schema`.
- [x] 6.2 Mostrar `coverSlide` completa (16:9, sin recortar) como pieza principal del hero, con `next/image` (`preload`, `quality={90}`), y el `<h1>`, el eslogan y los CTA debajo. Sin `coverSlide`, el hero recreado en código sigue de respaldo y la `ViewTransition` desde la tarjeta se conserva.
- [x] 6.3 Verificar a 1440 y 375 px que la diapositiva se ve completa y nítida con el `<h1>` visible, y que `pnpm lint && pnpm format:check && pnpm build` pasan.
