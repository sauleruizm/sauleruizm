# SaruFlow

Flujo de desarrollo asistido por agentes para convertir un prompt funcional en una historia verificable. Usa **Spec Kit + OpenCode**, ejecución local y aprobaciones explícitas antes de implementar, hacer commit o abrir un PR.

**Manual completo:** [MANUAL.md](MANUAL.md)

## Inicio rápido

```text
/story.start.balanced <prompt>   # perfil Go, coste contenido
/story.start.economy <prompt>    # modelos gratuitos, sin fallback a pago
```

También puedes usar `/story.start <prompt>` y elegir el perfil cuando pregunte.

El perfil queda en `specs/<id>/workflow.json`. Cada etapa delega en un agente `<perfil>-<rol>` generado desde `config/model-profiles/`.

## Ciclo

```text
/story.start.<perfil>
  → prompt y contexto
/story.specify
  → spec.md + acceptance.md
  → aprobación de especificación
/story.design
  → design/design.md + prototipo navegable
  → aprobación de diseño
/story.plan
  → plan.md + tasks.md + models.md
  → aprobación de plan
/story.implement
  → código + implementation.md
/story.verify
  → verification.md
/story.review + /story.security
  → review.md + security.md
  → aprobaciones
/story.commit
  → aprobación + commit local
/story.pr
  → aprobación + gh pr create
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `/story.start.balanced <prompt>` | Inicia con perfil Equilibrado (Go). |
| `/story.start.economy <prompt>` | Inicia con perfil Económico (gratuitos). |
| `/story.start <prompt>` | Inicia y pregunta el perfil. |
| `/story.specify <id>` | Genera especificación y criterios. |
| `/story.design <id>` | Genera diseño y prototipo navegable. |
| `/story.plan <id>` | Genera plan, tareas, modelos y coste. |
| `/story.approve <id> <stage> [nota]` | Registra una aprobación humana. |
| `/story.implement <id> [task]` | Implementa una tarea, sin commit. |
| `/story.verify <id>` | Ejecuta puertas de calidad y escribe evidencia. |
| `/story.review <id>` | Revisión de código. |
| `/story.security <id>` | Revisión de seguridad. |
| `/story.commit <id>` | Aprobación y commit local. |
| `/story.pr <id>` | Aprobación y PR. |
| `/story.status <id>` | Estado, perfil y siguiente paso. |
| `/story.parallel <id>` | Prepara worktrees para tareas independientes. |
| `/story.models [id]` | Perfiles y asignación de modelos. |
| `/story.doctor` | Diagnóstico de instalación. |

También están disponibles los comandos nativos de Spec Kit: `/speckit.constitution`, `/speckit.clarify`, `/speckit.analyze`, `/speckit.checklist`.

## Perfiles

| Perfil | Archivo | Facturación |
| --- | --- | --- |
| `balanced` | `config/model-profiles/balanced.json` | OpenCode Go |
| `economy` | `config/model-profiles/economy.json` | Gratuitos de OpenCode Go |

El flujo por defecto usa la asignación de `balanced`; no mantiene un tercer conjunto de modelos.

No edites los agentes generados. Cambia el JSON y ejecuta:

```bash
pnpm profiles:generate
```

Consulta [model-assignment.md](model-assignment.md) y [MANUAL.md](MANUAL.md#2-elegir-perfil).

## Aprobaciones

Puertas: `spec`, `design`, `plan`, `verification`, `review`, `security`, `commit`, `pr`.

- Cada aprobación exige nota y queda ligada por hash a los artefactos.
- Si un artefacto cambia, la aprobación y las posteriores quedan `stale`.
- `commit` exige todas las puertas anteriores; `pr` exige `commit`.
- El agente no aprueba por sí mismo: `/story.approve` pide confirmación y el shell vuelve a pedir permiso.

Detalle: [approval-policy.md](approval-policy.md).

## Skills compartidas

Disponibles en `balanced`, `economy` y el flujo por defecto:

| Skill | Uso |
| --- | --- |
| `frontend-design` | Dirección visual e implementación de interfaces |
| `vercel-react-best-practices` | Rendimiento en React/Next.js |
| `seo-audit` | Auditoría SEO técnica y on-page |

Se cargan de forma condicional según el alcance. La identidad aprobada por el usuario prevalece sobre los defaults de `frontend-design`; las reglas de Next.js no se aplican a React/Vite. `seo-audit` se instaló sola: las skills relacionadas que menciona no están disponibles salvo que se instalen aparte. Ver [MANUAL.md](MANUAL.md#skills-de-interfaz-react-y-seo).

## Calidad

```bash
node scripts/quality.mjs --story <id> --out specs/<id>/verification.md
```

Una puerta no configurada se reporta como `not-configured`; **no cuenta como superada**. Actualmente build, lint y auditoría de dependencias están configurados; unitarias, navegador, visual, accesibilidad y secretos no. Ver [quality-gates.md](quality-gates.md).

El flujo tiene pruebas propias:

```bash
pnpm test:workflow
```

## Estructura

```text
config/model-profiles/       perfiles balanced/economy
.opencode/agents/            agentes genéricos y generados por perfil
.opencode/commands/          /story.* y /speckit.*
.opencode/skills/            procedimientos reutilizables
.specify/                    Spec Kit: constitución, plantillas, scripts
scripts/
├── new-story.mjs            crea la historia y su estado
├── workflow.mjs             estado, perfiles y aprobaciones
├── quality.mjs              ejecución de puertas
├── worktree.mjs             worktrees para tareas paralelas
├── generate-profile-agents.mjs  genera agentes desde perfiles
├── test-workflow.mjs        prueba del ciclo de aprobaciones
└── test-profiles.mjs        prueba de perfiles y agentes
docs/ai-workflow/            manual, políticas, perfiles y plantillas
specs/<id>/                  artefactos y workflow.json
```

## Límites

- Las aprobaciones son control de proceso, no firma criptográfica.
- La ejecución es local; no continúa si el equipo se apaga.
- El perfil `economy` no cambia a modelos de pago si un gratuito falla.
- No hay commit, push, PR ni merge automáticos.
- La comparación visual y la accesibilidad requieren herramientas y revisión humana.
