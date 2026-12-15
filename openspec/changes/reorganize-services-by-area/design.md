## Context

El motivo y el alcance del cambio están en `proposal.md`, y los requisitos en `specs/services-navigation/spec.md`.

Estado actual:

- **Sitio principal.** `src/config/navigation.ts` define `NavItem = NavLink & { children?: NavLink[] }`. "Nuestros servicios" tiene 9 hijos planos.
  - `src/components/layout/nav-menu.tsx` es una isla cliente: abre un panel `w-72` de una columna, con `aria-expanded`, Escape y clic fuera.
  - `src/components/layout/mobile-nav.tsx` es un `<dialog>` con un `<details>` por ítem.
  - Las páginas salen de `src/config/services/` (`allServices`): 6 unidades, 5 opciones de hospitalización, 3 programas y 29 especialidades.
- **Portafolio.** `src/features/portfolio/data/portfolio-nav.ts` define `portfolioMainNav`, `portfolioSpecialtyGroups` (8 grupos) y `portfolioStandaloneSpecialties` (13).
  - `portfolio-nav-menu.tsx` (escritorio) y `portfolio-mobile-nav.tsx` (móvil) los pintan. Ya tienen un mega menú de 4 columnas y acordeones anidados.
  - Las páginas salen de `src/features/portfolio/data/portfolio-pages.ts` y `portfolio-specialties.ts`: 7 unidades, 5 opciones de hospitalización, 3 programas y 21 especialidades.
- **Arquitectura.** `app → features → components → config/lib`. Una feature no importa otra. `config` solo importa `lib`.

## Goals / Non-Goals

**Goals:**

- Una sola definición de las 9 áreas que consuman los dos sitios.
- Un enlace roto en el menú rompe el build, no la experiencia del paciente.
- Reutilizar los patrones accesibles que ya existen (panel con `aria-expanded`, `<details>` en móvil) en lugar de crear un sistema de menú nuevo.

**Non-Goals:**

- Unificar en un solo componente los menús del sitio principal y del portafolio. Tienen cabeceras, estilos y contenedores distintos, así que unificarlos sería otro change.
- Animaciones nuevas en los paneles.

## Decisions

### 1. Fuente única en `src/config/services/areas.ts`

Se exporta `serviceAreas: ServiceArea[]` con `{ id, label, services: { label, href, portfolioHref }[] }`.

- `id` es un slug en español (`atencion-hospitalaria-y-critica`…). Se usa como `key` y en los `id` de los paneles.
- `href` es el destino en el sitio principal. Se construye con helpers locales: `unit("cuidado-critico")`, `specialty("urologia")`, `program("nace-con-esperanza")` y `hospitalization("pediatrica")`.
- `portfolioHref` es el destino en el portafolio.

Va en `config` porque es la fuente de verdad de la navegación, como `navigation.ts`, y tanto `config/navigation.ts` como `features/portfolio` pueden importarla sin violar las fronteras.

*Alternativas descartadas:*

- **Duplicar la lista en cada sitio:** 61 servicios × 2 se desincronizarían.
- **Claves semánticas resueltas por cada sitio** (`target: "mastologia"`): agrega una capa de indirección sin beneficio, porque los dos destinos son explícitos y revisables en una tabla.

### 2. Validación en build

- **Sitio principal.** `areas.ts` valida al cargar el módulo. Cada `href` sin el `#ancla` debe existir en `allServices` o ser `/servicios/` o `/servicios/programas/`. Si no, lanza `Error("Servicios por área › <servicio>: destino inexistente <href>")`.
- **Portafolio.** `config` no puede conocer las páginas del portafolio, así que la validación del `portfolioHref` vive en `features/portfolio/data/portfolio-nav.ts`.
  - Se compara con `portfolioUnitSlugs`, `portfolioHospitalizationSlugs`, `portfolioProgramSlugs` y las claves de `portfolioSpecialtyPages`.
  - La única excepción admitida es un `href` del sitio principal que empiece por `/servicios/especialidades/` (Otorrinolaringología).

Ambos módulos se evalúan durante el prerender, así que el error rompe `pnpm build`. No hay framework de pruebas en el repo y esto cubre el requisito sin agregar dependencias.

### 3. Tipo de grupo en la navegación principal

`NavItem` añade `groups?: NavGroup[]`, con `NavGroup = { id: string; label: string; links: NavLink[] }`.

- "Nuestros servicios" se declara con `groups`, que salen de `serviceAreas` mapeando `href`.
- `children` queda con los dos enlaces de pie: "Programas especiales" y "Todos los servicios".
- Los ítems sin `groups` no cambian.

Se descarta hacer `children` recursivo porque obligaría a tocar todos los ítems y los componentes, cuando solo un ítem lo necesita.

