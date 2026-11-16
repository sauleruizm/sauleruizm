---
description: Pide aprobación y crea un commit local revisado
---

Historia: `$1`

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs require $1 spec design plan verification review security`.
2. Comprueba que `implementation` está en `done` y que el perfil de la historia sigue siendo el esperado (`node scripts/workflow.mjs status $1`).
3. Muestra `git status`, `git diff --stat` y el diff completo. Lee `verification.md`, `review.md` y `security.md`.
4. Verifica que solo se incluyen archivos de esta historia y que no hay secretos, `.env`, datos personales ni cambios no relacionados. Si hay algo dudoso, detente.
5. Propón un mensaje de commit conventional (`feat(scope): ...`, `fix(scope): ...`).
6. Ejecuta `node scripts/workflow.mjs set $1 commit pending-approval`.
7. Pide confirmación explícita de `commit` con la herramienta de preguntas.
8. Si aprueba, ejecuta:
   `node scripts/workflow.mjs approve $1 commit --by saru --note "<qué se aprueba>"`
9. Haz `git add` solo de los archivos revisados y `git commit -m "<mensaje>"`.
10. No hagas push. No crees el PR. Muestra el hash del commit y el siguiente paso `/story.pr $1`.
