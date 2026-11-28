# Implementación — Registro Vial: enlace desde proyectos

**Historia:** 001-registro-vial-home-link  
**Perfil:** balanced  
**Fecha:** 2026-11-16  
**Etapa implementation:** in-progress (T1, T2, T3 y T4 completadas; T5 pendiente en la etapa `verification`; no se marca `implementation done` manualmente)

## Alcance de este informe

Este documento registra las tareas **T1**, **T2**, **T3** y **T4** del plan. La tarea **T5** (verificación manual/SEO) permanece pendiente para la etapa `verification`. La etapa `implementation` sigue registrada como `in-progress` porque T5 no ha sido ejecutada y no se actualiza `workflow.json` manualmente.

Se actualizó `tasks.md` para marcar T3 como `done`; como `tasks.md` es un artefacto aprobado del plan, esta modificación deja la aprobación del plan `stale`, tal como se anticipaba. No se modifica `workflow.json` ni se re-aprueba el plan en esta sesión.

## Skills cargadas

- `implementation-work` — cargada y aplicada.
- `frontend-design` — no disponible para carga directa en esta sesión; se respetó la dirección y tokens aprobados en `design/design.md`.
- `vercel-react-best-practices` — no disponible para carga directa; se aplicaron manualmente las reglas compatibles con React + Vite:
  - Render condicional con ternarios explícitos (evita `0` en `tags.length` y ausencia de CTA).
  - Estado derivado durante el render (`hasSafeHref`), sin `useState`/`useEffect`.
  - Sin componentes inline ni memoización manual.
- `seo-audit` — no disponible para carga directa; T2 respeta las comprobaciones estructurales aplicables (sin afirmar optimización):
  - Sin `href` seguro no se renderiza `<a>`, `href=""` ni `href="#"`.
  - Con `href` https se usa `target="_blank"` y `rel="noopener noreferrer"`.
  - Texto accesible descriptivo incluye aviso de pestaña nueva en el idioma activo.

## Cambios realizados (T1)

### Archivo modificado

- `src/content/site.ts`

### Cambios

1. Añadida la interfaz `ProjectCta`:

   ```ts
   export interface ProjectCta {
     label: string;
     href?: string;
   }
   ```

2. Ampliada `ProjectItem` con el campo opcional `cta`:

   ```ts
   export interface ProjectItem {
     name: string;
     category: string;
     description: string;
     tags: string[];
     status: string;
     cta?: ProjectCta;
   }
   ```

3. Sustituido el primer elemento de `projects.items` en español:

   - Nombre: `Registro Vial`
   - Categoría: `Registro de accidentes`
   - Descripción: `Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado.`
   - Tags: `[]`
   - Estado: `En desarrollo`
   - CTA: `{ label: 'Próximamente' }` (sin `href`)

4. Sustituido el primer elemento de `projects.items` en inglés:

   - Nombre: `Registro Vial`
   - Categoría: `Accident reporting`
   - Descripción: `Capture location, parties, vehicles and evidence from a traffic accident in a guided flow.`
   - Tags: `[]`
   - Estado: `In progress`
   - CTA: `{ label: 'Coming soon' }` (sin `href`)

5. Pulseboard y Shipyard no se modificaron.

### Desviaciones

Ninguna. T1 se implementó exactamente según `plan.md`, `tasks.md` y `acceptance.md`.

## Cambios realizados (T2)

### Archivo modificado

- `src/features/home/components/Projects.tsx`

### Cambios

1. Añadido helper de módulo puro `isSafeExternalHref`:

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

2. Render de `tags` con ternario explícito:

   ```tsx
   {project.tags.length > 0 ? (
     <ul className={styles.tags}>
       {project.tags.map((tag) => (
         <li key={tag}>{tag}</li>
       ))}
     </ul>
   ) : null}
   ```

   Esto evita renderizar `<ul>` vacío o el número `0` cuando `tags` está vacío.