### 4. Panel de escritorio del sitio principal (`nav-menu.tsx`, isla cliente ya existente)

Sigue siendo `"use client"` por la misma razón de hoy: `aria-expanded`, Escape y clic fuera no se pueden resolver con CSS de forma accesible. No se crea ninguna isla nueva.

Con `groups`, el panel cambia de forma:

- **Posición:** deja de ser `absolute left-0 w-72` del `li` y pasa a estar centrado bajo la cabecera, con ancho `w-[min(72rem,calc(100vw-3rem))]`.
- **Columnas:** CSS `columns-3`, y `columns-4` desde `2xl`, con `break-inside-avoid` por área para que las áreas largas no se partan.
- **Altura:** `max-h-[calc(100svh-9rem)]` con `overflow-y-auto`, para que el panel nunca empuje la página.
- **Enlaces:** más compactos (`py-1.5 text-sm`). En escritorio con puntero fino basta. El tamaño de objetivo de WCAG 2.5.8 (24 × 24 px) se cumple.
- **Pie:** una franja con `border-t` y los `children`.

El `li` pierde `relative` solo cuando hay `groups`, para que el panel se ancle al `nav`.

*Alternativa descartada:* una grilla de 3 × 3. Las áreas tienen entre 2 y 11 servicios y la grilla deja huecos grandes. Las columnas CSS equilibran la altura.

### 5. `aria-current` una sola vez

Varios servicios comparten destino (por ejemplo, 5 apuntan a Medicina interna). Se marca `aria-current="page"` solo en el **primer** enlace del panel cuyo `href` sin ancla coincide con `pathname`. El cálculo se hace una vez por render con un `Set` de destinos ya marcados. Lo mismo aplica en el portafolio y en móvil.

### 6. Móvil del sitio principal (`mobile-nav.tsx`)

Dentro del `<details>` de "Nuestros servicios" se pinta un `<details>` por área, cerrado por defecto, con `summary` de fila de 44 px. Al final van los `children` como enlaces normales. El patrón y las clases se copian de `portfolio-mobile-nav.tsx` (`group/sub`), que ya está probado.

### 7. Portafolio

- **Menú principal.** `portfolioMainNav` pierde el enlace "Nuestros servicios". El desplegable se renombra a "Nuestros servicios" y ocupa su posición: Inicio, ¿Quiénes somos?, **Nuestros servicios ▾**, Nueva infraestructura, Historias. Se reemplaza el `slice(0, 3)` por `slice(0, 2)`.
- **Datos.** `portfolio-nav.ts` exporta `portfolioServiceAreas`, que sale de `serviceAreas` mapeando `portfolioHref` y validando (decisión 2), y `portfolioServicesFooter` con "Programas especiales" y "Ver todos los servicios".
- **Limpieza.** Se eliminan `portfolioSpecialtyGroups`, `portfolioStandaloneSpecialties`, `PortfolioSpecialtyGroup` y el bloque "Otras especialidades".
- **Escritorio.** `portfolio-nav-menu.tsx` mantiene su panel (`w-[min(64rem,…)]`, `max-h-[70vh] overflow-y-auto`) y pasa de grilla a `columns-2 lg:columns-3` con `break-inside-avoid`. Con 61 enlaces, la grilla de 4 columnas dejaba huecos.
- **Móvil.** `portfolio-mobile-nav.tsx` cambia `portfolioSpecialtyGroups` por `portfolioServiceAreas`, en el mismo patrón de acordeón anidado.

### 8. Tabla de destinos

Las anclas solo se usan donde la sección existe. Cuando una celda dice "igual", el destino del portafolio sigue el mismo patrón bajo `/portafolio/…`.

