# health-packages-data Specification

## Purpose
Define el estándar de datos de los portafolios de paquetes integrales: archivos JSON con un esquema formal y versionado que el sitio valida en build y que un futuro panel administrativo podrá escribir y publicar sin tocar código.

## Requirements

### Requirement: Un portafolio por archivo JSON

Cada portafolio de paquetes SHALL vivir en su propio archivo JSON dentro de una única carpeta de contenido. El sitio SHALL descubrir todos los archivos de esa carpeta sin que haya que registrarlos en ningún otro archivo.

#### Scenario: Agregar un portafolio nuevo

- **WHEN** se agrega a la carpeta de contenido un archivo JSON válido con `published: true`
- **THEN** tras el build, el portafolio aparece en el índice, tiene su página propia, figura en el submenú de navegación y en el sitemap, sin que se haya modificado ningún archivo de código

#### Scenario: Retirar un portafolio

- **WHEN** se elimina el archivo JSON de un portafolio
- **THEN** tras el build, su página deja de existir (404) y desaparece del índice, del menú y del sitemap

### Requirement: Esquema del portafolio

Cada archivo SHALL cumplir el esquema de portafolio, que como mínimo define:

- `schemaVersion`.
- `slug`: kebab-case, único y usado en la URL.
- `published`.
- `order`.
- Nombre, eslogan y descripción.
- Tema de color, elegido de una lista cerrada de acentos de la marca.
- Una lista opcional de 1 a 4 "destacados", cada uno con un ícono de una lista cerrada y una etiqueta.
- Imágenes opcionales del hero y de vista previa para redes, con texto alternativo obligatorio cuando hay imagen.
- Un folleto PDF opcional, exportado de Canva, con su ruta local y su tamaño en bytes.
- Una lista de 1 o más paquetes.

Cada paquete SHALL tener:

- Identificador único dentro del portafolio.
- Nombre.
- Precio en pesos colombianos como entero, o nulo para "precio a consultar".
- Público o etapa opcional, por ejemplo "3 a 12 años" o "Primer trimestre".
- Descripción opcional.
- Una referencia opcional a otro paquete del mismo portafolio cuyo contenido incluye.
- Una lista de 1 o más ítems incluidos, cada uno con título y detalle opcional.

#### Scenario: Precio a consultar

- **WHEN** un paquete tiene precio nulo
- **THEN** su diapositiva muestra "Precio a consultar" en lugar de una cifra y el CTA sigue disponible

#### Scenario: Paquete que incluye a otro

- **WHEN** el paquete "Activo" declara que incluye al paquete "Esencial" del mismo portafolio
- **THEN** su diapositiva muestra "Incluye todo lo de Esencial, más:" seguido de sus ítems propios

#### Scenario: Referencia a un paquete inexistente

- **WHEN** un paquete referencia un identificador que no existe en su portafolio
- **THEN** la validación falla

### Requirement: Validación estricta en build

El build SHALL fallar si algún archivo de la carpeta de contenido no cumple el esquema, si hay slugs de portafolio repetidos o si hay identificadores de paquete repetidos dentro de un portafolio. El mensaje de error SHALL indicar el nombre del archivo y la ruta del campo inválido. El esquema SHALL rechazar campos desconocidos.

#### Scenario: JSON con un campo mal escrito

- **WHEN** un archivo trae `"precio": 400000` en lugar del campo definido por el esquema
- **THEN** el build falla y el mensaje nombra el archivo y el campo no reconocido

#### Scenario: Slug duplicado

- **WHEN** dos archivos declaran el mismo `slug`
- **THEN** el build falla e indica ambos archivos

### Requirement: Publicación y orden

Solo los portafolios con `published: true` SHALL generar página, tarjeta, entrada de menú y entrada de sitemap. Los portafolios publicados SHALL mostrarse ordenados por `order` ascendente y, en caso de empate, por nombre.

#### Scenario: Portafolio en borrador

- **WHEN** un archivo válido tiene `published: false`
- **THEN** el build pasa, pero el portafolio no aparece en el sitio y su URL responde 404

### Requirement: JSON Schema exportado como contrato

El repositorio SHALL incluir un archivo JSON Schema generado a partir del mismo esquema que usa el sitio, con descripciones en español para cada campo. Cada archivo de portafolio SHALL referenciarlo con `$schema` para tener validación y autocompletado en el editor. SHALL existir un comando del proyecto que regenere el JSON Schema.

#### Scenario: El esquema cambia

- **WHEN** se modifica el esquema del sitio y se ejecuta el comando de generación
- **THEN** el JSON Schema versionado se actualiza y refleja exactamente los mismos campos y restricciones

### Requirement: Contenido seguro

Los textos de los JSON SHALL tratarse como texto plano: nunca se interpretan como HTML. Las rutas de imagen SHALL ser rutas locales del sitio, que empiezan por `/images/`, y la ruta del folleto SHALL ser local, empezar por `/documentos/paquetes/` y terminar en `.pdf`. Las URLs absolutas o de otros dominios SHALL rechazarse.

#### Scenario: Texto con etiquetas HTML

- **WHEN** una descripción contiene `<script>alert(1)</script>`
- **THEN** la página muestra ese texto literal y no ejecuta nada

#### Scenario: Folleto inexistente

- **WHEN** un portafolio declara un folleto cuya ruta no corresponde a un archivo existente en `public/`
- **THEN** el build falla e indica el portafolio y la ruta

#### Scenario: Imagen externa

- **WHEN** un portafolio declara una imagen `https://otro-dominio.com/x.png`
- **THEN** la validación falla
