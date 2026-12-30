---
description: Genera la dirección de diseño y el prototipo navegable con el agente del perfil
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `designer`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `design-prototype` y, antes de definir la dirección visual, `frontend-design`;
   - si hay páginas públicas, cargar `seo-audit` y documentar rastreo, metadatos y estructura;
   - respetar la identidad y paleta aprobadas por el usuario por encima de los defaults de la skill;
   - escribir `specs/$1/design/design.md`;
   - crear `specs/$1/design/prototype/index.html` si hay interfaz;
   - crear `specs/$1/design/README.md`;
   - no modificar `src/`;
   - dejar `design` en `pending-approval`.
4. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
5. Detente y pide aprobación con `/story.approve $1 design "<nota>"`.
