---
name: check-redirects-base-url
description: check:redirects usa localhost:3000 por defecto; con otro puerto hay que pasar la URL o da falsos 404
metadata:
  type: feedback
---

`pnpm check:redirects` apunta a `http://localhost:3000` si no se le pasa base. En worktrees con otro puerto (p. ej. 3101) puede golpear el servidor de otra sesión y reportar 404 falsos.

**How to apply:** correr `node scripts/check-redirects.mjs http://localhost:<puerto>` contra el build propio.
