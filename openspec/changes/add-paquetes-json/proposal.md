## Why

El menú "Paquetes integrales" hoy muestra 3 enlaces fijos en código (`healthPackages` en `src/config/site.ts`) que sacan al usuario del sitio hacia AppCLEM. La clínica entregó 10 portafolios nuevos con precios y contenido detallado (documento "PAQUETES CON INFORMACION", con presentaciones en Canva), y la lista seguirá creciendo. Para que crezca sin tocar código, y para que más adelante un panel administrativo pueda subir y publicar portafolios, el contenido debe vivir en archivos JSON con un estándar formal y validado.

## What Changes

- **Estándar de datos:** se define un esquema de "portafolio de paquetes" con Zod. Cada portafolio es un archivo JSON. El esquema se exporta como JSON Schema versionado, que sirve de contrato para el futuro panel y da autocompletado en el editor.
- **Carga y validación en build:** los JSON se descubren automáticamente en una carpeta. Un JSON inválido rompe el build con un mensaje claro. Solo se publican los que tienen `published: true`, ordenados por `order`.
- **10 portafolios iniciales:** Bienestar Digestivo, Crecer Bien, Nace con Esperanza, Bienestar Urológico, Embarazo Seguro, Latidos de Vida, Mujer Sana, Chequeo Ejecutivo, Listo para Entrenar y Esperando Juntos. Se cargan desde el documento de la clínica.
- **Páginas:**
  - `/paquetes-integrales/`: índice rediseñado con tarjetas por portafolio.
  - `/paquetes-integrales/<slug>/`: una página nueva por portafolio, prerenderizada con `generateStaticParams`, con estética de presentación Canva: hero recreado en código, color de acento propio y cada paquete como una "diapositiva" con precio, lo que incluye y un CTA.
- **Animaciones "tipo Canva o mejor":**
  - Al cargar: entrada escalonada palabra por palabra, barrido de bloque en el título, zoom lento de la foto y entrada en cascada de íconos.
  - Al hacer scroll: diapositivas apiladas, revelado escalonado de lo que incluye y conteo del precio.
  - Al navegar: transición de imagen compartida entre la tarjeta y el hero.
  - Todo con CSS y respetando `prefers-reduced-motion`.
- **Descarga en PDF:** cada portafolio puede declarar un folleto PDF exportado de Canva. La página y la tarjeta ofrecen "Descargar portafolio (PDF)". Los PDFs se exportan de los diseños de Canva, idealmente con el MCP de Canva.
- **CTA de WhatsApp:** cada paquete abre WhatsApp de la clínica con un mensaje prellenado que nombra el portafolio y el paquete.
- **Navegación derivada de los datos:** el submenú de "Paquetes integrales" (escritorio y móvil), el sitemap y los enlaces de `programs.ts` se generan desde los JSON. El submenú pasa a varias columnas cuando hay muchos ítems.
- **BREAKING (contenido):** se eliminan `healthPackages` y su tipo de `src/config/site.ts`, y `PackagesPage` de la feature `app-clem`. Los enlaces del menú dejan de apuntar a AppCLEM. Las redirecciones legadas `/latidos-de-vida` y `/mujer-sana` pasan a apuntar a su página nueva.
- **Nueva dependencia:** `zod` (aprobada por el usuario).

## Capabilities

### New Capabilities

- `health-packages-data`: estándar JSON de portafolios (esquema Zod, JSON Schema exportado, versión del esquema), descubrimiento, validación en build, publicación y orden.
- `health-packages-pages`: índice y páginas de detalle por portafolio, CTA de WhatsApp, metadata y SEO, navegación, sitemap y redirecciones derivadas de los datos.
- `health-packages-motion`: animaciones de presentación (carga, scroll y transición) con CSS, accesibles y con degradación.

### Modified Capabilities

(ninguna: `brand-theme`, `code-architecture` y `contribution-workflow` no cambian de requisitos. Los nuevos tokens de acento se agregan siguiendo las reglas existentes de `brand-theme`.)

## Impact

- **Rutas de `src/app/`:**
  - `(site)/paquetes-integrales/page.tsx` (se reescribe).
  - `(site)/paquetes-integrales/[slug]/page.tsx` (nueva).
  - `sitemap.ts`.
- **Features de `src/features/`:**
  - `packages` (nueva): componentes de índice, detalle y diapositivas.
  - `app-clem` (se elimina `PackagesPage`).
- **Config:**
  - `src/config/packages/` (nueva): esquema, cargador y JSON.
  - `navigation.ts`, `site.ts`, `redirects.ts`, `services/programs.ts`, `services/catalog.ts`.
- **Componentes:** `components/layout/nav-menu.tsx` y `mobile-nav.tsx` (submenú en columnas o con scroll), estilos y tokens en `globals.css`.
- **Público:** `public/documentos/paquetes/` con los folletos PDF, y `public/images/paquetes/` con las portadas (para og:image) y las fotos limpias del hero cuando la clínica las exporte de Canva.
- **Dependencias:** `zod`. Pasa por revisión de seguridad.
- **Scripts:** `scripts/generate-packages-schema.mjs` y la entrada `packages:schema` en `package.json`.

## Fuera de alcance

- El panel administrativo para subir y publicar portafolios. Este change solo deja el estándar y el punto de carga listos para él.
- La compra o el pago en línea, y la integración con AppCLEM para agendar paquetes.
- Datos estructurados `Offer`/`Product` (JSON-LD) para los precios.
- Exportar las fotos limpias desde Canva: lo hace la clínica o el usuario, que tiene permiso de editor. Mientras no estén, el hero usa un fondo de marca.
- El sitio `/portafolio/` y su menú, que no cambian.
