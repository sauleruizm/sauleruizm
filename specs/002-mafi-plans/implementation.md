# Implementación — 002-mafi-plans

## Resumen

Se implementaron los cambios aprobados en el spec, manteniendo el mismo diseño web (sin modificaciones de CSS). Perfil de modelos: economy.

## Cambios realizados

| Tarea | Archivo | Cambio |
|-------|---------|--------|
| T1 | `src/content/site.ts` | Eliminada interfaz `ProjectItem` y bloque `projects` de `SiteContent`; removida `nav.projects`; `hero.primaryCta` → "Explorar productos"/"Explore products"; `products.title` → "Mafi, multi agentic financial"; `products.intro` actualizada; `products.demoNote` eliminado (ES/EN); `products.items` reemplazado por los 3 planes Mafi; `meta.description` sin mención a proyectos. |
| T2 | `src/features/home/HomePage.tsx` | Eliminado `import { Projects }` y `<Projects />`. |
| T3 | `src/features/home/components/Projects.tsx` | Archivo eliminado. |
| T4 | `src/components/Layout/Layout.tsx` | Eliminado `{ key: 'projects', href: '#proyectos' }` de `NAV_ITEMS`. |
| T5 | `src/features/home/components/Hero.tsx` | CTA primario `href` de `#proyectos` → `#productos`. |
| T6 | `src/features/home/components/Products.tsx` | Eliminada renderización de `content.demoNote` (ya no existe en la interfaz). |

## Planes Mafi implementados

| Plan | Precio | Características clave |
|------|--------|----------------------|
| Gratuito | 0 €/año | 25 lecturas/documentos imagen al año, un solo cliente. |
| Estándar | 100 €/año | 200 imágenes, 200 PDF de la DGI, un usuario simultáneo. |
| Empresarial | 150 €/año | 5000 imágenes, 5000 PDF de la DGI, conglomerados, 3 usuarios simultáneos. |

## Verificación

- `pnpm build` (tsc + Vite): pasa.
- `pnpm lint` (ESLint, incl. React Compiler rule): pasa.
- `pnpm test:workflow`: 12/12 pruebas pasan.

## Diseño

Sin cambios de CSS ni de estructura visual. Las secciones conservadas (Hero, Products, About, Contact, footer) mantienen su diseño original.
