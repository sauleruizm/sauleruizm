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

## Revisión de interfaz, React y SEO

- `frontend-design`: comprueba que la implementación sigue la dirección aprobada, la jerarquía tipográfica, el espaciado, los estados, el responsive, el foco visible y el copy. Señala desviaciones, no preferencias personales.
- `vercel-react-best-practices`: revisa solo las reglas aplicables al stack. En este repositorio React/Vite no exijas patrones de Next.js. Considera que React Compiler reduce la necesidad de memoización manual.
- `seo-audit`: cuando haya páginas públicas, revisa título, meta description, H1, canonical/hreflang, datos estructurados, sitemap/robots, alt de imágenes, enlaces internos y Core Web Vitals. Recuerda que `curl` y `web_fetch` no detectan schema inyectado por JavaScript; no declares “no hay schema” sin renderizar la página.

## Reglas

- No inventes problemas ni cites archivos que no existen.
- No marques como aprobado un diff que no coincide con lo revisado.
- Un test en verde no compensa un bug funcional evidente.
