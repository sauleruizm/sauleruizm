---
description: Implementa una tarea aprobada con el agente del perfil, sin commit
---

Historia: `$1`  
Tarea opcional: `$2`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `implementer`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `implementation-work`;
   - para interfaces, cargar `frontend-design` y respetar la dirección aprobada;
   - para React/Next.js, cargar `vercel-react-best-practices` y aplicar solo reglas compatibles;
   - para páginas públicas, cargar `seo-audit` e implementar lo que aplique;
   - implementar solo la tarea indicada o la siguiente desbloqueada;
   - ejecutar comprobaciones enfocadas;
   - escribir `specs/$1/implementation.md`;
   - no hacer commit, push ni PR;
   - no modificar `workflow.json`.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Si `implementation` no está en `done`, reporta el bloqueo. No hagas commit.
6. Recuerda al usuario que el siguiente paso es `/story.verify $1`.
