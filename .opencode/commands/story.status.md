---
description: Muestra el estado de una historia, su perfil y el siguiente paso
---

Historia: `$1`

Procedimiento:

1. Si falta el id, ejecuta `node scripts/workflow.mjs list` y muestra las historias disponibles.
2. Ejecuta `node scripts/workflow.mjs status $1`.
3. Ejecuta `node scripts/workflow.mjs models $1` para mostrar el perfil y los agentes asignados.
4. Explica:
   - perfil activo;
   - etapas aprobadas y pendientes;
   - aprobaciones obsoletas;
   - artefactos que faltan;
   - el siguiente comando recomendado.
5. No modifiques archivos ni apruebes nada.
