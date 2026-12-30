---
description: Inicia una historia SaruFlow eligiendo perfil equilibrado o económico
---

Inicia una historia. Entrada del usuario:

```text
$ARGUMENTS
```

Procedimiento:

1. Si la entrada está vacía, pide el prompt funcional. No inventes requisitos.
2. Si el usuario ya indicó `--profile balanced` o `--profile economy`, respétalo. Si no, pregunta con la herramienta de preguntas:
   - **Equilibrado (Go):** modelos de OpenCode Go con coste contenido.
   - **Económico (gratuitos):** modelos gratuitos de OpenCode, sin fallback a pago.
3. Ejecuta:
   `node scripts/new-story.mjs "<prompt>" --profile <balanced|economy>`
   Si el prompt es largo o contiene comillas, guárdalo en un archivo y usa `--prompt-file <ruta>`.
4. Completa `specs/<id>/story.md` con prompt, contexto, decisiones y preguntas abiertas.
5. Muestra el perfil y la delegación con `node scripts/workflow.mjs models <id>`.
6. Recomienda continuar con el agente `<perfil>-orchestrator`. Si la sesión actual no es ese agente, indica cómo cambiarlo; las etapas especializadas igualmente usarán el perfil registrado.
7. No generes la especificación, no implementes y no modifiques `src/`.
8. Muestra el siguiente comando: `/story.specify <id>`.