| Área | Servicio | Sitio principal (`/servicios/…`) | Portafolio (`/portafolio/…`) |
|---|---|---|---|
| 1 | Urgencias | `urgencias/` | `urgencias/` |
| 1 | Hospitalización adultos | `hospitalizacion/` | `hospitalizacion/` |
| 1 | Hospitalización pediátrica | `hospitalizacion/pediatrica/` | `hospitalizacion/pediatrica/` |
| 1 | Cuidado básico, intermedio e intensivo (adultos, pediátrico y neonatal; 7 servicios) | `cuidado-critico/#unidades` | `cuidado-critico/` |
| 2 | Cardiología | `especialidades/medicina-interna/` | `especialidades/medicina-interna/` |
| 2 | Cirugía cardiovascular, Cirugía vascular y angiológica | `especialidades/cirugia-cardiovascular/` | igual |
| 3 | Medicina general, Enfermería, Vacunación | `consulta-externa/` | `consulta-externa/` |
| 3 | Medicina interna, Hematología, Gastroenterología, Nefrología, Reumatología | `especialidades/medicina-interna/` | igual |
| 3 | Dermatología | `especialidades/dermatologia/` | igual |
| 3 | Nutrición y dietética | `especialidades/nutricion-y-dieta/` | igual |
| 4 | Cirugía general, gastrointestinal, hepatobiliar y pancreática | `especialidades/cirugia-general/` | igual |
| 4 | Cirugía de tórax | `especialidades/cirugia-de-torax/` | `especialidades/cirugia-general/` |
| 4 | Cirugía plástica y estética | `especialidades/cirugia-plastica-y-reconstructiva/` | igual |
| 4 | Cirugía maxilofacial, Cirugía oral | `especialidades/cirugia-maxilofacial/` | igual |
| 4 | Urología, Oftalmología, Anestesiología | `especialidades/<propia>/` | igual |
| 4 | Otorrinolaringología | `especialidades/otorrinolaringologia/` | `/servicios/especialidades/otorrinolaringologia/` (sitio principal, como hoy) |
| 5 | Ortopedia y traumatología, Cirugía de la mano | `especialidades/ortopedia-y-traumatologia/` | igual |
| 6 | Neurología, Neurocirugía | `especialidades/<propia>/` | igual |
| 6 | Psicología | `especialidades/salud-mental/` | igual |
| 7 | Ginecobstetricia, Cirugía ginecológica y laparoscópica, Mastología, Cirugía mamaria | `especialidades/ginecologia-y-obstetricia/` | `ginecologia-y-obstetricia/` (unidad) |
| 7 | Atención del parto | `programas/nace-con-esperanza/` | `programas/nace-con-esperanza/` |
| 8 | Pediatría, Endocrinología, Infectología, Nefrología y Neumología pediátricas | `especialidades/pediatria/` | `especialidades/pediatria/` |
| 8 | Cirugía pediátrica | `especialidades/cirugia-pediatrica/` | `especialidades/pediatria/` |
| 8 | Cardiología pediátrica | `especialidades/cardiologia-pediatrica/` | igual |
| 9 | Laboratorio clínico, Toma de muestras, Diagnóstico vascular, Gestión pretransfusional, Servicio farmacéutico | `diagnostico-y-apoyo-terapeutico/` | `diagnostico-y-apoyo-terapeutico/` |
| 9 | Imágenes diagnósticas ionizantes y no ionizantes | `especialidades/radiologia/` | `especialidades/radiologia/` |
| 9 | Medicina física y rehabilitación | `especialidades/medicina-fisica-y-rehabilitacion/` | igual |
| 9 | Fisioterapia, Terapia respiratoria | `especialidades/fisioterapia/` | igual |

Los destinos menos evidentes, que la clínica debe confirmar (ver Open Questions), son:

- Cardiología → Medicina interna: no existe una página de cardiología de adultos, y Medicina interna la describe como subespecialidad.
- Enfermería y Vacunación → Consulta externa.
- Diagnóstico vascular → Diagnóstico y apoyo terapéutico.

## Risks / Trade-offs

- **[Conflicto con `feat/paquetes-json`]** Esa rama, sin fusionar, cambia `nav-menu.tsx` (rejilla para muchos hijos con `MANY_CHILDREN`) y `navigation.ts` (hijos de "Paquetes integrales" desde JSON). → La rama que se fusione segunda se rebasa sobre `origin/develop` y conserva ambas cosas: la rejilla aplica a `children` largos y el panel de grupos a `groups`. `qa` revisa la resolución.
- **[Panel alto en portátiles]** 61 enlaces y 9 encabezados no caben sin desplazamiento a 720 px de alto. → El desplazamiento es interno al panel (`max-h` + `overflow-y-auto`) y se verifica a 1280 × 720 que se alcance el último servicio.
- **[Varios servicios con el mismo destino]** Puede parecer redundante que 5 servicios lleven a Medicina interna. → Es la decisión del usuario: refleja la oferta real de la clínica y evita enlaces rotos. La página de destino ya describe esas subespecialidades.
- **[Validación que rompe el build]** Un slug renombrado en el futuro rompe el build. → Es intencional y el mensaje nombra el servicio y el destino.

## Migration Plan

No hay migración de datos ni rutas que cambien. El despliegue es el merge del PR a `develop`. Para revertir, se revierte el commit: las páginas no cambian y el menú anterior vuelve.

## Open Questions

- La clínica debe confirmar los destinos menos evidentes de la tabla (Cardiología, Enfermería, Vacunación, Diagnóstico vascular). Cambiarlos es editar una línea de `areas.ts` y no afecta a los specs ni a las tareas.
