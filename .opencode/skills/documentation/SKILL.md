---
name: Documentation
description: Mantiene la documentación de SaruFlow, perfiles, plantillas y skills alineada con los scripts
---

# Documentación de SaruFlow

## Fuentes de verdad

- Comportamiento del flujo: `scripts/workflow.mjs`, `scripts/new-story.mjs`, `scripts/quality.mjs`.
- Perfiles: `config/model-profiles/*.json`.
- Permisos: `opencode.jsonc`.
- Puertas: `docs/ai-workflow/approval-policy.md`.
- Calidad: `quality.config.json` y `docs/ai-workflow/quality-gates.md`.

## Reglas

1. No dupliques información: enlaza a la fuente de verdad.
2. Si un documento contradice un script o una configuración ejecutable, gana el script.
3. Documenta comandos exactos y verifica que existen.
4. No edites comandos generados por Spec Kit ni agentes generados por perfiles.
5. Al añadir un perfil, actualiza el manual, `model-assignment.md` y ejecuta `pnpm profiles:generate`.
6. Mantén el español como idioma principal de la documentación interna.
7. No prometas seguridad, cobertura o rendimiento sin evidencia.
