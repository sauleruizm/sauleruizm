---
description: Inicia una historia SaruFlow con el perfil equilibrado (OpenCode Go)
agent: balanced-orchestrator
---

Inicia una historia con el perfil `balanced`. Entrada:

```text
$ARGUMENTS
```

Procedimiento:

1. Si falta el prompt, pídelo. No inventes requisitos.
2. Ejecuta `node scripts/new-story.mjs "<prompt>" --profile balanced`.
3. Completa `specs/<id>/story.md` con prompt, contexto, decisiones y preguntas abiertas.
4. Muestra `node scripts/workflow.mjs models <id>`.
5. No generes la especificación, no implementes y no modifiques `src/`.
6. Siguiente comando: `/story.specify <id>`.
