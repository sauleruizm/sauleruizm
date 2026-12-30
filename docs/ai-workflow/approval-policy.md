# Política de aprobaciones

## Regla básica

Ningún agente avanza por una puerta sin una aprobación humana explícita. Una frase como “adelante” no aprueba todas las etapas: cada puerta se aprueba por separado y con una nota que describa qué se aprobó.

## Puertas y dependencias

| Puerta | Artefactos obligatorios | Depende de |
| --- | --- | --- |
| `spec` | `spec.md`, `acceptance.md` | — |
| `design` | `design/design.md` | `spec` |
| `plan` | `plan.md`, `tasks.md`, `models.md` | `spec`, `design` |
| `verification` | `verification.md` | `spec`, `design`, `plan`, implementación completada |
| `review` | `review.md` | `verification` |
| `security` | `security.md` | `verification` |
| `commit` | — | `verification`, `review`, `security` |
| `pr` | `pr.md` | `commit` |

`implementation` no es una aprobación: es una etapa de trabajo que debe quedar en estado `done`.

## Cómo se aprueba

```text
/story.approve 001-dark-mode spec "Aprobado: alcance, criterios y copy ES/EN."
```

El agente:

1. Ejecuta `node scripts/workflow.mjs status <id>` y muestra el artefacto.
2. Pide confirmación explícita con la herramienta de preguntas.
3. Solo entonces ejecuta `node scripts/workflow.mjs approve ...`.
4. La aprobación queda registrada con autor, fecha, nota, commit actual y hashes SHA-256.

El comando de shell `node scripts/workflow.mjs approve` tiene permiso `ask`: OpenCode vuelve a pedir aprobación antes de ejecutarlo. No concedas “allow always” para ese comando si quieres conservar la puerta.

## Perfiles de modelos

El perfil (`balanced` o `economy`) se elige al iniciar la historia y queda registrado en `workflow.json`. Si cambias de perfil después de aprobar el plan, la aprobación del plan queda obsoleta y las posteriores se invalidan: `models.md` debe revisarse y el plan debe aprobarse de nuevo. El cambio de perfil también cambia el coste de las siguientes etapas.

El perfil `economy` no cambia automáticamente a modelos de pago. Si un modelo gratuito falla o es insuficiente, el flujo se detiene.

## Invalidación

Si un artefacto aprobado cambia:

- Su aprobación pasa a `stale`.
- Las aprobaciones posteriores también se invalidan.
- `node scripts/workflow.mjs check <id>` lo reporta y devuelve error.
- `commit` y `pr` no pueden ejecutarse hasta resolver las puertas afectadas.

Ejemplo: si cambias `spec.md` después de aprobar el diseño, debes volver a aprobar `spec`, `design` y `plan`.

## Rechazo o cambios

Para pedir cambios, no apruebes. Indica los cambios al agente y deja la etapa en `changes-requested`:

```bash
node scripts/workflow.mjs set <id> <stage> changes-requested --note "Motivo"
```

El agente actualiza el artefacto y vuelve a pedir aprobación.

## Commit

`/story.commit` exige:

- `spec`, `design`, `plan`, `verification`, `review` y `security` aprobados.
- Implementación en `done`.
- Aprobación específica de `commit`.
- Revisión del diff y de los archivos que se van a staged.

El commit es local. **No se hace push ni PR en el mismo paso.**

## Pull request

`/story.pr` exige:

- Aprobación de `commit`.
- Borrador `pr.md` con resumen, pruebas, riesgos y checklist.
- Aprobación específica de `pr`.
- `gh pr create` con permiso `ask`.

El agente no hace merge, no fuerza push y no modifica la rama base.

## Qué no es una aprobación

- “Sí, ejecuta” para implementar no aprueba el commit.
- Aprobar el diseño no aprueba el plan.
- Una aprobación antigua no cubre un cambio de alcance.
- Un check automático en verde no sustituye la revisión humana de seguridad o accesibilidad.

## Límite de seguridad

Este mecanismo evita avances accidentales, pero no es una firma criptográfica ni un control de cumplimiento. Un agente con permisos amplios de shell podría ejecutar comandos no previstos. Las reglas de `opencode.jsonc` y la revisión del diff siguen siendo necesarias.
