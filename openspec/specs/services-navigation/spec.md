# services-navigation Specification

## Purpose
Organizar los servicios de Clínica La Esperanza en las 9 áreas que definió la clínica, con la misma estructura en el menú del sitio principal y en el del portafolio, para que el paciente encuentre cada servicio en el mismo lugar y ningún enlace del menú quede roto.

## Requirements

### Requirement: Servicios organizados en 9 áreas

Los menús de servicios del sitio principal y del portafolio SHALL mostrar exactamente estas 9 áreas, en este orden y con estos servicios, también en este orden:

1. **Atención hospitalaria y crítica:** Urgencias, Hospitalización adultos, Hospitalización pediátrica, Cuidado básico neonatal, Cuidado intermedio adultos, Cuidado intermedio pediátrico, Cuidado intermedio neonatal, Cuidado intensivo adultos, Cuidado intensivo pediátrico, Cuidado intensivo neonatal.
2. **Salud cardiovascular:** Cardiología, Cirugía cardiovascular, Cirugía vascular y angiológica.
3. **Medicina especializada del adulto:** Medicina general, Medicina interna, Hematología, Dermatología, Gastroenterología, Nefrología, Reumatología, Enfermería, Vacunación, Nutrición y dietética.
4. **Especialidades quirúrgicas:** Cirugía general, Cirugía gastrointestinal, Cirugía hepatobiliar y pancreática, Cirugía de tórax, Cirugía plástica y estética, Cirugía maxilofacial, Cirugía oral, Urología, Oftalmología, Otorrinolaringología, Anestesiología.
5. **Ortopedia y salud musculoesquelética:** Ortopedia y traumatología, Cirugía de la mano.
6. **Neurociencias y salud mental:** Neurología, Neurocirugía, Psicología.
7. **Salud integral de la mujer:** Ginecobstetricia, Cirugía ginecológica y laparoscópica, Atención del parto, Mastología, Cirugía mamaria.
8. **Pediatría especializada:** Pediatría, Cirugía pediátrica, Cardiología pediátrica, Endocrinología pediátrica, Infectología pediátrica, Nefrología pediátrica, Neumología pediátrica.
9. **Diagnóstico, rehabilitación y apoyo terapéutico:** Laboratorio clínico, Toma de muestras de laboratorio clínico, Imágenes diagnósticas ionizantes, Imágenes diagnósticas no ionizantes, Diagnóstico vascular, Gestión pretransfusional, Servicio farmacéutico, Medicina física y rehabilitación, Fisioterapia, Terapia respiratoria.

Ambos menús SHALL tomar las áreas y los servicios de una única fuente de datos, de modo que cambiar un nombre o el orden se haga en un solo lugar.

#### Scenario: Mismo contenido en ambos sitios

- **WHEN** se compara el desplegable "Nuestros servicios" del sitio principal con el del portafolio
- **THEN** ambos muestran las mismas 9 áreas con los mismos 61 servicios, con nombres y orden idénticos

#### Scenario: Especialidad fuera del documento

- **WHEN** se abre cualquiera de los dos menús
- **THEN** no aparecen Psiquiatría, Fonoaudiología, Alergología, Neonatología, Hemodinamia, Electrofisiología, Medicina del dolor, Radiología intervencionista, Imágenes cardíacas, Hemato-oncología pediátrica ni las demás especialidades que no están en el documento de la clínica

### Requirement: Cada servicio enlaza a su página o a la más cercana

Cada servicio del menú SHALL ser un enlace interno a su página propia en el sitio correspondiente (`/servicios/…` en el sitio principal, `/portafolio/…` en el portafolio) o, si no la tiene, a la página existente que lo describe. La única excepción es Otorrinolaringología en el portafolio, que enlaza a la página del sitio principal porque el portafolio no tiene esa página. Si un destino del menú no corresponde a una página publicada, el build SHALL fallar.

#### Scenario: Servicio con página propia

- **WHEN** el usuario elige "Urología" en el menú del sitio principal
- **THEN** llega a `/servicios/especialidades/urologia/`

