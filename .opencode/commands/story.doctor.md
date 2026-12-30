---
description: Comprueba la instalación, perfiles y configuración de SaruFlow
---

Comprueba el entorno de SaruFlow. No modifiques archivos.

1. Verifica Spec Kit con `specify --version`. Si no está en PATH, indica que el binario está en `$HOME/.local/bin/specify` y que hay que añadir ese directorio al PATH.
2. Verifica que existen:
   - `.specify/memory/constitution.md`
   - `.opencode/agents/orchestrator.md`
   - `.opencode/commands/story.start.md`
   - `scripts/new-story.mjs`, `scripts/workflow.mjs`, `scripts/quality.mjs`, `scripts/worktree.mjs`, `scripts/generate-profile-agents.mjs`
   - `config/model-profiles/balanced.json`, `config/model-profiles/economy.json`
   - `.agents/skills/frontend-design/SKILL.md`
   - `.agents/skills/vercel-react-best-practices/SKILL.md`
   - `.agents/skills/seo-audit/SKILL.md`
   - `quality.config.json`
   - `opencode.jsonc`
3. Comprueba que la constitución no conserva placeholders como `[PRINCIPLE_1_NAME]`.
4. Ejecuta `node scripts/workflow.mjs profiles`.
5. Ejecuta `node scripts/generate-profile-agents.mjs --check`.
6. Ejecuta `node scripts/workflow.mjs list`.
7. Valida JSON con `jq empty quality.config.json` y `jq empty config/model-profiles/balanced.json config/model-profiles/economy.json`.
8. Ejecuta `pnpm build` y `pnpm lint` si el usuario quiere comprobar el estado actual.
9. Revisa `git status` y advierte de cambios sin commit.
10. Informa de lo que falta, sin instalar ni cambiar nada.
