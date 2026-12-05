# Cabeceras HTTP y Content Security Policy

Antes de tocar `next.config.ts` lee la guía de cabeceras y CSP de esta versión de Next en `node_modules/next/dist/docs/` (busca `headers` y `content-security-policy`). La API puede diferir de lo que recuerdas.

## Cabeceras base (en `headers()` de `next.config.ts`, para `source: "/:path*"`)

| Cabecera | Valor recomendado |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` (solo con HTTPS en todos los subdominios) |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()` |
| `X-Frame-Options` | `DENY` (respaldo de `frame-ancestors`) |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Content-Security-Policy` | ver abajo |

Además: `poweredByHeader: false` en la configuración.

## CSP

Punto de partida para un sitio prerenderizado sin scripts de terceros:

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
frame-src https://www.google.com https://www.youtube-nocookie.com;
frame-ancestors 'none';
form-action 'self';
base-uri 'self';
object-src 'none';
upgrade-insecure-requests;
```

- **Nonces vs `unsafe-inline`:** una CSP con nonce requiere renderizado dinámico (lee la cabecera en cada petición) y rompe el prerenderizado estático (`○`) del sitio. Para este proyecto se acepta `'unsafe-inline'` en `script-src` **solo** mientras no haya contenido de usuario renderizado como HTML. Si se cambia a nonces, se decide en un change de OpenSpec.
- **Prohibido:** `'unsafe-eval'` en producción, `*` o `https:` como fuente, `data:` en `script-src`.
- Cada servicio externo nuevo (analítica, chat, CAPTCHA, mapas) se añade con su dominio exacto en la directiva mínima necesaria, y el cambio pasa por `qa`.
- Despliega primero con `Content-Security-Policy-Report-Only` si el cambio es grande, y luego actívalo.

## Imágenes remotas

- `images.remotePatterns` con `protocol: "https"`, `hostname` exacto y `pathname` acotado. Nunca `hostname: "**"`.

## Verificación

- Tras `pnpm build && pnpm start`, ejecuta `curl -sI http://localhost:3000/ | grep -iE "content-security|strict-transport|x-content|referrer|permissions"`.
- La consola del navegador no debe mostrar violaciones de CSP en ninguna página.
