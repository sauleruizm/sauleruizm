---
description: Prepara worktrees para tareas independientes de una historia
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan`.
2. Ejecuta `node scripts/workflow.mjs models $1` para conocer el perfil y el agente implementador.
3. Lee `tasks.md` y selecciona solo tareas marcadas como paralelizables, sin archivos compartidos ni dependencias entre sí.
4. Si no hay tareas seguras para paralelizar, dilo y detente.
5. Para cada tarea seleccionada, ejecuta:
   `node scripts/worktree.mjs create $1 <task-id>`
6. Muestra los worktrees creados y el comando para cada sesión:
   `/story.implement $1 <task-id>`
   Indica que cada sesión debe usar el agente `<perfil>-orchestrator`.
7. No ejecutes implementaciones en paralelo desde esta sesión. No fusiones ramas, no hagas commit y no elimines worktrees sin aprobación.
8. Recuerda que un worktree no es una barrera de seguridad y que la integración requiere revisión.