#### Scenario: Servicio sin página propia

- **WHEN** el usuario elige "Mastología" en el menú del portafolio
- **THEN** llega a la página de ginecología y obstetricia del portafolio y no a una página 404

#### Scenario: Destino inexistente

- **WHEN** un servicio del menú apunta a una especialidad o unidad que no existe en su sitio
- **THEN** `pnpm build` falla con un mensaje que nombra el servicio y el destino inválido

### Requirement: Las páginas de especialidades que salen del menú siguen publicadas

Las páginas de especialidades que dejan de aparecer en el menú (por ejemplo `/servicios/especialidades/fonoaudiologia/`, `/servicios/especialidades/alergologia/`, `/portafolio/especialidades/fonoaudiologia/`) SHALL seguir respondiendo 200 y el sitio principal SHALL seguir listándolas en el sitemap.

#### Scenario: Enlace antiguo compartido

- **WHEN** un paciente abre `/servicios/especialidades/alergologia/` desde un enlace compartido antes del cambio
- **THEN** la página carga con estado 200 y sin redirección

### Requirement: Desplegable por áreas en escritorio

En pantallas de escritorio, "Nuestros servicios" SHALL abrir un panel con las 9 áreas como encabezados y sus servicios debajo. Al pie del panel SHALL haber dos enlaces: en el sitio principal, "Programas especiales" (`/servicios/programas/`) y "Todos los servicios" (`/servicios/`); en el portafolio, "Programas especiales" (`/portafolio/programas/`) y "Ver todos los servicios" (`/portafolio/#NuestrosServicios`). El panel SHALL caber en la ventana: si el contenido es más alto que el espacio bajo la cabecera, el panel se desplaza internamente y la página no. El panel SHALL conservar el comportamiento accesible actual: botón con `aria-expanded` y `aria-controls`, cierre con Escape que devuelve el foco al botón, cierre al hacer clic fuera y navegación completa con teclado.

#### Scenario: Ventana de portátil

- **WHEN** el usuario abre "Nuestros servicios" en una ventana de 1280 × 720 px
- **THEN** el panel muestra las áreas en varias columnas, no se sale de la ventana y se puede llegar a "Terapia respiratoria" desplazándose dentro del panel

#### Scenario: Cierre con Escape

- **WHEN** el foco está en un servicio del panel y el usuario pulsa Escape
- **THEN** el panel se cierra y el foco vuelve al botón "Nuestros servicios"

#### Scenario: Página actual marcada una sola vez

- **WHEN** el usuario está en `/servicios/especialidades/medicina-interna/` y abre el panel, donde varios servicios enlazan a esa página
- **THEN** como máximo un enlace del panel tiene `aria-current="page"`

### Requirement: Áreas plegables en móvil

En el menú móvil de ambos sitios, "Nuestros servicios" SHALL ser una sección plegable que contiene las 9 áreas, y cada área SHALL ser a su vez plegable y estar cerrada al abrir el menú. Cada fila táctil SHALL medir al menos 44 px de alto.

#### Scenario: Abrir un área en móvil

- **WHEN** en un teléfono de 375 px el usuario abre el menú, despliega "Nuestros servicios" y luego "Pediatría especializada"
- **THEN** ve los 7 servicios de esa área y las demás áreas siguen cerradas

### Requirement: Un solo punto de entrada a servicios en el portafolio

El menú del portafolio SHALL tener una sola entrada de servicios: el desplegable "Nuestros servicios", que reemplaza al enlace "Nuestros servicios" y al desplegable "Nuestras especialidades". Las demás entradas (Inicio, ¿Quiénes somos?, Nueva infraestructura, Historias) se mantienen en su orden.

#### Scenario: Menú superior del portafolio

- **WHEN** el usuario ve el menú del portafolio en escritorio
- **THEN** ve, en orden, Inicio, ¿Quiénes somos?, Nuestros servicios (desplegable), Nueva infraestructura e Historias, y no ve "Nuestras especialidades"
