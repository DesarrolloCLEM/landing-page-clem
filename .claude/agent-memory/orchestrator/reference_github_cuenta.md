---
name: github-cuenta-camiloparrax8
description: Push y PRs de DesarrolloCLEM/landing-page-clem se hacen con la cuenta gh camiloparrax8, sin cambiar la cuenta activa global
metadata:
  type: reference
---

La cuenta activa de gh en esta máquina es camilopVyrtium (sin permiso de escritura en DesarrolloCLEM/landing-page-clem: push da 403). Este repo se publica con camiloparrax8.

**Why:** 2026-12-14 el usuario eligió usar camiloparrax8 solo aquí, sin `gh auth switch`, para no afectar los repos de Vyrtium.
**How to apply:** push con
`git -c credential.helper= -c 'credential.helper=!f(){ echo username=x-access-token; echo "password=$(gh auth token --user camiloparrax8)"; }; f' push ...`
y gh con `GH_TOKEN=$(gh auth token --user camiloparrax8) gh pr create ...`. Nunca imprimir el token.
