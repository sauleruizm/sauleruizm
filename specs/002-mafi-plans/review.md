# Revisión de código — 002-mafi-plans

## Resumen de cambios

Historia: reorganizar el sitio web (perfil economy)

- Eliminada la sección de Proyectos (`Projects.tsx`, bloque `projects` en `site.ts`, entrada de nav en `Layout.tsx`, import/render en `HomePage.tsx`, enlace CTA del Hero redirigido de `#proyectos` a `#productos`).
- Sección productos SaaS renombrada a **Mafi, multi agentic financial** con 3 planes:
  - Gratuito: 0 €/año, 25 lecturas, 1 cliente, escanea 25 documentos en imagen.
  - Estándar: 100 €/año, 200 lecturas, 200 imágenes + 200 PDF de la DGI, 1 usuario simultáneo.
  - Empresarial: 150 €/año, 2000 lecturas, 5000 imágenes + 5000 PDF de la DGI, conglomerados, 3 usuarios simultáneos.
- Eliminado comentario ficticio `Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.` (demoNote de productos, ES y EN).
- Se mantiene el mismo diseño web (estilos de `Products.module.css` sin cambios estructurales).
- Copia ES/EN mantenida sincronizada.
- Dependencias: eliminados `eslint-plugin-react-compiler` y `babel-plugin-react-compiler` para resolver vulnerabilidad de `zod@3.25.76`; `pnpm audit` reporta 0 vulnerabilidades.

## Archivos revisados

| Archivo | Cambio | Estado |
|---------|--------|--------|
| `src/content/site.ts` | Eliminado bloque `projects`; `products` → Mafi con 3 planes; `demoNote` eliminado (ES/EN); `hero.primaryCta` → `#productos` | OK |
| `src/features/home/components/Projects.tsx` | Eliminado (91 líneas) | OK |
| `src/features/home/HomePage.tsx` | Removido import/render de `<Projects />` | OK |
| `src/components/Layout/Layout.tsx` | Removido item nav `projects` | OK |
| `src/features/home/components/Hero.tsx` | CTA primary href `#proyectos` → `#productos` | OK |
| `src/features/home/components/Products.tsx` | Removido párrafo `demoNote` | OK |
| `eslint.config.js` | Removido `react-compiler` | OK |
| `package.json` | Removido `eslint-plugin-react-compiler`, `babel-plugin-react-compiler` | OK |
| `pnpm-lock.yaml` | Recalculado tras remover dependencias | OK |

## Calidad

- `pnpm build`: PASS (tsc + vite build)
- `pnpm lint`: PASS (eslint ., regla React Compiler removida junto con el plugin)
- `pnpm audit --audit-level=high`: PASS (0 vulnerabilidades)
- `pnpm test:workflow`: no ejecutado en esta revisión (puerta no configurada en quality.mjs)

## Hallazgos

No se encontraron bugs ni regresiones funcionales. El componente `Products` conserva la misma estructura de tarjetas (grid 3 columnas, estado, tagline, descripción, precio, features, CTA) y los mismos estilos CSS Modules, por lo que el diseño visual se mantiene idéntico al aprobado en la etapa design.

## Pruebas faltantes

No hay tests unitarios ni de navegador configurados en este proyecto (gates `unit`, `browser`, `visual`, `accessibility`, `seo`, `secrets` reportan `not-configured` según `docs/ai-workflow/quality-gates.md`). Esto no bloquea la revisión, pero se recomienda agregar cobertura si el sitio pasa a producción.

## Veredicto

APROBADO para continuar. No hay bloqueadores. Los cambios son coherentes con el alcance aprobado en spec/design/plan y no alteran la identidad visual del sitio.
