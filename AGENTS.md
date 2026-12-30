# Repository guidance

- Use `pnpm` (the repository has a `pnpm-lock.yaml`); install dependencies with `pnpm install`.
- Run the app with `pnpm dev`; run `pnpm lint`, `pnpm build`, and `pnpm test:workflow` for verification. `build` runs TypeScript project build (`tsc -b`) before Vite; the workflow test uses Node's built-in runner.
- Current baseline: `pnpm build` and `pnpm lint` pass.
- App entrypoint is `src/main.tsx`; it wraps `App` in `PreferencesProvider`. `src/App.tsx` wires the shared `Layout` around `features/home/HomePage`.
- The portfolio is a single-page prototype; all Spanish/English copy lives in `src/content/site.ts`. Keep both languages in sync when editing content.
- `src/components/LoginModal/` is visual-only: it must not collect credentials or pretend authentication works without an explicit auth task.
- Shared UI lives in `src/components/`; page-specific UI belongs under `src/features/`. Component styles use CSS Modules, with dark-only design tokens in `src/styles/themes.css` (emerald accent `#10B981`).
- Legacy article demo files (`src/services/mockData.ts`, `src/services/api.ts`, `ArticleCard`, `Button`, `FeaturedArticle`, `LatestArticles`) are no longer used; remove them only with explicit approval.
- ESLint enables the React Compiler rule as an error; keep components compatible with it and run `pnpm lint` after React changes.
- SaruFlow is the agent workflow. Start with `/story.start.balanced <prompt>` (OpenCode Go) or `/story.start.economy <prompt>` (free models), then use `/story.specify`, `/story.design`, `/story.plan`, `/story.approve`, `/story.implement`, `/story.verify`, `/story.review`, `/story.security`, `/story.commit`, and `/story.pr`. State, profile, and approvals live in `specs/<id>/workflow.json`; inspect them with `node scripts/workflow.mjs status <id>` and `models <id>`.
- SaruFlow manual: `docs/ai-workflow/MANUAL.md`. Model profiles: `config/model-profiles/*.json`. Generated agents: `.opencode/agents/<profile>-*.md`; do not edit them by hand, run `pnpm profiles:generate` after changing a profile.
- Shared UI/SEO skills in `.agents/skills/`: load `frontend-design` for interface work, `vercel-react-best-practices` only when the stack is React/Next.js, and `seo-audit` for public/indexable pages. The approved brand/palette wins over skill defaults; Next.js patterns do not apply to React/Vite without justification. SEO is a manual gate when no scanner is configured.
- Each gate needs an explicit human approval with a note. Never approve on the user's behalf, and never commit, push, open a PR, or merge without the specific approval for that stage.
- Spec Kit is installed; `.specify/` and `.opencode/commands/speckit.*` are generated infrastructure. Do not edit generated Spec Kit commands by hand.
- Workflow docs: `docs/ai-workflow/` (approval policy, model assignment, quality gates, profiles, templates). Quality gates run with `node scripts/quality.mjs`; unconfigured gates are not passes.
- Model roles and limits are in `docs/ai-workflow/model-assignment.md` and `.opencode/agents/`. Do not switch to a paid model outside the approved list or enable extra usage without asking.