---
name: rediseno-servicios
description: 2026-12-14, rediseño de las 82 subpáginas de servicios (sitio y portafolio) + fotos originales de la clínica; decisiones de imágenes y consentimiento
metadata:
  type: project
---

El usuario considera "feo feo" el UI/UX de casi todas las subpáginas de servicios/especialidades (sitio principal y portafolio) y el bloque de capacidad instalada de la home (StatCard desalineado). Va todo en el PR final único a develop ([[integracion-commits-y-pdfs-canva]]).

Decisiones (2026-12-14):
- Usar las fotos que mandó la clínica (`~/Downloads/Portafolio web/`, 46 archivos). ~25 son los originales exactos de imágenes ya publicadas (incluidas algunas `chatgpt-image-*`); el resto son nuevas. Calidad: sin recomprimir los originales.
- Especialidades sin foto de la clínica: diseño con íconos y color (sin imágenes IA pixeladas) y lista de fotos a pedir.
- La clínica tiene autorización para las fotos con rostros de pacientes (Ley 1581): se pueden usar.

**Why:** imágenes de 410–1287 px estiradas (75/82 páginas pixeladas en retina) y banners 4:1 del portafolio.
**How to apply:** en producción desde el PR #12 (2026-12-15), spec vigente openspec/specs/service-pages. Faltan fotos de 15 especialidades; al llegar, copiarlas sin recomprimir y medir nitidez contra el archivo de origen.
