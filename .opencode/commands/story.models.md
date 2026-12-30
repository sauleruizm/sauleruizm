---
description: Muestra los perfiles de modelos y la asignación de una historia
---

Historia opcional: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs profiles` para listar los perfiles disponibles.
2. Si hay historia, ejecuta `node scripts/workflow.mjs models $1` y muestra la tabla completa: rol, agente, modelo, facturación y notas.
3. Si no hay historia, explica las diferencias entre `balanced` y `economy` leyendo `config/model-profiles/*.json`.
4. Señala qué modelos están fuera de la suscripción Go y requieren aprobación explícita.
5. Recuerda que cada `specs/<id>/models.md` debe estimar tokens y coste antes de ejecutar.
6. No cambies modelos ni configuración. Para cambiar el perfil de una historia, pide confirmación y usa `node scripts/workflow.mjs set-profile <id> <profile>`. Si el plan ya estaba aprobado, recuerda que quedará `changes-requested` y deberá revisarse `models.md`.
