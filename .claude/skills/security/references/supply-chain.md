# Dependencias y cadena de suministro

Cada dependencia es código de terceros que se ejecuta en el build (y a veces en el navegador del paciente) con los permisos del proyecto.

## Antes de `pnpm add`

Solo con autorización explícita del encargo o del usuario. Verifica:

1. **¿Hace falta?** Primero HTML nativo, CSS, APIs de React o Next, o una utilidad de pocas líneas en `src/lib/`.
2. **Nombre exacto** letra por letra, contra la documentación oficial (typosquatting: `lodahs`, `react-dom-router`...).
3. **Salud:** mantenimiento reciente, descargas semanales significativas, repositorio público enlazado y pocos issues de seguridad abiertos.
4. **Scripts de instalación:** revisa `preinstall`, `install` y `postinstall` en su `package.json`. pnpm no los ejecuta para dependencias nuevas salvo que se aprueben (`pnpm approve-builds`); no los apruebes sin revisarlos.
5. **Licencia** compatible (MIT, Apache-2.0, BSD, ISC). Evita GPL o AGPL en código que se distribuye.
6. **Peso en el cliente:** si va al navegador, mide el impacto. Prefiere importar solo lo que se usa.
7. **Versión publicada hace muy poco** (menos de unos días): espera o fija la anterior. Las versiones comprometidas suelen detectarse en pocos días.

## Mantenimiento

- `pnpm-lock.yaml` siempre commiteado. Instalaciones de CI con `pnpm install --frozen-lockfile`.
- Rangos con `^` aceptables. Prohibidos `*`, `latest` y URLs de git sin commit fijo.
- `pnpm audit --prod` en cada cambio de dependencias. Vulnerabilidad alta o crítica alcanzable = bloqueante.
- Actualiza Next y React con prioridad cuando haya avisos de seguridad (por ejemplo, fallos en Server Actions o en el middleware).
- Al quitar una funcionalidad, quita sus dependencias.

## Código de terceros en tiempo de ejecución

- Ningún `<script src>` de CDN sin SRI (`integrity`) y sin declararlo en la CSP. Prefiere autoalojar.
- Fuentes vía `next/font` (autoalojadas), no por enlaces a Google Fonts.
