# Plan técnico — Registro Vial: enlace desde proyectos

**Historia:** 001-registro-vial-home-link
**Perfil:** balanced
**Rama:** `sauleruizm/feat/saruflow-ai`
**Estado:** Revalidación por aprobación `stale` (pending-approval)
**Entradas:** `spec.md` (aprobada), `acceptance.md` (aprobado), `design/design.md` (aprobado), constitución (`.specify/memory/constitution.md`), perfil tecnológico `docs/ai-workflow/technology-profiles/react-vite.md`.

## Progreso de implementación

Las tareas **T1** (`src/content/site.ts`), **T2** (`src/features/home/components/Projects.tsx`), **T3** (`src/features/home/components/Projects.module.css`) y **T4** (build + lint) ya fueron implementadas por `balanced-implementer` y quedaron marcadas como `done` en `tasks.md`. Al actualizar `tasks.md` (artefacto aprobado), la aprobación del plan quedó `stale`. Este documento revalida el plan con el progreso real, **sin cambiar alcance ni archivos**:

- **Completado:** T1 — ampliar `ProjectItem` con `cta?` y actualizar el contenido ES/EN del primer proyecto (`Registro Vial`) en `src/content/site.ts`.
- **Completado:** T2 — render condicional del CTA y omisión de `tags` vacíos en `src/features/home/components/Projects.tsx` (helper puro `isSafeExternalHref`, pie no interactivo sin `href` seguro, enlace externo seguro con `href` https).
- **Completado:** T3 — estilos `.ctaForthcoming` y `.ctaLink` en `src/features/home/components/Projects.module.css` (13px, `margin-top: 24px`, regla 18×1px, texto secundario vs acento, subrayado/hover, altura mínima 32px, anillo de foco).
- **Completado:** T4 — integración `pnpm build` (incluye `tsc -b`) y `pnpm lint`; ambos finalizaron **sin errores** el 2026-11-16, incluida la regla de React Compiler. No fue necesaria ninguna corrección en los archivos de T1–T3.
- **Pendiente en verificación:** T5 (verificación manual de interfaz y SEO), en la etapa `verification`.

Todas las tareas de implementación (T1–T4) están **completadas**; **T5** queda pendiente para la etapa `verification`.

El resto del plan (arquitectura, dependencias, riesgos, pruebas, despliegue y rollback) se mantiene tal como se aprobó. No se añade ni se quita alcance.

## Resumen

Sustituir la primera tarjeta de Proyectos del home ("Orbit Notes") por "Registro Vial" en `src/content/site.ts` (ES y EN), sin tags, con estado "En desarrollo"/"In progress", y añadir un CTA opcional a `ProjectItem` que:

- Sin `href` https seguro → se renderiza como párrafo no interactivo "Próximamente" / "Coming soon".
- Con `href` https seguro → se renderiza como enlace accesible con `target="_blank"` y `rel="noopener noreferrer"`.

Es un cambio de contenido + un ajuste pequeño de render en `Projects.tsx` + estilos en `Projects.module.css`. Sin dependencias nuevas, sin routing, sin cambios en las otras dos tarjetas ni en el layout responsive.

## Contexto técnico

| Dato | Valor |
| --- | --- |
| Stack | React 19 + TypeScript + Vite, CSS Modules, tokens en `src/styles/themes.css` |
| Gestor | pnpm (no añadir dependencias) |
| Entrada | `index.html` → `src/main.tsx` → `App` → `Layout` + `HomePage` |
| Contenido | `src/content/site.ts` (bilingüe, `Record<Lang, SiteContent>`) |
| Sección afectada | `src/features/home/components/Projects.tsx` + `Projects.module.css` |
| Regla de lint | ESLint con React Compiler como error; ejecutar `pnpm lint` tras cambios React |
| Puertas de calidad | build y lint configuradas; unitarias/navegador/visual/accesibilidad/secretos/SEO **no configuradas** |

## Verificación de constitución

- **I (spec antes que código):** spec y acceptance aprobadas. ✅
- **II (aprobaciones humanas):** el plan queda en `pending-approval`; no se aprueba ni se avanza sin nota humana. ✅
- **III (diseño navegable):** `design/design.md` aprobado; hay prototipo. ✅
- **IV (cambios pequeños y reversibles):** 3 tareas acotadas a 3 archivos; rollback por `git checkout`. ✅
- **V (calidad verificable):** `pnpm build` y `pnpm lint` son obligatorios; lo no configurado se reporta, no se declara superado. ✅
- **VI (seguridad):** solo se añade un enlace externo con `rel="noopener noreferrer"`; no hay datos personales, auth ni secretos. ✅
- **VII (transparencia de modelos/coste):** `models.md` adjunto con estimación, cuota y alternativa gratuita. ✅
- **VIII (documentación):** artefactos viven en `specs/<id>/`. ✅

