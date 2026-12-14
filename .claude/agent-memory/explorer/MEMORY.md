# Memoria del explorador

Atajos de navegación verificados: una línea por hecho. Verifica antes de usar y corrige lo obsoleto.

- Contenido tipado de cada sección: `src/features/<feature>/data/`.
- Datos globales (nav, contacto, redes, horarios, documentos, redirecciones, JSON-LD): `src/config/`.
- Envío de formularios: `src/lib/form-delivery.ts` (canal) y `src/features/contact/actions/` (Server Actions).
- Tokens de marca y parejas de contraste AA: `src/app/globals.css`.
- Specs vigentes: `openspec/specs/`; changes en curso: `openspec/changes/`.
- Menú superior del sitio: `src/config/navigation.ts` (`mainNav`); los paquetes salen de `src/config/packages/portfolios/*.json`. El menú del portafolio (`/portafolio`) es `src/features/portfolio/data/portfolio-nav.ts`.
- Catálogo de servicios, menús y portafolio: [servicios-y-portafolio](servicios-y-portafolio.md).
