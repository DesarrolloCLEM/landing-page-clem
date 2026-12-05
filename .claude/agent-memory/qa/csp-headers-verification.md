---
name: csp-headers-verification
description: Cómo verificar cabeceras y CSP; next start no envía las cabeceras de headers() en las redirecciones de next.config
metadata:
  type: project
---

Con Next 16.5.0, `next start` no envía las cabeceras de `headers()` en las respuestas de `redirects()` ni en el 308 de barra final (`resolve-routes.js` devuelve `resHeaders: null` al redirigir). Verificado el 2026-12-05. En Vercel el comportamiento está sin confirmar.

**Why:** un criterio que pida cabeceras en una redirección heredada no se puede cumplir en local, y no es un error de `next.config.ts`.

**How to apply:** comprobarlo en un preview de Vercel, no marcarlo como defecto del diff. Para la CSP, `curl` no basta: usar Chrome headless por CDP (eventos `securitypolicyviolation`) con un control negativo. En local, el 404 de `/_vercel/insights/script.js` es esperado (solo existe en Vercel) y no es un bloqueo de CSP.
