---
name: Implementation work
description: Implementa una tarea aprobada con alcance acotado y sin commit
---

# Implementación

## Procedimiento

1. `node scripts/workflow.mjs require <id> spec design plan`
2. Lee `plan.md`, `tasks.md`, `acceptance.md`, `design/design.md` y el perfil de tecnología.
3. Identifica la tarea y sus archivos. Si el plan es ambiguo o el cambio excede el alcance, detente.
4. `node scripts/workflow.mjs set <id> implementation in-progress`
5. Implementa solo esa tarea. No añadas dependencias sin aprobación.
6. Ejecuta las comprobaciones enfocadas disponibles.
7. Escribe `specs/<id>/implementation.md` con archivos, comandos, resultados, desviaciones y pendientes.
8. Actualiza el estado de la tarea en `tasks.md`.
9. `node scripts/workflow.mjs set <id> implementation done` o `blocked` con motivo.

## Reglas

- No hagas commit, push ni PR.
- No modifiques `workflow.json`.
- No toques archivos de otras tareas o historias.
- No ocultes fallos de compilación o tests.
- Si trabajas en un worktree, indica la rama y el worktree en `implementation.md`.
