---
name: Approval gates
description: Registra y verifica aprobaciones humanas por etapa antes de implementar, hacer commit o abrir un PR
---

# Puertas de aprobación

Usa este skill cuando una historia avance de etapa o cuando haya que decidir si se puede implementar, commitear o abrir un PR.

## Procedimiento

1. Ejecuta `node scripts/workflow.mjs status <id>`.
2. Si hay aprobaciones `stale`, detente y explica qué artefacto cambió.
3. Para aprobar, muestra el artefacto y pide confirmación explícita con la herramienta de preguntas.
4. Solo tras la confirmación, ejecuta:
   `node scripts/workflow.mjs approve <id> <stage> --by saru --note "<qué se aprobó>"`
5. No ejecutes `approve` por iniciativa propia ni con una nota genérica.
6. Para commit, exige `spec`, `design`, `plan`, `verification`, `review`, `security` e implementación `done`.

## Reglas

- Una aprobación cubre un artefacto concreto, no toda la historia.
- Si cambia un artefacto, las aprobaciones posteriores quedan invalidadas.
- `set ... approved` está prohibido para puertas; usa `approve`.
- Las aprobaciones son control de proceso, no una firma criptográfica.
- No concedas permisos permanentes para comandos de aprobación o commit.
