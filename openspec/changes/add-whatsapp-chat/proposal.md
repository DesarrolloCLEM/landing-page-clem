## Why

La clínica quiere que el WhatsApp 310 391 9186 sea su canal de contacto en todo el sitio. Hoy conviven un PBX y otro número de WhatsApp, y el botón flotante está apagado.

## What Changes

- El 310 391 9186, con enlace a WhatsApp, reemplaza al PBX y al 317 372 1211 en el sitio y en el portafolio.
- El sitio principal muestra un botón flotante que abre un chat con temas que llevan el mensaje escrito. El portafolio no lo muestra.
- Conservan el PBX la línea de urgencias, la lista de extensiones de `/contacto/`, la política de datos y los datos estructurados.

## Capabilities

### New Capabilities

- `whatsapp-contact`: número de contacto por WhatsApp y chat flotante del sitio.

### Modified Capabilities

Ninguna.

## Impact

- `src/config/site.ts`, `src/components/layout/` y las features `appointments`, `contact`, `home`, `patients`, `packages`, `portfolio`. No cambian rutas ni dependencias.
- El chat usa el `popover` nativo en un Server Component: no hay `"use client"` nuevo.

## Fuera de alcance

- Un chat con respuestas dentro del sitio: la conversación ocurre en WhatsApp.
- Cambiar la línea de urgencias o las extensiones.
