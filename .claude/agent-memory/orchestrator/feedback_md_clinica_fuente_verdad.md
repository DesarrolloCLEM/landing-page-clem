---
name: md-clinica-fuente-verdad
description: Cuando la clínica entrega un MD con contenido corregido, ese MD es la fuente de verdad y solo se actualiza lo que cubre
metadata:
  type: feedback
---

Cuando el usuario pasa un markdown de la clínica con contenido corregido (cifras, textos), ese MD es la fuente de verdad: lo que contradiga al MD se reemplaza por lo del MD, y lo que el MD no cubre queda tal cual, aunque quede incoherente con el MD.

**Why:** 2026-12-14, con "Infraestructura - contenido corregido.md" el usuario dijo "usa el MD, es la fuente de la verdad" y "para este caso y todos parecidos, solo actualiza la data que el MD cubre, el resto quedaría tal cual" (p. ej. /nuestras-proyecciones/ con 125→210 camas se dejó sin tocar).

**How to apply:** no preguntar si alinear secciones vecinas que el MD no menciona; solo avisar de las incoherencias que quedan. Ver [[servicios-por-area]].
