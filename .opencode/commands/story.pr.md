---
description: Redacta y crea un pull request después de la aprobación
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 commit`.
2. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `pr-writer`.
3. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `release-pr`;
   - escribir `specs/$1/pr.md` con resumen, cambios, pruebas, evidencia de interfaz, rendimiento React, SEO cuando aplique, riesgos, rollback y checklist.
4. Revisa el borrador y muestra resumen, pruebas, riesgos y checklist.
5. Identifica la rama base real (por ejemplo `main`) y la rama actual.
6. Ejecuta `node scripts/workflow.mjs set $1 pr pending-approval`.
7. Pide confirmación explícita de `pr` con la herramienta de preguntas.
8. Si aprueba, ejecuta:
   `node scripts/workflow.mjs approve $1 pr --by saru --note "<qué se aprueba>"`
9. Crea el PR:
   `gh pr create --title "<título>" --body-file specs/$1/pr.md --base <rama-base>`
   El comando de shell pedirá permiso.
10. No hagas merge, no fuerces push y no cierres issues automáticamente. Muestra la URL del PR.
