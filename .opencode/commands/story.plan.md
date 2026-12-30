---
description: Genera plan técnico, tareas, modelos y coste con el agente del perfil
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `planner`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `technical-planning`;
   - si el stack es React/Next.js, cargar `vercel-react-best-practices` y aplicar solo reglas compatibles;
   - si hay páginas públicas, cargar `seo-audit` y añadir requisitos de indexación, metadatos y Core Web Vitals;
   - escribir `specs/$1/plan.md`, `tasks.md` y `models.md`;
   - usar el perfil activo y estimar tokens/coste;
   - no instalar dependencias ni implementar;
   - dejar `plan` en `pending-approval`.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Detente y pide aprobación con `/story.approve $1 plan "<nota>"`.