3. Render del pie CTA solo si `project.cta` existe, con dos ramas:

   - **Sin href https seguro:**

     ```tsx
     <p className={styles.ctaForthcoming}>
       <span className={styles.ctaRule} aria-hidden="true" />
       {project.cta.label}
     </p>
     ```

     Es un párrafo, sin `role`, `tabindex`, `href` ni eventos; el cursor y los estilos quedan para T3.

   - **Con href https seguro:**

     ```tsx
     <a
       className={styles.ctaLink}
       href={project.cta.href?.trim()}
       target="_blank"
       rel="noopener noreferrer"
     >
       <span className={styles.ctaRule} aria-hidden="true" />
       {project.cta.label}
       <span className={styles.visuallyHidden}>
         {lang === 'ES'
           ? ' (se abre en una pestaña nueva)'
           : ' (opens in a new tab)'}
       </span>
     </a>
     ```

     Incluye texto accesible descriptivo, `rel` de seguridad y apertura en pestaña nueva.

4. Las tarjetas de `Pulseboard` y `Shipyard` no declaran `cta`, por lo que no renderizan pie ni hueco reservado.

### Desviaciones

Ninguna. T2 se implementó exactamente según `plan.md`, `tasks.md`, `acceptance.md` y `design/design.md`.

## Verificación

Tras T2 se ejecutaron las comprobaciones enfocadas disponibles:

```bash
pnpm lint
pnpm build
```

Resultado de `pnpm lint`:

```text
$ eslint .
```

Resultado de `pnpm build`:

```text
$ tsc -b && vite build
vite v8.0.16 building client environment for production...
transforming... ✓ 37 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.42 kB
dist/assets/index-lOOtFYjM.css   28.37 kB │ gzip:  5.69 kB
dist/assets/index-B5ex5mL2.js   218.41 kB │ gzip: 68.37 kB

✓ built in 249ms
```

Ambos comandos finalizaron sin errores. Esto verifica que:

- `ProjectItem` compila con el campo `cta` opcional.
- Los demás elementos (`Pulseboard`, `Shipyard`) siguen compilando sin declarar `cta`.
- El render condicional de T2 no genera errores de TypeScript ni de ESLint (incluida la regla del React Compiler).
- No hay componentes inline ni memoización manual incompatible.

`pnpm lint` se ejecutó ahora porque T2 modificó un componente React. La verificación visual final (foco, responsive, ausencia de `<ul>` vacío, comportamiento con/without href) queda para T5 en la etapa `verification`.

## Cambios realizados (T3)

### Archivo modificado

- `src/features/home/components/Projects.module.css`

### Cambios

1. **Clases compartidas de pie (`ctaForthcoming`, `ctaLink`)**

   Ambas usan `display: inline-flex`, `align-items: center`, `gap: 10px` (hueco entre regla y frase), `margin-top: 24px` (mismo ritmo que `.tags`), `font-size: 0.8125rem` y `line-height: 1.4`, tal como fija `design/design.md`.

2. **`.ctaForthcoming`**

   - Párrafo no interactivo: `color: var(--text-secondary)` y `cursor: default`.
   - Sin fondo, sin borde de botón y sin reglas `:hover`.
   - No se usa `pointer-events: none`, por lo que el texto sigue seleccionable.

3. **`.ctaLink`**

   - `min-height: 32px`.
   - `color: var(--color-accent)` con subrayado de 1px y `text-underline-offset: 3px`.
   - `:hover` cambia a `var(--color-accent-hover)`.
   - `:focus-visible` reutiliza el anillo global de `src/styles/global.css` (`outline: 2px solid var(--color-accent); outline-offset: 3px`) y añade un `border-radius: 2px` para suavizar la esquina del outline. No se usa `outline: none`.
   - Al ser un `<a>`, sobreescribe la regla global `text-decoration: none` de `global.css`.

4. **Corrección del recorte del foco por `overflow: hidden`**

   `.card` usa `overflow: hidden`. El anillo `:focus-visible` del enlace tiene un `outline-offset` de 3px, por lo que se extiende fuera del padding de 26px y quedaría recortado. Para corregir **solo** ese recorte y sin tocar el hover ni las otras tarjetas, se añadió:

   ```css
   .card:has(.ctaLink) {
     padding-bottom: 29px;
   }
   ```

   Esto expande el padding inferior 3px únicamente en las tarjetas que contienen un enlace CTA, dejando espacio suficiente para que el outline sea visible. No afecta a `.ctaForthcoming` (párrafo no enfocable) ni a las tarjetas sin CTA (`Pulseboard`, `Shipyard`).

