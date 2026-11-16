---
description: Revisa seguridad con el agente del perfil y escribe hallazgos
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan implementation verification`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `security-reviewer`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `security-review`;
   - revisar secretos, entrada/salida, autorización, sesiones, datos, logs, dependencias y configuración;
   - escribir `specs/$1/security.md` con alcance, hallazgos y riesgos aceptados;
   - no modificar código de producción;
   - dejar `security` en `pending-approval` o bloqueada.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Detente y pide aprobación con `/story.approve $1 security "<nota>"` si no hay bloqueo.
6. Si el perfil es `economy`, recuerda que la revisión gratuita es preliminar y requiere revisión humana y herramientas.
