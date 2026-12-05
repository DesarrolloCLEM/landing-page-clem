# XSS, contenido dinámico y enlaces

React escapa por defecto el texto interpolado en JSX. Los agujeros aparecen al saltarse ese escape.

## `dangerouslySetInnerHTML`

- Prohibido para contenido que venga de usuarios, de parámetros de URL o de fuentes externas.
- **Única excepción: JSON-LD** (`src/config/structured-data.ts`). Serializa escapando `<` para que una cadena con `</script>` no cierre la etiqueta:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }}
/>
```

- Si en el futuro hay HTML de un CMS, sanitízalo en el servidor con una librería mantenida (DOMPurify o isomorphic-dompurify) y una lista estricta de etiquetas permitidas.

## URLs dinámicas

- `href` y `src` construidos a partir de datos: valida el esquema con `new URL()` y una lista permitida (`https:`, `mailto:`, `tel:`), o acepta rutas internas que empiecen por `/` y no por `//`.
- `javascript:`, `data:` y `vbscript:` están prohibidos en `href`.
- Construye enlaces de WhatsApp, `tel:` y `mailto:` con `encodeURIComponent` en cada parámetro.

## Enlaces externos

- `target="_blank"` siempre con `rel="noopener noreferrer"`.
- Los enlaces a documentos legales o de transparencia en dominios de terceros se revisan: preferir HTTPS y dominios oficiales.

## Redirecciones

- `redirect()` y `NextResponse.redirect()` solo a rutas internas fijas o de `src/config/redirects.ts`.
- Nunca redirigir a un destino tomado de `searchParams` (`?next=`, `?url=`) sin validarlo contra una lista permitida.

## iframes (mapas, videos)

- Solo de orígenes conocidos (Google Maps, YouTube con `youtube-nocookie.com`), declarados en `frame-src` de la CSP.
- Con `loading="lazy"`, `title` descriptivo en español y `referrerPolicy="strict-origin-when-cross-origin"`.
- Usa `sandbox` cuando el contenido embebido lo permita.

## Parámetros de búsqueda

- Valores de `searchParams` mostrados en pantalla: solo como texto JSX, nunca como HTML ni como clase o estilo arbitrario.
