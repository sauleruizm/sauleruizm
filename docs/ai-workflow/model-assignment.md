# Asignación de modelos de SaruFlow

La fuente de verdad son los perfiles:

- `config/model-profiles/balanced.json`
- `config/model-profiles/economy.json`

Los perfiles se eligen al iniciar una historia y quedan registrados en `specs/<id>/workflow.json`. Los agentes se generan con `pnpm profiles:generate`; no se editan a mano.

Las skills `frontend-design`, `vercel-react-best-practices` y `seo-audit` son **independientes del perfil**: están disponibles en `balanced`, `economy` y el flujo por defecto. Se cargan según el alcance de la historia, no según el modelo.

## Perfil equilibrado — OpenCode Go

| Rol | Agente | Modelo | Límite Go |
| --- | --- | --- | ---: |
| Orquestación | `balanced-orchestrator` | `opencode-go/gpt-6-luna` | 15 USD/mes |
| Especificación | `balanced-spec-writer` | `opencode-go/deepseek-v4-pro#high` | 15 USD/mes |
| Diseño | `balanced-designer` | `opencode-go/grok-4.7#high` | 15 USD/mes |
| Plan | `balanced-planner` | `opencode-go/deepseek-v4-pro#high` | 15 USD/mes |
| Implementación | `balanced-implementer` | `opencode-go/kimi-k2.7-code` | 60 USD/mes |
| Verificación | `balanced-verifier` | `opencode-go/deepseek-v4.1-flash` | 100 USD/mes |
| Revisión | `balanced-reviewer` | `opencode-go/kimi-k3.1-pro#high` | 15 USD/mes |
| Seguridad | `balanced-security-reviewer` | `opencode-go/deepseek-v4-pro#high` | 15 USD/mes |
| PR | `balanced-pr-writer` | `opencode-go/glm-5.3-flash` | 60 USD/mes |
| Documentación | `balanced-docs-writer` | `opencode-go/glm-5.3-flash` | 60 USD/mes |
| Tareas pequeñas | `balanced-free-worker` | `opencode-go/beam-free#low` | Gratuito |

## Perfil económico — gratuitos de OpenCode Go

| Rol | Agente | Modelo |
| --- | --- | --- |
| Orquestación | `economy-orchestrator` | `opencode-go/beam-free#high` |
| Especificación | `economy-spec-writer` | `opencode-go/longcat-2.5-free` |
| Diseño | `economy-designer` | `opencode-go/beam-free#high` |
| Plan | `economy-planner` | `opencode-go/longcat-2.5-free` |
| Implementación | `economy-implementer` | `opencode-go/beam-free#high` |
| Verificación | `economy-verifier` | `opencode-go/iceman-contributor-free` |
| Revisión | `economy-reviewer` | `opencode-go/longcat-2.5-free` |
| Seguridad | `economy-security-reviewer` | `opencode-go/iceman-contributor-free` |
| PR | `economy-pr-writer` | `opencode-go/iceman-contributor-free` |
| Documentación | `economy-docs-writer` | `opencode-go/iceman-contributor-free` |
| Tareas pequeñas | `economy-free-worker` | `opencode-go/beam-free#low` |

No hay fallback automático a modelos de pago. Si un modelo gratuito no está disponible o la calidad es insuficiente, se detiene y se pide aprobación para cambiar de perfil.

## Flujo por defecto

El flujo por defecto usa la **misma asignación que balanced**. Los agentes genéricos (`orchestrator`, `spec-writer`, etc.) se alinearon con ese perfil para evitar una tercera configuración y mantener cuotas y calidad predecibles. Para una historia concreta, usa `/story.start.balanced` o `/story.start.economy`.

## Fuera de Go

En los perfiles actuales **no hay modelos de pago fuera de Go**. `balanced` y `economy` usan `opencode-go/*`; el flujo por defecto usa balanced. La única excepción opcional es `opencode/nemotron-3.5-super-vl-free` para diseño con visión, que es gratuito pero no pertenece a Go; requiere aprobación explícita.

Si se añade un modelo de pago del proveedor `opencode` (por ejemplo `opencode/gpt-6.1-sol`), debe marcarse como “requiere aprobación explícita” y estimar su coste; no se activa automáticamente.

## Precios de referencia

Precios por 1M de tokens, según la documentación de OpenCode Go consultada el 2026-11-07. Pueden cambiar.

| Modelo | Entrada | Salida | Límite mensual Go |
| --- | ---: | ---: | ---: |
| `opencode-go/deepseek-v4.1-flash` | 0,15 USD | 0,60 USD | 100 USD |
| `opencode-go/deepseek-v4-pro` | 0,66 USD | 1,98 USD | 15 USD |
| `opencode-go/kimi-k2.7-code` | 0,95 USD | 4,00 USD | 60 USD |
| `opencode-go/kimi-k3.1-pro` | 2,00 USD | 10,00 USD | 15 USD |
| `opencode-go/grok-4.7` | 2,00 USD | 6,00 USD | 15 USD |
| `opencode-go/gpt-6-luna` | 0,10 USD | 0,50 USD | 15 USD |
| `opencode-go/glm-5.3-flash` | 0,15 USD | 0,50 USD | 60 USD |
| `opencode-go/beam-free` | 0 | 0 | Gratuito |
| `opencode-go/longcat-2.5-free` | 0 | 0 | Gratuito |
| `opencode-go/iceman-contributor-free` | 0 | 0 | Gratuito |

Los límites son cuotas de consumo incluidas en la suscripción Go de 10 USD/mes; no son un cargo adicional automático. El consumo extra solo se activa con aprobación.

## Estimación obligatoria

Cada `specs/<id>/models.md` debe incluir:

- Perfil activo.
- Tarea y agente responsable.
- Modelo y variante.
- Tokens estimados de entrada, salida y caché.
- Coste estimado en USD.
- Si consume cuota Go o saldo extra.
- Alternativa gratuita o más barata.
- Umbral de parada y condición de escalado.

Reglas:

1. No cambiar de perfil ni de modelo para abaratar una tarea sin aprobación.
2. Si la cuota se agota, detenerse; no activar “Extra Usage” automáticamente.
3. No usar modelos gratuitos para aprobar seguridad, verificar datos sensibles o tomar decisiones de arquitectura.
4. Registrar el consumo real al cerrar la historia y compararlo con la estimación.

## Cambiar el perfil de una historia

Antes de implementar:

```bash
node scripts/workflow.mjs set-profile <id> economy
```

Después de completar la implementación requiere `--force`. Si cambias de perfil después de aprobar el plan, el plan queda `changes-requested` y las aprobaciones posteriores se invalidan: actualiza `models.md` y vuelve a aprobar. Si el cambio altera el coste, debe quedar registrado.
