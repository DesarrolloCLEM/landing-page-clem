## 1. Bloques compartidos y home

- [x] 1.1 Crear `PhotoHero` (layout) con el velo `ink` de la home y una barra opcional de datos. Exportarlo y verificarlo a 1440 y 375 px en una página de prueba, con contraste AA del texto.
- [x] 1.2 Crear `ProcessSteps`, `IconCardGrid`, `MosaicGallery`, `SignalList` y `HighlightBlock` (ui), y `MediaSplit` (layout) con su variante de ícono. Verificar las reglas de columnas para n = 1 a 7, sin huérfanas.
- [x] 1.3 Alinear `StatCard` arriba y rediseñar el bloque de capacidad de `welcome-section.tsx`. Verificar que en la home las cifras de una fila quedan a la misma altura.
- [x] 1.4 Ajustar `next.config.ts` (`images.qualities`) según la documentación de Next 16.5. Verificar en el HTML que las imágenes piden `q=90`.

## 2. Fotos de la clínica

- [x] 2.1 Copiar los originales emparejados (≥ 0,9) a `public/images/`, actualizar las referencias en `src/config/services/`, `src/features/portfolio/data/` y `src/features/home/data/`, y borrar los `.webp` que queden sin uso. Verificar con `grep` que no queden rutas rotas y que el build pasa.
- [x] 2.2 Ubicar las fotos nuevas según el catálogo (heros de unidades, ginecobstetricia, pediatría, neurología e infraestructura) y retirar las imágenes de IA sin original. Verificar que ninguna referencia `chatgpt-image-*` queda en estas páginas, salvo las que tienen original entregado por la clínica.

## 3. Plantilla del sitio principal

- [x] 3.1 Rehacer `ServiceDetail`: hero según la foto, `ContentSections` con los bloques nuevos y fondos alternos. Verificar con capturas de Urgencias, Urología, Nace con Esperanza y Suite VIP.

## 4. Plantilla del portafolio

- [x] 4.1 Rehacer el render de `portfolio-blocks.tsx` según el mapeo de `design.md` (decisión 3) y retirar los banners 4:1 de los datos. Verificar que el `h1` está en el primer pliegue en las 38 páginas.
- [x] 4.2 Agregar el bloque `steps` y usarlo en Urgencias en lugar de la captura de pantalla. Verificar que el stepper es legible y que se recorre con lector de pantalla como una lista ordenada.

## 5. Verificación

- [x] 5.1 `pnpm lint && pnpm format:check && pnpm build` sin errores, con las 82 páginas prerenderizadas.
- [x] 5.2 Medición automática de nitidez en las 82 páginas, a 1440 y 375 px con DPR 2: 0 imágenes de contenido con factor real menor que 1 y 0 fondos de hero con velo con factor menor que 0,5.
- [x] 5.3 Revisión de qa: arquitectura, axe, teclado y capturas por tipo de página en los dos sitios. Lighthouse móvil de `/servicios/urgencias/` y `/portafolio/especialidades/neurologia/` con Accesibilidad 100, Rendimiento ≥ 90 y CLS < 0,1.

> Verificación (2026-12-14): `pnpm build` genera las 130 páginas. La medición de nitidez y la revisión de qa se hicieron el 2026-12-14 (CAMBIOS REQUERIDOS: build roto por la vista previa cinemática, tabla de infraestructura sin teclado, imágenes por debajo del factor, foto repetida, mosaico con hueco, tarjeta sola y peso del hero); todo quedó corregido en commits posteriores. La revisión final la hizo el usuario en local, por su decisión, sin una segunda ronda de qa.
