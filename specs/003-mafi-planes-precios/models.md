# Modelos y coste — Mafi planes y precios (historia 003)

**Historia**: `003-mafi-planes-precios`
**Perfil activo**: `balanced` (Equilibrado — OpenCode Go, 10 USD/mes)
**Instalación**: SaruFlow global (`~/.config/opencode/saruflow/config/model-profiles/balanced.json`, modelo de 13 etapas)
**Facturación**: OpenCode Go — coste marginal incluido en la suscripción Go (10 USD/mes)
**Cambio de perfil**: `economy` → `balanced` el 2026-12-30 por límite de uso de modelos gratuitos (instrucción del usuario: "aplica el plan en modo balanceado").
**Migración**: workflow migrado a v2 (13 etapas) con `saruflow workflow migrate 003-mafi-planes-precios`.

---

## 1. Asignación por etapa (perfil `balanced`, global)

Salida de `saruflow workflow models 003-mafi-planes-precios`:

| Etapa | Agente | Modelo primario | Fallback |
|---|---|---|---|
| Orquestación | `orchestrator` | `opencode-go/deepseek-v4.1-flash` | — |
| spec | `balanced-spec` | `opencode-go/deepseek-v4.1-flash#high` | `opencode-go/glm-5.3#medium` |
| design | `balanced-design` | `opencode-go/glm-5.3#high` | `opencode-go/claude-haiku-5-5#high` |
| diagrams | `balanced-diagrams` | `opencode-go/deepseek-v4.1-flash#high` | `opencode-go/glm-5.3-flash#high` |
| plan | `balanced-plan` | `opencode-go/glm-5.3#high` | `opencode-go/deepseek-v4-pro#high` |
| design-test | `balanced-design-test` | `opencode-go/glm-5.3#high` | `opencode-go/deepseek-v4-pro#high` |
| implementation-test | `balanced-implementation-test` | `opencode-go/deepseek-v4.1-flash#high` | `opencode-go/glm-5.3#high` |
| implementation-plan | `balanced-implementation-plan` | `opencode-go/deepseek-v4.1-flash#high` | `opencode-go/glm-5.3#high` |
| verification | `balanced-verification` | `opencode-go/mimo-v2.6-flash` | `opencode-go/deepseek-v4.1-flash#high` |
| documentation | `balanced-documentation` | `opencode-go/claude-haiku-5-5#medium` | `opencode-go/muse-ember-1.1#low` |
| review | `balanced-review` | `opencode-go/glm-5.3#high` | `opencode-go/deepseek-v4.1-flash#high` |
| security | `balanced-security` | `opencode-go/glm-5.3#high` | `opencode-go/deepseek-v4-pro#high` |
| commit | `balanced-commit` | `opencode-go/muse-ember-1.1#low` | `opencode-go/mimo-v2.6-flash` |
| pr | `balanced-pr` | `opencode-go/claude-haiku-5-5#medium` | `opencode-go/muse-ember-1.1#medium` |

Notas del perfil global:
- Cada etapa tiene modelo primario y fallback; el fallback solo se usa con aprobación explícita si el primario falla.
- GLM-5.4 tiene 200 USD de cuota mensual en Go; DeepSeek V4.1 Flash 100 USD; DeepSeek V4 Pro solo 15 USD y duplica su precio en horas punta (02:00-05:00 y 07:00-11:00 CET, lunes a viernes).
- Si se agota la cuota Go, detenerse; no activar Extra Usage sin aprobación.
- La revisión de seguridad requiere herramientas y revisión humana.

---

## 2. Estimación de coste de las etapas restantes

Con la suscripción Go (10 USD/mes) el coste marginal es $0 si no se activa Extra Usage. Tokens estimados (gruesos):

| Etapa | Agente | Modelo | Tokens entrada (est.) | Tokens salida (est.) | Coste marginal USD |
|---|---|---|---:|---:|---:|
| review | `balanced-review` | `opencode-go/glm-5.3#high` | ~8 000 | ~3 000 | $0 (incluido en Go) |
| security | `balanced-security` | `opencode-go/glm-5.3#high` | ~6 000 | ~2 000 | $0 (incluido en Go) |
| commit | `balanced-commit` | `opencode-go/muse-ember-1.1#low` | ~4 000 | ~1 000 | $0 (incluido en Go) |
| pr | `balanced-pr` | `opencode-go/claude-haiku-5-5#medium` | ~5 000 | ~1 500 | $0 (incluido en Go) |
| **Total restante (estimado)** | — | — | **~23 000** | **~7 500** | **$0 marginal** |

---

## 3. Etapas ya ejecutadas

- spec, design, plan, implementation (implementation-plan) y verification se ejecutaron con perfil `economy` (modelos gratuitos, coste $0).
- El cambio a `balanced` invalida `plan` y `verification`; se re-aprueban tras actualizar este `models.md`.

## 4. Skills y reglas

- `seo-audit`: página pública/indexable, gate manual sin scanner.
- `vercel-react-best-practices`: no se carga (React/Vite, no Next.js).
- `frontend-design`: no se requiere (sin cambios visuales/CSS).
- `archify`: etapa `diagrams` opcional omitida.

## 5. Cierre

- Al cerrar la historia (`commit`/`pr`), registrar el consumo real observado si está disponible.
