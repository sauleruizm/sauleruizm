---
description: Inicia una historia SaruFlow con el perfil económico (modelos gratuitos)
agent: economy-orchestrator
---

Inicia una historia con el perfil `economy`. Entrada:

```text
$ARGUMENTS
```

Procedimiento:

1. Si falta el prompt, pídelo. No inventes requisitos.
2. Ejecuta `node scripts/new-story.mjs "<prompt>" --profile economy`.
3. Completa `specs/<id>/story.md` con prompt, contexto, decisiones y preguntas abiertas.
4. Muestra `node scripts/workflow.mjs models <id>` y recuerda que no hay fallback automático a modelos de pago.
5. No generes la especificación, no implementes y no modifiques `src/`.
6. Siguiente comando: `/story.specify <id>`.
