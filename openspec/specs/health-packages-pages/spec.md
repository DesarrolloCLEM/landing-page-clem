# health-packages-pages Specification

## Purpose
Presenta los portafolios de paquetes integrales al público: un índice y una página por portafolio con estética de presentación, un CTA de WhatsApp por paquete, y una navegación, un sitemap y unas redirecciones que se derivan de los datos.

## Requirements

### Requirement: Índice de paquetes integrales

La página `/paquetes-integrales/` SHALL listar todos los portafolios publicados como tarjetas. Cada tarjeta SHALL mostrar:

- Imagen o fondo del tema.
- Nombre y eslogan.
- Número de paquetes.
- Precio "desde", que es el menor precio no nulo, u omitido si no hay ninguno.

Cada tarjeta SHALL enlazar a la página del portafolio.

#### Scenario: Visitante abre el índice

- **WHEN** un visitante abre `/paquetes-integrales/`
- **THEN** ve una tarjeta por cada portafolio publicado, en el orden definido por los datos, y cada una lleva a `/paquetes-integrales/<slug>/`

### Requirement: Página por portafolio

Cada portafolio publicado SHALL tener una página prerenderizada en `/paquetes-integrales/<slug>/` que contenga:

- Un hero con nombre, eslogan, descripción y destacados del portafolio, en su color de acento.
- Una sección por paquete, la "diapositiva", con nombre, público o etapa, precio con formato de pesos colombianos (`$1.000.000`), descripción y lista de lo que incluye.
- Migas de pan.
- Una nota de que los precios pueden cambiar sin previo aviso.

Un slug no publicado o inexistente SHALL responder 404.

#### Scenario: Portafolio con varios paquetes

- **WHEN** un visitante abre `/paquetes-integrales/latidos-de-vida/`
- **THEN** ve el hero de Latidos de Vida y una diapositiva para "Pulso inicial" ($600.000) y otra para "Corazón pleno" ($1.600.000), cada una con sus ítems incluidos

#### Scenario: Slug inexistente

- **WHEN** un visitante abre `/paquetes-integrales/no-existe/`
- **THEN** recibe la página 404 del sitio

### Requirement: Hero con la primera diapositiva del folleto

Cuando un portafolio define `coverSlide`, su hero SHALL mostrar esa imagen completa (16:9, sin recortar) como pieza principal, cargada con prioridad, y debajo el `<h1>` con el nombre, el eslogan y los CTA «Ver paquetes» y de descarga del PDF. Sin `coverSlide`, el hero recreado en código SHALL seguir mostrándose.

#### Scenario: Portafolio con diapositiva de portada

- **WHEN** un visitante abre `/paquetes-integrales/mujer-sana/` a 375 px o a 1440 px
- **THEN** ve la primera diapositiva del folleto completa y nítida, con el `<h1>` «Mujer Sana» visible debajo

#### Scenario: Portafolio sin diapositiva de portada

- **WHEN** un portafolio no define `coverSlide`
- **THEN** su página muestra el hero recreado en código, con su foto o composición de tema

### Requirement: CTA de WhatsApp por paquete

Cada paquete SHALL tener un botón que abre en una pestaña nueva el WhatsApp de citas de la clínica, configurado en un solo lugar del sitio. El botón SHALL llevar un mensaje prellenado que nombra el paquete y el portafolio, por ejemplo: "Hola, me interesa el paquete Corazón pleno del portafolio Latidos de Vida. ¿Me pueden dar más información?". El nombre accesible del botón SHALL incluir el nombre del paquete.

#### Scenario: Visitante pulsa el CTA

- **WHEN** un visitante pulsa "Lo quiero" en el paquete "Corazón pleno"
- **THEN** se abre `wa.me` con el número de citas de la clínica y el mensaje prellenado correctamente codificado en la URL

### Requirement: Descarga del portafolio en PDF

Cada portafolio que declare un folleto SHALL mostrar un botón "Descargar portafolio (PDF)" en el hero y en el cierre de su página, y un acceso a la descarga en su tarjeta del índice. El enlace SHALL descargar el archivo con un nombre legible (`clinica-la-esperanza-<slug>.pdf`). Su texto o nombre accesible SHALL indicar el formato y el tamaño, por ejemplo "PDF, 2,4 MB". Si el portafolio no declara folleto, el botón no SHALL mostrarse.

#### Scenario: Portafolio con folleto

- **WHEN** un visitante pulsa "Descargar portafolio (PDF)" en Latidos de Vida
- **THEN** el navegador descarga `clinica-la-esperanza-latidos-de-vida.pdf`

#### Scenario: Portafolio sin folleto

- **WHEN** un portafolio no declara folleto
- **THEN** su página y su tarjeta no muestran botón de descarga y el resto funciona igual

### Requirement: Metadata y vista previa para compartir

Cada página de portafolio SHALL declarar:

- Título y descripción propios.
- URL canónica `/paquetes-integrales/<slug>/`.
- Imagen de vista previa para redes, que es la de vista previa del portafolio si existe, o la del sitio en su defecto.

#### Scenario: Compartir por WhatsApp

- **WHEN** se comparte el enlace de un portafolio con imagen de vista previa
- **THEN** la vista previa muestra el título del portafolio y su portada

### Requirement: Navegación derivada de los datos

El submenú "Paquetes integrales" del encabezado, en escritorio y en móvil, SHALL contener "Todos los paquetes" seguido de un enlace interno por cada portafolio publicado, en el mismo orden que el índice. El submenú SHALL seguir siendo usable y accesible por teclado con 20 o más portafolios, sin salirse de la pantalla.

#### Scenario: Menú con muchos portafolios

- **WHEN** hay 20 portafolios publicados y un usuario abre el submenú en una pantalla de escritorio de 1280 × 720
- **THEN** todos los enlaces son visibles o alcanzables sin que el submenú se salga del viewport, y se recorren con Tab en orden

### Requirement: Sitemap y enlaces internos derivados

El sitemap SHALL incluir el índice y la URL de cada portafolio publicado. Los enlaces del sitio que antes llevaban a los paquetes de AppCLEM SHALL apuntar a la página interna del portafolio correspondiente.

#### Scenario: Sitemap tras agregar un portafolio

- **WHEN** se publica un portafolio nuevo y se hace build
- **THEN** `sitemap.xml` incluye `/paquetes-integrales/<slug>/`

### Requirement: Redirecciones legadas hacia el portafolio

Las URLs legadas `/latidos-de-vida` y `/mujer-sana` SHALL redirigir de forma permanente a `/paquetes-integrales/latidos-de-vida/` y `/paquetes-integrales/mujer-sana/` respectivamente.

#### Scenario: Enlace antiguo

- **WHEN** un visitante abre `/latidos-de-vida`
- **THEN** recibe una redirección permanente a `/paquetes-integrales/latidos-de-vida/`

### Requirement: Accesibilidad de las páginas de paquetes

Las páginas de paquetes SHALL cumplir WCAG 2.1 AA:

- Un solo `h1`, el nombre del portafolio, y un `h2` por paquete.
- Contraste AA del texto sobre cada color de acento.
- Íconos decorativos ocultos a lectores de pantalla.
- Precios legibles como texto.

#### Scenario: Lector de pantalla

- **WHEN** un usuario de lector de pantalla recorre una página de portafolio por encabezados
- **THEN** encuentra el nombre del portafolio como nivel 1 y cada paquete como nivel 2, con su precio anunciado como texto
