# Asignación de modelos y coste

**Historia:** 001-registro-vial-home-link
**Perfil:** balanced (OpenCode Go)
**Fecha:** 2026-11-16
**Moneda:** USD

## Estimación por tarea

Precios por 1M de tokens según `docs/ai-workflow/model-assignment.md` (consulta 2026-11-07; pueden cambiar). Caché estimado en 0 para este alcance (primera lectura de archivos pequeños).

| Tarea | Agente | Modelo / variante | Entrada | Salida | Coste est. | Fuente del precio |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Plan (esta etapa, ya ejecutada) | `balanced-planner` | `opencode-go/deepseek-v4-pro#high` | ~25 000 | ~3 500 | ~0,023 | 0,66 / 1,98 |
| T1 — `site.ts` (**done**, completada) | `balanced-implementer` | `opencode-go/kimi-k2.7-code` | ~6 000 | ~250 | ~0,007 | 0,95 / 4,00 |
| T2 — `Projects.tsx` (**done**, completada) | `balanced-implementer` | `opencode-go/kimi-k2.7-code` | ~3 000 | ~300 | ~0,004 | 0,95 / 4,00 |
| T3 — `Projects.module.css` (**done**, completada) | `balanced-implementer` | `opencode-go/kimi-k2.7-code` | ~2 500 | ~200 | ~0,003 | 0,95 / 4,00 |
| T4 — build + lint (**done**, completada) | `balanced-implementer` | `opencode-go/kimi-k2.7-code` | ~4 000 | ~150 | ~0,004 | 0,95 / 4,00 |
| T5 — verificación | `balanced-verifier` | `opencode-go/deepseek-v4.1-flash` | ~10 000 | ~700 | ~0,002 | 0,15 / 0,60 |

**Total estimado de la historia: ≈ 0,043 USD** (plan ≈ 0,023 + implementación T1–T4 ≈ 0,018 + verificación T5 ≈ 0,002). Es una estimación, no una garantía; se compara con el consumo real al cerrar.

**Progreso:** T1, T2, T3 y T4 ya están completadas (≈ 0,018 USD consumidos del rol `implementer`). **Restante estimado: ≈ 0,002 USD** (T5), sin cambiar modelos ni cuota.

## Consumo y límites

- Suscripción: OpenCode Go, 10 USD/mes (cuotas incluidas por rol, no cargo adicional automático).
- Cuota Go que consume esta historia: ≈ 0,043 USD (de la cual ≈ 0,018 de T1+T2+T3+T4 ya están consumidos; restante ≈ 0,002 USD en T5).
  - `planner` (deepseek-v4-pro): ~0,023 de un límite de 15 USD/mes (ya ejecutado en la etapa de plan).
  - `implementer` (kimi-k2.7-code): ~0,018 de un límite de 60 USD/mes (≈ 0,018 consumidos en T1+T2+T3+T4; sin restante).
  - `verifier` (deepseek-v4.1-flash): ~0,002 de un límite de 100 USD/mes (pendiente en T5).
- Gasto extra estimado: 0 USD.
- ¿Requiere activar Extra Usage?: **No**, salvo aprobación explícita.

## Alternativas

| Modelo | Ventaja | Riesgo | Coste |
| --- | --- | --- | --- |
| `opencode-go/beam-free#low` (`balanced-free-worker`) | Gratuito; suficiente para ediciones triviales de texto (T1) y CSS (T3) | Menor fiabilidad en typecheck/React Compiler; no recomendado para lógica (T2) ni evidencia de verificación (T5) | 0 |
| `economy` (perfil completo) | Todo gratuito | Requiere aprobación para cambiar de perfil; invalidaría el plan aprobado | 0 |

Reglas: no cambiar de perfil ni de modelo para abaratar sin aprobación; no usar modelos gratuitos para decisiones de arquitectura o verificación de datos sensibles.

## Umbral de parada y escalado

- **Umbral de parada:** detenerse si se agota la cuota Go, si una tarea necesita más de 2 reintentos, o si el modelo no consigue pasar `pnpm build`/`pnpm lint`.
- **Condición de escalado:** pedir aprobación antes de cambiar de modelo o activar Extra Usage. No se activa gasto extra automáticamente.
- **Skills:** `vercel-react-best-practices` y `seo-audit` no cambian el perfil de modelos; son procedimientos compartidos por `balanced`, `economy` y el flujo por defecto.

## Supuestos

- Los precios pueden cambiar respecto a la tabla de referencia.
- La estimación es por tokens de entrada/salida y no incluye reintentos ni re-lecturas.
- Las comprobaciones visuales y SEO son manuales (puertas `seo`, accesibilidad y navegador no configuradas); no se reportan como "superadas" automáticamente.
