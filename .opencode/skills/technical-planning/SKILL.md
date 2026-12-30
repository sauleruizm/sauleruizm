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

## Skills técnicas

- Si el proyecto usa React o Next.js, carga `vercel-react-best-practices` y convierte en tareas solo las reglas aplicables al stack. En React/Vite no introduzcas patrones exclusivos de Next.js.
- Si la historia incluye páginas públicas, contenido indexable o una migración de URLs, carga `seo-audit` y añade requisitos de rastreo, indexación, metadatos, canonical/hreflang, sitemap/robots y Core Web Vitals.
- Añade a `plan.md` y `tasks.md` la verificación de interfaz y SEO cuando apliquen; no la dejes como una recomendación implícita.
- Registra en `models.md` que estas skills no cambian el perfil de modelos; son procedimientos compartidos por balanced, economy y el flujo por defecto.

## Reglas

- Las tareas deben ser independientes cuando se marquen como paralelizables.
- No planifiques dos agentes sobre los mismos archivos.
- No cambies de perfil ni de modelo para abaratar el plan sin aprobación.
- Si falta una decisión de arquitectura importante, pregunta.
