# Formularios y Server Actions

Las Server Actions son **endpoints HTTP públicos**: cualquiera puede invocarlas con un POST hecho a mano, sin pasar por el formulario. Trátalas como una API expuesta a internet.

## Validación en el servidor

- Valida **dentro** de la acción, como primera instrucción, antes de cualquier efecto.
- Lee cada campo por nombre conocido y conviértelo explícitamente:

```ts
"use server";
import "server-only";

const MAX = { name: 120, email: 254, phone: 20, message: 2000 } as const;
const PQRS_TYPES = ["peticion", "queja", "reclamo", "sugerencia", "felicitacion"] as const;

function readText(data: FormData, key: string, max: number): string | null {
  const value = data.get(key);
  if (typeof value !== "string") return null; // rechaza File y ausencias
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > max) return null;
  return trimmed;
}
```

- **Enums:** compara contra una lista permitida (`PQRS_TYPES.includes(value)`), nunca aceptes el valor tal cual.
- **Correo:** longitud ≤ 254 y una expresión simple sin backtracking catastrófico (evita regex anidadas tipo `(a+)+`, que permiten ReDoS).
- **Teléfono y documento:** solo dígitos tras normalizar, con longitud acotada.
- **Texto libre:** longitud máxima siempre; elimina caracteres de control (`/[\u0000-\u001F\u007F]/g`, salvo saltos de línea en mensajes).
- Si el proyecto adopta una librería de esquemas (Zod, Valibot), úsala para todo; mientras no exista, no la añadas sin aprobación.
- Devuelve `{ ok: false, errors: { campo: "mensaje genérico" } }`. Nunca reflejes el valor recibido en un mensaje HTML sin escapar.

## Inyección en canales de envío

- **Correo (SMTP):** rechaza `\r` y `\n` en cualquier campo que acabe en una cabecera (asunto, remitente, nombre). Así se evita la inyección de cabeceras.
- Nunca uses el correo del usuario como `From`. Usa una dirección propia y pon la del usuario en `Reply-To` tras validarla.
- **HTML de correo:** escapa `& < > " '` en cada valor interpolado, o envía texto plano.
- **Base de datos (si llega a existir):** solo consultas parametrizadas u ORM, nunca concatenación de strings.

## Anti-spam y abuso

- **Honeypot:** un campo oculto con CSS (no `type="hidden"`), `tabIndex={-1}`, `autoComplete="off"` y `aria-hidden`. Si llega con valor, responde éxito falso sin procesar.
- **Tiempo mínimo:** rechaza envíos hechos menos de unos 3 s después de renderizar (marca de tiempo firmada o validada en el servidor).
- **Límite de frecuencia** por IP en el servidor o el edge (por ejemplo, 5 envíos cada 10 min). En plataformas serverless requiere un almacén compartido (KV o Redis) o el firewall de la plataforma: un `Map` en memoria no basta.
- Si el abuso persiste, un CAPTCHA respetuoso con la privacidad (Turnstile), que exige actualizar la CSP.

## Subida de archivos

- Tamaño máximo comprobado en el servidor (`file.size`) y también en `serverActions.bodySizeLimit` de `next.config.ts`.
- Lista permitida de MIME **y** extensión (por ejemplo `application/pdf`, `image/jpeg`, `image/png`) y verificación de los *magic bytes* del contenido. El MIME que manda el cliente se puede falsificar.
- Nunca uses el nombre original como ruta: genera un identificador (`crypto.randomUUID()`) y descarta `../`, `/` y `\`.
- Nunca guardes subidas en `public/` ni las sirvas desde el mismo origen con su tipo original.
- SVG subido por un usuario = posible XSS. No lo aceptes.

## CSRF y origen

- Next compara `Origin` con `Host` en las Server Actions. Si hay proxies o dominios extra, configura `serverActions.allowedOrigins` con dominios exactos, nunca comodines amplios.
- No crees Route Handlers `POST` que muten estado sin verificar el origen.

## Errores

- `try/catch` alrededor del envío: registra un identificador del error y el tipo de formulario, **sin** campos del usuario, y devuelve un mensaje genérico en español.
- Nunca devuelvas `error.message` ni el stack al cliente.