Sin violaciones que justificar.

## Arquitectura y enfoque

### 1. Modelo de contenido (`src/content/site.ts`)

Ampliar la interfaz existente (no crear entidad nueva):

```ts
export interface ProjectCta {
  label: string;
  href?: string;
}

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  tags: string[];
  status: string;
  cta?: ProjectCta;   // nuevo, opcional
}
```

Actualizar únicamente el primer elemento de `projects.items` en ES y EN:

| Campo | ES | EN |
| --- | --- | --- |
| name | Registro Vial | Registro Vial (nombre propio, no se traduce) |
| category | Registro de accidentes | Accident reporting |
| description | Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado. | Capture location, parties, vehicles and evidence from a traffic accident in a guided flow. |
| tags | `[]` | `[]` |
| status | En desarrollo | In progress |
| cta | `{ label: 'Próximamente' }` | `{ label: 'Coming soon' }` |

El `href` queda **omitido**. Pulseboard y Shipyard no declaran `cta`.

### 2. Render (`src/features/home/components/Projects.tsx`)

Cuatro reglas de render, derivadas durante el render (sin estado ni efectos):

1. `tags.length === 0` → no se pinta `<ul>`.
2. `!project.cta` → no se pinta pie ni hueco reservado.
3. `project.cta && !isSafeExternalHref(project.cta.href)` → `<p className={styles.ctaForthcoming}>` (no enlace, no botón, sin `tabindex`, sin `role`).
4. `project.cta && isSafeExternalHref(project.cta.href)` → `<a className={styles.ctaLink} href={...} target="_blank" rel="noopener noreferrer">`.

Helper de módulo (función pura, sin estado):

```ts
function isSafeExternalHref(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:' && Boolean(url.hostname);
  } catch {
    return false;
  }
}
```

Cubre `''`, espacios, `javascript:`, `mailto:`, `http:` y rutas relativas. No resuelve rutas relativas contra el origen.

### 3. Estilos (`src/features/home/components/Projects.module.css`)

Clases nuevas (nombres fijados en diseño): `.ctaForthcoming`, `.ctaLink` y un texto solo-lector local. No hay utilidad `sr-only` en `src/`, así que se usa un `span`/`::before` local con `aria-hidden` y un texto accesible adjunto solo para lectores de pantalla (con clipping estándar local).

Detalles a respetar (del diseño aprobado):
- CTA a 13px (`0.8125rem`), sentence case, interlineado 1.4, `margin-top: 24px` (mismo ritmo que `.tags`).
- Regla decorativa 18×1px con `color: var(--border-color)`, `aria-hidden`.
- Texto no interactivo en `var(--text-secondary)`, `cursor: default`, sin fondo/borde de botón, sin hover.
- Enlace en `var(--color-accent)`, subrayado 1px con offset 3px, hover `var(--color-accent-hover)`, altura mínima 32px.
- Foco: reutilizar el anillo global `:focus-visible` de `src/styles/global.css`; no usar `outline: none`. Verificar que `overflow: hidden` de `.card` no recorte el anillo; si lo recorta, corregir solo ese recorte sin tocar el hover de la tarjeta.
- No usar `pointer-events: none`; el texto no interactivo debe poder seleccionarse.

### Reglas de `vercel-react-best-practices` aplicables (React/Vite)

Se cargó la skill y se convierten en criterios solo las reglas compatibles con React + Vite (nada exclusivo de Next.js):

- `rendering-conditional-render`: usar ternarios explícitos, no `&&`, para `tags` (evita renderizar `0` cuando `tags.length` es 0) y para la presencia del CTA.
- `rerender-derived-state-no-effect`: calcular `isSafeExternalHref` como valor derivado durante el render; no guardar en estado ni en efecto.
- `rerender-no-inline-components`: no definir componentes dentro de `Projects`.
- `bundle-barrel-imports`: ya se importa `siteContent` directamente desde `../../../content/site`; mantenerlo así.
- Compatibilidad React Compiler: no añadir `memo`/`useMemo` manuales (el compilador ya está activo).

**No aplican** (Next.js / server / RSC / SWR): `async-*`, `server-*`, `client-swr-dedup`, `bundle-dynamic-imports` (next/dynamic), `rendering-hydration-*`, `use after()`, `next/script`, etc.

### Requisitos SEO aplicables (sin prometer rankings ni asumir scanner)

Página pública con contenido potencialmente indexable. Se añaden comprobaciones estructurales y verificables en el DOM renderizado, **no una auditoría**, sin prometer posición ni indexación:

- SEO-001: texto veraz y completo en ambos idiomas; no afirma que la app está publicada ni le atribuye stack (por eso `tags: []`).
- SEO-002: sin `href` seguro no hay `<a>`, ni `href=""`, ni `href="#"` en esa tarjeta.
- SEO-003: con `href` seguro, es URL https con `target="_blank"`, `rel="noopener noreferrer"` y texto accesible descriptivo.
- SEO-004: el contenido visible de la tarjeta está traducido por completo en cada idioma (sin mezcla).

