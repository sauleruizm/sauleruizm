---
name: Spec authoring
description: Escribe una especificación funcional y criterios de aceptación verificables antes de diseñar o implementar
---

# Especificación funcional

## Procedimiento

1. Lee `specs/<id>/story.md`, `.specify/memory/constitution.md`, `AGENTS.md` y el perfil de tecnología aplicable.
2. Usa `.specify/templates/spec-template.md` como estructura.
3. Escribe `specs/<id>/spec.md` con:
   - problema y valor;
   - usuarios y escenarios;
   - alcance y fuera de alcance;
   - requisitos funcionales numerados;
   - requisitos no funcionales;
   - entidades y supuestos;
   - riesgos y dependencias.
4. Escribe `specs/<id>/acceptance.md` con criterios `dado/cuando/entonces`, casos límite y datos de ejemplo.
5. Si hay ambigüedad relevante, formula como máximo 3 preguntas y espera respuesta.
6. No dejes `[NEEDS CLARIFICATION]` al terminar.
7. No incluyas detalles de implementación.
8. Ejecuta `node scripts/workflow.mjs set <id> spec pending-approval` y detente.

## Reglas

- La especificación describe comportamiento, no tecnología.
- Los criterios deben poder verificarse sin leer el código.
- No inventes usuarios, métricas o requisitos que el usuario no haya dado.
- No implementes ni modifiques `src/`.
