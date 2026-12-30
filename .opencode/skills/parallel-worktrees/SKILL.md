---
name: Parallel worktrees
description: Prepara tareas independientes en worktrees aislados y evita conflictos de integración
---

# Trabajo paralelo

## Cuándo usar

Solo cuando `tasks.md` marque tareas independientes y el plan haya sido aprobado.

## Procedimiento

1. Lee `tasks.md` y confirma que no comparten archivos ni dependencias.
2. Crea un worktree por tarea:
   `node scripts/worktree.mjs create <story> <task>`
3. Abre una sesión de OpenCode en cada worktree y ejecuta `/story.implement <story> <task>`.
4. Cada tarea escribe su propio `implementation.md` y evidencia.
5. Integra en orden, revisando cada diff; no fusiones automáticamente.
6. Elimina worktrees solo después de integrar o descartar, y con aprobación.

## Reglas

- Un worktree no es una barrera de seguridad.
- No ejecutes dos agentes sobre los mismos archivos.
- No compartas bases de datos de prueba sin aislamiento.
- Si una tarea cambia la spec o el plan, invalida las aprobaciones afectadas.
