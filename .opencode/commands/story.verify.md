---
description: Ejecuta las puertas de calidad con el agente del perfil y escribe evidencia
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `verifier`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `quality-gates`;
   - si hay páginas públicas, cargar `seo-audit` y documentar la comprobación SEO manual;
   - ejecutar `node scripts/quality.mjs --story $1 --out specs/$1/verification.md`;
   - documentar fallos, puertas no configuradas y comprobaciones manuales;
   - no ocultar fallos ni modificar código;
   - dejar `verification` en `pending-approval` o bloqueada.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Detente y pide aprobación con `/story.approve $1 verification "<nota>"` si no hay bloqueo.
