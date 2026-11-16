# Extender el flujo

## Añadir un skill

1. Crea `.opencode/skills/<id>/SKILL.md`.
2. Añade frontmatter con `name` y una `description` que explique **cuándo** usarlo.
3. Incluye procedimiento, comprobaciones y límites; no dupliques la política de aprobaciones.
4. Si requiere archivos de apoyo, guárdalos junto al `SKILL.md` y referéncialos por ruta relativa.
5. Verifica que el skill se carga con `@<id>` y que no amplía permisos por sí solo.

Ejemplo de frontmatter:

```yaml
---
name: Security review
description: Revisa un diff en busca de secretos, autorización rota y datos sensibles
---
```

Los skills no sustituyen las puertas: aportan conocimiento y procedimiento. La aprobación se registra en `workflow.json`.

## Añadir documentación

- Colócala en `docs/ai-workflow/` si aplica a todos los proyectos.
- Referénciala en `opencode.jsonc` bajo `instructions` solo si debe cargarse siempre; para documentos largos, enlázala desde este README.
- Mantén una única fuente de verdad. Si una guía contradice un script o una configuración ejecutable, gana el script.

## Añadir un perfil de tecnología

Copia [technology-profiles/profile-template.md](technology-profiles/profile-template.md) y completa:

- Stack y versiones.
- Puntos de entrada reales.
- Comandos de instalación, desarrollo, build, test y lint.
- Estructura y límites entre paquetes.
- Variables de entorno y secretos.
- Migraciones, datos y backups.
- Convenciones que se desvían del framework.
- Riesgos y comprobaciones específicas.

El perfil se usa al planificar (`/story.plan`) y al verificar (`/story.verify`). No inventes comandos: verifica que existen en el manifiesto o en el CI.

## Añadir una skill externa

Las skills de `.agents/skills/` son descubiertas por OpenCode y están disponibles para todos los perfiles. Para instalar una skill externa:

```bash
npx skills add <repo> --skill <id>
```

Después:

1. Revisa el `SKILL.md`, sus referencias y que no incluya scripts o instrucciones no confiables.
2. Añádela a la matriz de skills del manual y a los agentes que deban cargarla.
3. Si afecta a la calidad, añade la puerta correspondiente en `quality.config.json` y en `quality-gates.md`.
4. Ejecuta `pnpm profiles:generate` si cambian los prompts de los agentes generados.

No instales una suite completa si solo necesitas una skill. `seo-audit`, por ejemplo, se instaló sola con `npx skills add coreyhaines31/marketingskills --skill seo-audit`.

## Añadir un perfil de modelos

1. Copia `config/model-profiles/balanced.json` a `<id>.json`.
2. Cambia `id`, `name`, `description`, `billing` y todos los roles de `models`.
3. Ejecuta `pnpm profiles:generate`.
4. Revisa los agentes `.opencode/agents/<id>-*.md`.
5. Añade el perfil al manual y a `model-assignment.md`.
6. Prueba `node scripts/new-story.mjs "<prompt>" --profile <id>`.

El generador valida que existan todos los roles, pero no verifica credenciales ni disponibilidad real de los modelos. Si un perfil usa modelos fuera de Go, debe indicarlo y pedir aprobación antes de ejecutar.

## Añadir un comando o agente

- Comandos: `.opencode/commands/<nombre>.md`, con `description`, `agent` y, si aplica, `model`.
- Agentes: `.opencode/agents/<nombre>.md`, con `mode`, `model`, `description` y `permissions`.
- Los subagentes tienen permisos propios; no heredan los del padre.
- Mantén el patrón: preparar → escribir artefacto → pedir aprobación → parar.

## Añadir una puerta de calidad

1. Actualiza `quality.config.json`.
2. Documenta el comando y su propósito en `quality-gates.md`.
3. Añade la evidencia requerida a `verification.md` (plantilla).
4. Si la puerta es obligatoria, añádela a `required`.
5. Ejecuta `node scripts/quality.mjs` y comprueba que un fallo bloquea.

## Cambiar modelos

1. Verifica el ID exacto con `/models` o el listado de proveedores.
2. Actualiza el agente, el comando y `model-assignment.md`.
3. Si el modelo está fuera de la suscripción Go, márcalo como “requiere aprobación”.
4. No cambies el modelo por defecto a uno más caro sin una nota de coste.

## Integrar GitHub Issues/Projects

El flujo deja el `pr.md` y el commit listos. Para seguimiento:

- Crea o enlaza un issue con `gh issue view` / `gh issue create` (crear pide aprobación).
- Añade el enlace del issue en `pr.md`.
- No cierres issues ni hagas merge automáticamente.
- Si se añade un proyecto de GitHub, documenta el comando exacto y los permisos necesarios.

## Mantener Spec Kit

Spec Kit genera comandos en `.opencode/commands/speckit.*` y plantillas en `.specify/`. No edites esos archivos generados a mano; usa presets, overrides locales documentados o extensiones. Nuestros comandos `story.*` añaden la capa de aprobaciones y artefactos alrededor de Spec Kit.
