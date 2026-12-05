# Datos personales y Ley 1581 de 2012 (Colombia)

La clínica es **responsable del tratamiento** de los datos que entran por el sitio. Los datos de salud son **sensibles** (art. 5 de la Ley 1581) y exigen autorización expresa y protección reforzada. La historia clínica tiene además su propia regulación (Resolución 1995 de 1999): el sitio **no** debe recibir ni mostrar historia clínica.

## Reglas para el código

1. **Autorización previa y expresa.** Todo formulario con datos personales incluye:
   - Una casilla **sin marcar por defecto** y obligatoria, con un texto como "Autorizo el tratamiento de mis datos personales conforme a la Política de tratamiento de datos", enlazado a la política publicada.
   - La validación de esa casilla también **en el servidor**.
   - Si se piden datos de salud, el aviso explícito de que son sensibles y de que su entrega es facultativa.
2. **Minimización.** Pide solo los campos necesarios para la finalidad. No añadas campos "por si acaso" (número de documento, fecha de nacimiento, EPS) sin una finalidad documentada.
3. **Finalidad visible.** Junto al formulario, una frase sobre para qué se usarán los datos.
4. **Derechos ARCO / habeas data.** El formulario de eliminar cuenta y la PQRS deben funcionar. No los rompas ni los ocultes.

## Logs y observabilidad

- **Nunca** registres valores de campos: ni nombre, documento, correo, teléfono, dirección, mensaje, diagnóstico, EPS ni adjuntos. Registra solo metadatos: tipo de formulario, cantidad de campos, marca de tiempo e identificador de correlación (como hace hoy `src/lib/form-delivery.ts`).
- Lo mismo aplica a herramientas de errores (Sentry y similares): desactiva el envío de cuerpos de petición y aplica limpieza de PII.
- No imprimas el objeto `FormData`, `error.cause` ni la entrada completa en `console.error`.

## Transporte y almacenamiento

- Datos personales solo por POST sobre HTTPS. **Nunca** en query string, fragmento, `localStorage`, `sessionStorage` ni cookies.
- No caches respuestas que contengan datos personales (`"use cache"` solo para contenido público).
- Si se envían por correo, el buzón destino es institucional; evita reenviar adjuntos a cuentas personales.
- Si algún día se guardan: cifrado en reposo, acceso restringido y plazo de retención definido.

## Terceros

- Analítica, píxeles y chats reciben datos del navegador. Antes de añadirlos: aviso de cookies con consentimiento, configuración sin PII (sin capturar texto de formularios) y actualización de la política de privacidad. Requiere un change de OpenSpec.
- Grabaciones de sesión (Hotjar, Clarity): prohibidas en páginas con formularios, salvo enmascarado total.

## Checklist para `qa`

- [ ] Casilla de autorización presente, sin marcar y validada en el servidor.
- [ ] Ningún dato personal en logs, en la URL ni en el almacenamiento del navegador.
- [ ] Los campos pedidos tienen una finalidad clara.
- [ ] Enlace a la política de tratamiento de datos vigente.