**Fuera de alcance (decisión ya fijada en diseño):** canonical, hreflang, URLs `/en/`, sitemap, `robots.txt`, JSON-LD (`SoftwareApplication`/`Offer`), cambio de title/description de la home. El `noindex` del prototipo es solo del archivo de revisión. **Core Web Vitals:** no se añaden imágenes ni fuentes; el CTA va en el flujo del documento, así que no se espera CLS por aparición tardía — es una expectativa de diseño, no una medición (no hay scanner configurado). La puerta `seo` del repositorio **no está configurada** y no cuenta como superada.

## Archivos afectados

| Archivo | Cambio | Tarea |
| --- | --- | --- |
| `src/content/site.ts` | Ampliar `ProjectItem` con `cta?`; actualizar primer elemento ES/EN | T1 |
| `src/features/home/components/Projects.tsx` | Render condicional del CTA y de `tags`; helper `isSafeExternalHref` | T2 |
| `src/features/home/components/Projects.module.css` | Clases `.ctaForthcoming`, `.ctaLink`, texto solo-lector | T3 |

No se tocan: `Pulseboard`, `Shipyard`, estructura de la sección, grilla/breakpoints, `src/styles/`, `HomePage.tsx`, ni los archivos de deuda (`src/services/*`, `ArticleCard`, `Button`, `FeaturedArticle`, `LatestArticles`).

## Dependencias

- **Ninguna nueva.** No se modifica `package.json` ni `pnpm-lock.yaml`.

## Datos / migraciones

- No hay persistencia, esquema de BD ni migraciones. Solo cambia el contenido estático de `site.ts`.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Lista de tags vacía deja un `<ul>` vacío visible | T2 renderiza `tags` solo si `length > 0` (ternario, no `&&`). |
| CTA no interactivo parece botón roto | `cursor: default`, sin borde/fondo de botón, texto secundario, `aria-hidden` en la regla decorativa. |
| `overflow: hidden` de `.card` recorta el anillo de foco | Verificación manual; si ocurre, corregir solo el recorte, sin tocar hover. |
| `href` vacío o no https mal interpretado como enlace | Helper `isSafeExternalHref` con `trim`, `new URL`, `protocol === 'https:'` y `hostname`. |
| Regresión de las otras tarjetas / layout | AC-05: comprobación en ES/EN y en los 3 breakpoints. |
| React Compiler (lint error) | No definir componentes inline ni memoización manual; `pnpm lint` obligatorio. |

## Pruebas y verificación

- **Obligatorias (puerta configurada):** `pnpm build` (incluye `tsc -b`) y `pnpm lint`.
- **Manual (no automatizada en este repo):**
  - ES y EN: la tarjeta 01 muestra nombre/categoría/descripción/estado correctos; no aparece "Orbit Notes"; no hay tags ni `<ul>` vacío.
  - Sin `href`: el CTA es `<p>` no enfocable, sin `href`, con "Próximamente"/"Coming soon".
  - Con un `href` https de prueba (solo para revisar, no copiar a `site.ts`): `<a>` con `target="_blank"`, `rel="noopener noreferrer"`, nombre accesible y foco visible.
  - Cambio ES↔EN en caliente: ningún texto de la tarjeta queda en el otro idioma.
  - Responsive en 1000px/760px: la grilla y las tarjetas no se rompen.
  - SEO manual (sin scanner): no hay enlaces vacíos ni `href="#"`; el contenido no afirma publicación ni stack; title/description/canonical/hreflang de la home siguen igual.
- **No se promete** ranking, indexación ni medición de Core Web Vitals.

## Despliegue y rollback

- Sin despliegue automatizado. El cambio se integra como commit local en la etapa `commit` (posterior, requiere aprobaciones).
- **Rollback:** revertir el commit o `git checkout` de los tres archivos. No hay migración ni dependencia que revertir.
- No se hace push, PR ni merge en esta etapa.

## Skills aplicadas

- `technical-planning` (procedimiento de esta etapa).
- `vercel-react-best-practices`: solo reglas React/Vite aplicables (listadas arriba); se descartan los patrones Next.js.
- `seo-audit`: comprobaciones estructurales de rastreo/indexación/metadatos/CWV acotadas al alcance, sin prometer rankings ni asumir scanner.
- Estas skills no cambian el perfil de modelos: son procedimientos compartidos por `balanced`, `economy` y el flujo por defecto.

## Decisión de estructura

Cambio de una sola historia sobre la estructura existente; no se crea módulo ni carpeta nueva. El helper `isSafeExternalHref` vive a nivel de módulo en `Projects.tsx` (función pura, sin archivo extra), manteniendo el alcance mínimo.
