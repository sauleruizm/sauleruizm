# Perfiles de modelos de SaruFlow

Cada archivo JSON define una asignación de modelos por rol. El perfil se elige al iniciar una historia y queda registrado en `specs/<id>/workflow.json`.

## Perfiles incluidos

| Id | Nombre | Facturación |
| --- | --- | --- |
| `balanced` | Equilibrado | OpenCode Go |
| `economy` | Económico | Gratuitos de OpenCode Go |

El flujo por defecto usa la asignación de `balanced`.

## Esquema

```json
{
  "id": "balanced",
  "name": "Equilibrado",
  "description": "Texto para el manual y /story.models",
  "billing": "OpenCode Go (10 USD/mes)",
  "models": {
    "orchestrator": "provider/model#variant",
    "spec-writer": "provider/model#variant",
    "designer": "provider/model#variant",
    "planner": "provider/model#variant",
    "implementer": "provider/model#variant",
    "verifier": "provider/model#variant",
    "reviewer": "provider/model#variant",
    "security-reviewer": "provider/model#variant",
    "pr-writer": "provider/model#variant",
    "docs-writer": "provider/model#variant",
    "free-worker": "provider/model#variant"
  },
  "notes": ["Nota de coste o seguridad"]
}
```

Los roles son obligatorios. Los identificadores deben existir en `/models` de OpenCode; el generador no comprueba credenciales ni disponibilidad.

Las skills compartidas (`frontend-design`, `vercel-react-best-practices`, `seo-audit`) no se declaran por perfil: se aplican a todos los perfiles y al flujo por defecto según el alcance de la historia.

## Añadir un perfil

1. Copia un archivo existente y cambia `id`, `name`, `description` y `models`.
2. Ejecuta `pnpm profiles:generate`.
3. Revisa los agentes generados en `.opencode/agents/<id>-*.md`.
4. Añade el perfil a `docs/ai-workflow/model-assignment.md` y al manual.
5. Prueba `/story.start.<id>` o crea una historia con `--profile <id>`.

No edites los agentes generados a mano: se sobrescriben. La fuente de verdad es este JSON y `scripts/generate-profile-agents.mjs`.
