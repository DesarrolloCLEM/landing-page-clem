---
name: integracion-commits-y-pdfs-canva
description: En feat/integracion-diciembre el usuario permite commits directos; los PDF de Canva salen enormes y hay que reducirlos
metadata:
  type: feedback
---

1. En la rama de integración (feat/integracion-diciembre) el usuario pidió "hace commit directo": ajustes pequeños van ahí sin PR intermedio. A `develop` sigue sin entrar nada directo (PR final con qa). El usuario quiere un único PR final con TODO junto (paquetes, servicios por área, infraestructura, fix, PDFs y el rediseño de páginas de servicios), no PRs parciales a develop.
2. Los PDF exportados de Canva pesan ~65 MB (fotos a resolución completa). Se reducen con `scratchpad/tools/shrink_pdf.py` (pikepdf en un venv: imágenes a 2000 px, JPEG 82, sin Keywords con IDs de Canva) a ~5 MB sin pérdida visible.

**Why:** 2026-12-14, el usuario quería ver ya la descarga de PDF y probó con "Portafolio Listo para entrenar.pdf" de Canva (66,5 MB).
**How to apply:** cuando lleguen los otros 9 PDF de Canva, reducirlos igual, reemplazar `public/documentos/paquetes/<slug>.pdf` y actualizar `brochure.sizeBytes`. Ver [[paquetes-json]].
