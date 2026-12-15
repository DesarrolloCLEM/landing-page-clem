---
name: project-paquetes-json
description: Decisiones del usuario (2026-12-05) sobre los portafolios de paquetes integrales alimentados por JSON
metadata:
  type: project
---

Los "portafolios" del topnav = los paquetes integrales (antes 3 links a AppCLEM). Se reemplazan por 10 portafolios desde JSON (fuente: Word "PAQUETES CON INFORMACION" con links de Canva).

- Una página por portafolio en /paquetes-integrales/<slug>/ + índice.
- La lista seguirá creciendo: nada fijo en código; topnav, rutas y sitemap se derivan de los JSON; el menú debe escalar.
- **Why:** el usuario planea un panel donde la clínica suba y publique portafolios; el JSON es el estándar que ese panel escribirá.
- Validación con Zod + JSON Schema exportado (dependencia aprobada por el usuario).
- CTA: WhatsApp con mensaje prellenado por paquete.
- Hero recreado en código (texto real, acento por portafolio); el usuario tiene permiso de editor en Canva y puede exportar fotos sin texto.
- Cada portafolio se descarga en PDF: el PDF es el exportado de su diseño de Canva (no uno generado), referenciado en el JSON (`brochure`). El usuario ofreció conectar el MCP de Canva para exportarlos.
- **How to apply:** cualquier cambio a paquetes debe mantener el esquema compatible con el futuro panel (campos de publicación/orden).
