---
description: Registra una aprobación humana explícita de una etapa
---

Historia: `$1`  
Etapa: `$2`  
Nota: `$3`

Procedimiento:

1. Si falta la historia o la etapa, pide los datos y detente.
2. Ejecuta `node scripts/workflow.mjs status $1`.
3. Muestra la ruta de los artefactos de la etapa y un resumen breve. Si es `design`, indica cómo abrir el prototipo. Si es `verification`, `review` o `security`, muestra fallos y limitaciones.
4. Si la etapa no está en `pending-approval` o `changes-requested`, explica el estado y no la apruebes.
5. Pide confirmación explícita con la herramienta de preguntas:
   - Aprobar.
   - Pedir cambios.
   - Cancelar.
6. Si elige aprobar, ejecuta:
   `node scripts/workflow.mjs approve $1 $2 --by saru --note "<nota o resumen aprobado>"`
   El comando de shell volverá a pedir permiso; no lo concedas de forma permanente.
7. Si elige pedir cambios, ejecuta:
   `node scripts/workflow.mjs set $1 $2 changes-requested --note "<motivo>"`
   y enumera qué debe actualizarse.
8. No apruebes por iniciativa propia. No encadenes la siguiente etapa automáticamente.