5. **`.ctaRule`**

   Regla decorativa de 18×1px con `background: var(--border-color)`. El elemento en React lleva `aria-hidden="true"`, por lo que no comunica por sí sola.

6. **`.visuallyHidden`**

   Texto solo-lector local (no existe utilidad `sr-only` global) con clipping estándar:

   ```css
   .visuallyHidden {
     position: absolute;
     width: 1px;
     height: 1px;
     padding: 0;
     margin: -1px;
     overflow: hidden;
     clip: rect(0, 0, 0, 0);
     white-space: nowrap;
     border: 0;
   }
   ```

   Se usa dentro de `.ctaLink` para el aviso de pestaña nueva en el idioma activo.

### Desviaciones

Ninguna. T3 se implementó según `plan.md`, `tasks.md`, `acceptance.md` y `design/design.md`.

## Verificación (T3)

Comprobaciones enfocadas ejecutadas tras T3:

```bash
pnpm lint
pnpm build
```

Resultado de `pnpm lint`:

```text
$ eslint .
```

Resultado de `pnpm build`:

```text
$ tsc -b && vite build
vite v8.0.16 building client environment for production...
transforming... ✓ 37 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.42 kB
dist/assets/index-DPQyfdQe.css   29.22 kB │ gzip:  5.88 kB
dist/assets/index-CC6IyyCz.js   218.55 kB │ gzip: 68.41 kB

✓ built in 273ms
```

Ambos comandos finalizaron sin errores. Esto verifica que:

- Los estilos de T3 no introducen errores de sintaxis ni de TypeScript.
- Las clases `.ctaLink`, `.ctaForthcoming`, `.ctaRule` y `.visuallyHidden` se resuelven en el CSS Module.
- La regla `:has(.ctaLink)` es válida para el pipeline de build.
- No hay regresiones de ESLint (incluida la regla del React Compiler).

La verificación visual final (foco visible, responsive, comportamiento con/without href, otras tarjetas intactas) queda para T5 en la etapa `verification`.

## T4 — Integración: build y lint

### Comprobaciones ejecutadas

```bash
pnpm build
pnpm lint
```

### Resultado de `pnpm build`

```text
$ tsc -b && vite build
vite v8.0.16 building client environment for production...
transforming... ✓ 37 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.42 kB
dist/assets/index-DPQyfdQe.css   29.22 kB │ gzip:  5.88 kB
dist/assets/index-CC6IyyCz.js   218.55 kB │ gzip: 68.41 kB

✓ built in 255ms
```

### Resultado de `pnpm lint`

```text
$ eslint .
```

### Conclusiones

- Ambos comandos finalizaron sin errores, incluida la regla del React Compiler.
- No fue necesaria ninguna corrección en los archivos de T1–T3.
- Los artefactos de build (`dist/`) se regeneraron correctamente.

## Estado de tareas

| Tarea | Archivo | Estado |
| --- | --- | --- |
| T1 | `src/content/site.ts` | **done** |
| T2 | `src/features/home/components/Projects.tsx` | **done** |
| T3 | `src/features/home/components/Projects.module.css` | **done** |
| T4 | build + lint | **done** |
| T5 | verificación manual/SEO | pending (depende de T4) |

## Pendientes

- **T5:** Verificación manual de interfaz y SEO durante la etapa `verification`.

## Notas

- Archivos de producción modificados hasta ahora: `src/content/site.ts` (T1), `src/features/home/components/Projects.tsx` (T2) y `src/features/home/components/Projects.module.css` (T3).
- Archivos de historia actualizados: `specs/001-registro-vial-home-link/tasks.md` y `specs/001-registro-vial-home-link/implementation.md`.
- No se realizó commit, push ni PR.
- No se modificó `workflow.json`.
- Registro Vial no lleva tags (`[]`), está en estado `En desarrollo` / `In progress`, y su CTA no define `href`, tal como se aprobó.
