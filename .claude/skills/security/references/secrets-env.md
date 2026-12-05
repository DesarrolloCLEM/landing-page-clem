# Secretos y variables de entorno

## Reglas

- **Ningún secreto en el repositorio**: ni claves SMTP, tokens de API, contraseñas ni certificados. Tampoco en comentarios, tests ni ejemplos.
- `NEXT_PUBLIC_*` acaba **dentro del JavaScript del cliente**. Solo valores públicos por naturaleza (URL del sitio, ID público de analítica). Un secreto con ese prefijo es una filtración.
- Los módulos que leen secretos importan `"server-only"`, para que el build falle si se importan desde un Client Component.
- Lee las variables en un único punto por dominio, valida que existan al usarlas y falla con un error claro (sin imprimir su valor).
- Documenta cada variable nueva en `.env.example` con un valor ficticio y una línea de comentario. Nunca copies valores reales.
- Los agentes **no leen ni editan** `.env`, `.env.local` ni `.env.*` reales (lo bloquea `.claude/settings.json`). Si hace falta un valor, se le pide al usuario que lo configure.

## Si se filtra un secreto

1. **Rótalo de inmediato** en el proveedor. Borrarlo del código no basta: queda en el historial de git y en forks.
2. Avisa al usuario. No reescribas el historial (`push --force`) por tu cuenta.
3. Revisa los logs del proveedor en busca de uso indebido.

## Revisión

Antes de dar por terminado un cambio:

```bash
git diff --cached | grep -inE "(api[_-]?key|secret|password|passwd|token|BEGIN (RSA|EC|OPENSSH) PRIVATE)" || echo "sin coincidencias"
```

Cualquier coincidencia se revisa a mano.
