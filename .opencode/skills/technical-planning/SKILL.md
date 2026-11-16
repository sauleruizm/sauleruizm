---
name: Technical planning
description: Convierte una especificación y un diseño aprobados en plan, tareas, modelos y estimación de coste
---

# Plan técnico

## Procedimiento

1. Ejecuta `node scripts/workflow.mjs require <id> spec design`.
2. Lee `spec.md`, `acceptance.md`, `design/design.md`, la constitución y el perfil de tecnología.
3. Escribe `specs/<id>/plan.md`: arquitectura, archivos, dependencias, datos, migraciones, riesgos, pruebas, despliegue y rollback.
4. Escribe `specs/<id>/tasks.md`: tareas ordenadas, dependencias, archivos, criterio de aceptación, agente y si son paralelizables.
5. Ejecuta `node scripts/workflow.mjs models <id>` para conocer el perfil activo.
6. Escribe `specs/<id>/models.md` con modelo por tarea, tokens estimados, coste, cuota, alternativa gratuita y umbral de parada.
7. No instales dependencias ni implementes.
8. Deja `plan` en `pending-approval` y detente.

## Reglas

- Las tareas deben ser independientes cuando se marquen como paralelizables.
- No planifiques dos agentes sobre los mismos archivos.
- No cambies de perfil ni de modelo para abaratar el plan sin aprobación.
- Si falta una decisión de arquitectura importante, pregunta.
