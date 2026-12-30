# Plan técnico — 002-mafi-plans

## Resumen

Reorganizar el sitio web eliminando la sección de proyectos y reemplazando los productos SaaS por los tres planes de Mafi, manteniendo el mismo diseño web. Perfil de modelos: **economy**.

## Cambios por archivo

### 1. `src/content/site.ts`

**ES:**
- `meta.description`: quitar mención a "proyectos".
- `nav.projects`: eliminar la clave del tipo `SiteContent` y su valor `'Proyectos'`.
- `hero.primaryCta`: cambiar `'Explorar proyectos'` → `'Explorar productos'`; el href en `Hero.tsx` apunta a `#productos`.
- `projects`: eliminar todo el bloque (`eyebrow`, `title`, `intro`, `demoNote`, `items`).
- `products.eyebrow`: mantener `'Productos SaaS'`.
- `products.title`: cambiar `'Herramientas en marcha'` → `'Mafi, multi agentic financial'`.
- `products.intro`: ajustar a los planes de Mafi.
- `products.demoNote`: eliminar el comentario de ficticios (quitar el campo o dejarlo vacío; el componente no debe renderizar ese texto).
- `products.items`: reemplazar los 3 productos ejemplo por los 3 planes de Mafi (ver detalles abajo).
- `interface ProjectItem`: eliminar (ya no se usa).
- `interface SiteContent`: eliminar `projects` y `ProjectItem[]`.

**EN:** mismos cambios traducidos:
- `meta.description`: quitar "projects".
- `nav.projects`: eliminar clave.
- `hero.primaryCta`: `'Explore projects'` → `'Explore products'`.
- `projects`: eliminar bloque.
- `products.title`: `'Tools in motion'` → `'Mafi, multi agentic financial'`.
- `products.demoNote`: eliminar `'Names, prices and features are fictional...'`.
- `products.items`: reemplazar por los 3 planes de Mafi.

### 2. `src/features/home/HomePage.tsx`

- Eliminar `import { Projects } from './components/Projects';`.
- Eliminar `<Projects />` del JSX.

### 3. `src/features/home/components/Projects.tsx`

- Eliminar el archivo completo.

### 4. `src/components/Layout/Layout.tsx`

- Eliminar `{ key: 'projects', href: '#proyectos' }` de `NAV_ITEMS` (escritorio y móvil comparten el mismo array).

### 5. `src/features/home/components/Hero.tsx`

- Cambiar `href="#proyectos"` → `href="#productos"` en el CTA primario.

## Contenido de los planes Mafi (ES / EN)

| Plan | Precio | Lecturas/año | Detalles |
|------|--------|--------------|----------|
| Gratuito | 0 €/año | 25 | Un solo cliente, escanea 25 documentos en imagen. |
| Estándar | 100 €/año | 200 | Escanea 200 imágenes, 200 PDF de la DGI, un usuario simultáneo. |
| Empresarial | 150 €/año | — | 5000 imágenes, 5000 PDF de la DGI, conglomerados, 3 usuarios simultáneos. |

## Pruebas

- `pnpm build` (tsc + Vite) pasa sin errores.
- `pnpm lint` pasa (React Compiler rule incluido).
- `pnpm test:workflow` pasa.

## Diseño

Sin cambios de CSS. Solo cambios de texto y estructura (eliminación de sección).
