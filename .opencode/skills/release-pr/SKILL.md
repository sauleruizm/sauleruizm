---
name: Release and PR
description: Prepara commits y pull requests con evidencia, sin push ni merge automáticos
---

# Commit y PR

## Antes del commit

1. `node scripts/workflow.mjs require <id> spec design plan verification review security`
2. Revisa `git status`, `git diff --stat` y el diff completo.
3. Comprueba que solo se incluyen archivos de la historia.
4. Pide aprobación específica de `commit` y regístrala.
5. Haz `git add` solo de los archivos revisados y `git commit` con un mensaje claro.
6. No hagas push en este paso.

## Antes del PR

1. `node scripts/workflow.mjs require <id> commit`
2. Escribe `specs/<id>/pr.md` con resumen, cambios, pruebas, riesgos, rollback y checklist.
3. Pide aprobación específica de `pr`.
4. Crea el PR con `gh pr create --body-file specs/<id>/pr.md`.
5. No hagas merge, no fuerces push y no cierres issues automáticamente.

## Reglas

- Nunca mezcles cambios no relacionados en el commit.
- Nunca incluyas secretos, `.env` ni datos personales.
- Si el diff no coincide con lo aprobado, detente.
- El PR debe enlazar la historia y la evidencia de verificación.
