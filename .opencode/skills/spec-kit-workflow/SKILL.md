---
name: Spec Kit workflow
description: Usa las plantillas y comandos de Spec Kit sin editar archivos generados a mano
---

# Spec Kit

## Uso

- La constitución está en `.specify/memory/constitution.md`.
- Las plantillas están en `.specify/templates/`.
- Los comandos nativos están en `.opencode/commands/speckit.*`.
- Los comandos de este repositorio añaden aprobaciones, diseño, verificación, commit y PR.

## Reglas

1. No edites comandos generados `speckit.*` a mano.
2. Para personalizar plantillas, usa un preset o un override documentado.
3. Una especificación no debe contener `[NEEDS CLARIFICATION]` al aprobarse.
4. Mantén la spec enfocada en comportamiento y valor; el plan contiene la tecnología.
5. Después de cambiar la spec, ejecuta `node scripts/workflow.mjs check <id>`.

## Comandos útiles

- `/speckit.constitution`: principios del proyecto.
- `/speckit.clarify`: preguntas para reducir ambigüedad.
- `/speckit.analyze`: consistencia entre artefactos.
- `/speckit.checklist`: checklist de calidad de requisitos.
