# Pull request — 002-mafi-plans

## Resumen

Reorganiza el sitio web: elimina la sección de Proyectos y relanza la sección productos SaaS como **Mafi, multi agentic financial** con tres planes de escaneo de documentos y PDF de la DGI.

Perfil: economy (OpenCode Go gratuitos)
Commit: `74a6834` (local, sin push)

## Cambios

- Elimina sección Proyectos: `Projects.tsx` borrado, bloque `projects` eliminado de `site.ts`, entrada de nav eliminada de `Layout.tsx`, import/render eliminado de `HomePage.tsx`, CTA del Hero redirigido de `#proyectos` a `#productos`.
- Sección productos → **Mafi, multi agentic financial** con 3 planes:
  - Gratuito: 0 €/año, 1 cliente, escanea 25 documentos en imagen, 25 lecturas/año.
  - Estándar: 100 €/año, 200 imágenes + 200 PDF DGI, 1 usuario simultáneo.
  - Empresarial: 150 €/año, 5000 imágenes + 5000 PDF DGI, conglomerados, 3 usuarios simultáneos.
- Elimina comentario ficticio `Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.` (demoNote, ES y EN).
- Mantiene el mismo diseño web (sin cambios estructurales en `Products.module.css`).
- Copia ES/EN mantenida sincronizada.
- Elimina `eslint-plugin-react-compiler` y `babel-plugin-react-compiler` para resolver vulnerabilidad de `zod@3.25.76`; `pnpm audit` reporta 0 vulnerabilidades.

## Pruebas

- `pnpm build`: PASS (tsc + vite build)
- `pnpm lint`: PASS (eslint .)
- `pnpm audit --audit-level=high`: PASS (0 vulnerabilidades)
- `pnpm test:workflow`: no ejecutado (puerta no configurada)

## Riesgos

- Los gates `unit`, `browser`, `visual`, `accessibility`, `seo` y `secrets` no están configurados en `quality.mjs`; reportan `not-configured` y no cuentan como superados. Se recomienda agregar cobertura antes de producción.
- No hay tests unitarios ni de navegador en este proyecto.

## Checklist

- [x] spec aprobado
- [x] design aprobado
- [x] plan aprobado
- [x] implementation done
- [x] verification aprobado (build, lint, dependencies pasan)
- [x] review aprobado
- [x] security aprobado (0 vulnerabilidades)
- [x] commit aprobado (local, `74a6834`)
- [ ] PR aprobado (pendiente de confirmación del usuario)
- [ ] `gh pr create` (pendiente, requiere permiso ask)

## Notas

- El commit es local. Este PR no hace push, no hace merge y no modifica la rama base.
- El usuario debe aprobar explícitamente la etapa PR antes de ejecutar `gh pr create`.
