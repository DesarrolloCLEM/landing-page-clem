# Pendientes de contenido de los portafolios

Notas para la clínica. No se publica en el sitio. Cada punto marcado como «redactado» es un texto que escribió el equipo y que la clínica debe aprobar o reemplazar.

## Textos redactados por el equipo (aprobar o reemplazar)

El documento fuente no trae estos textos; se redactaron de forma breve y sobria a partir del contenido del portafolio.

| Portafolio          | Campo         | Texto actual                                                                                                                           |
| ------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| bienestar-digestivo | `description` | Chequeos para valorar tu salud digestiva con especialistas, estudios diagnósticos e informe médico con recomendaciones.                |
| crecer-bien         | `description` | Chequeos preventivos para acompañar el crecimiento y el desarrollo de niñas, niños y jóvenes en cada etapa.                            |
| bienestar-urologico | `tagline`     | Prevención, confianza y bienestar para tu salud urológica                                                                              |
| embarazo-seguro     | `description` | Un paquete para cada trimestre del embarazo, con controles, laboratorios y ecografías para acompañar a la gestante y al bebé.          |
| latidos-de-vida     | `description` | Chequeos cardiovasculares para conocer el estado de tu corazón y detectar a tiempo cualquier riesgo.                                   |
| mujer-sana          | `tagline`     | Cuidado integral para la salud de la mujer                                                                                             |
| mujer-sana          | `description` | Chequeos de ginecología, ecografías y perfiles hormonales para cada etapa y necesidad de la salud femenina.                            |
| chequeo-ejecutivo   | `tagline`     | Tu salud, a la medida de tu ritmo de vida                                                                                              |
| chequeo-ejecutivo   | `description` | Chequeos médicos completos en versión Platino y Gold, para mujeres y hombres que quieren conocer su estado de salud de forma integral. |
| listo-para-entrenar | `tagline`     | Entrena con confianza y seguridad                                                                                                      |
| listo-para-entrenar | `description` | Chequeos médicos pensados para quienes inician o ya practican deporte, con valoraciones y estudios para entrenar de forma segura.      |
| esperando-juntos    | `tagline`     | Acompañamiento completo para mamá y bebé                                                                                               |

Además, en `chequeo-ejecutivo` el campo `audience` («Mujer» / «Hombre») lo agregó el equipo a partir del nombre de cada paquete.

## Dudas para la clínica

- **Embarazo Seguro:** «Inicio seguro» no trae precio en el documento. Está cargado con `price: null` y se mostrará «Precio a consultar».
- **Crecer Bien:** la portada menciona 3 etapas (Primeros años, Crecer aprendiendo, Etapa joven) y el documento solo trae 2 paquetes. «Crecer aprendiendo» aparece como destacado, pero no tiene paquete.
- **Crecer Bien:** al final de «Etapa joven» el documento dice «Chequeo primeros años». No se interpretó como `includes` porque no es claro; confirmar si «Etapa joven» incluye todo lo de «Primeros años».
- **Chequeo Ejecutivo:** los 4 paquetes (Platino y Gold, mujer y hombre) listan los mismos 8 ítems genéricos. Falta el detalle real de cada uno y qué diferencia a Platino de Gold.
- **Mujer Sana:** «Escudo Rosa» no incluye consulta en su lista, a diferencia de «Vital» y «Armonía». Confirmar que es así.
- **Nace con Esperanza:** los precios del documento vienen sin «$» (6.000.000 y 7.000.000). Se asumió pesos colombianos.
- **Bienestar Digestivo:** «Bienestar integral» dice «Chequeo bienestar integral +». Se interpretó como que incluye todo lo de «Bienestar esencial».
- **Listo para Entrenar:** «Activo» incluye «Esencial» y «Élite» incluye «Activo» (el documento dice «Esencial + Activo +»).
- **Fotos:** faltan las fotos limpias (sin texto incrustado) de los 10 portafolios para `heroImage`. Faltan las portadas de Mujer Sana, Chequeo Ejecutivo, Listo para Entrenar y Esperando Juntos (sin ellas no tienen `shareImage`).
- **PDFs:** los folletos PDF (`brochure`) quedan pendientes de exportar desde Canva (10 links en el documento fuente).
- **Actualización de precios:** el PDF no se regenera solo. Si cambia un precio en un JSON, hay que reexportar el PDF de Canva y actualizar `brochure.sizeBytes`.
