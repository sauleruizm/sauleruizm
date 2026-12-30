---
description: Revisa el diff con el agente del perfil y escribe hallazgos
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan implementation verification`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `reviewer`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `code-review`;
   - revisar coherencia con `frontend-design` cuando haya interfaz;
   - revisar reglas aplicables de `vercel-react-best-practices` cuando haya React/Next.js;
   - revisar `seo-audit` cuando haya páginas públicas;
   - revisar especificación, criterios, plan, verificación y diff;
   - escribir `specs/$1/review.md` con severidad y `archivo:línea`;
   - no modificar código de producción;
   - dejar `review` en `pending-approval` o bloqueada.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Detente y pide aprobación con `/story.approve $1 review "<nota>"` si no hay bloqueo.
