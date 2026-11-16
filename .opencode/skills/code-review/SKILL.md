---
name: Code review
description: Revisa un diff aprobado en busca de bugs, regresiones y pruebas faltantes
---

# Revisión de código

## Procedimiento

1. `node scripts/workflow.mjs require <id> spec design plan implementation verification`
2. Lee la especificación, criterios de aceptación, plan, tareas, verificación y el diff.
3. Revisa:
   - correctitud y regresiones;
   - manejo de errores y estados límite;
   - rendimiento y accesibilidad;
   - pruebas faltantes y calidad de las existentes;
   - coherencia con el perfil de tecnología.
4. Escribe `specs/<id>/review.md` con hallazgos por severidad y referencias `archivo:línea`.
5. Distingue bloqueos de sugerencias.
6. No modifiques código de producción.
7. Deja `review` en `pending-approval` o bloqueada.

## Reglas

- No inventes problemas ni cites archivos que no existen.
- No marques como aprobado un diff que no coincide con lo revisado.
- Un test en verde no compensa un bug funcional evidente.
