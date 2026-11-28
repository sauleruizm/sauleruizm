# Tareas — Registro Vial: enlace desde proyectos

**Historia:** 001-registro-vial-home-link
**Perfil:** balanced
**Prerrequisitos:** `plan.md`, `spec.md`, `acceptance.md`, `design/design.md` (todos aprobados salvo plan, en `pending-approval` tras revalidación por `stale`).

Formato: `[P]` = paralelizable (archivos distintos, sin dependencia). Las tareas están acotadas por archivo; no se ponen dos agentes sobre el mismo archivo.

## Estado de progreso (revalidación por aprobación `stale`)

El implementador completó **T1**, **T2** y **T3** y marcó su estado como `done`; al modificar `tasks.md` (artefacto aprobado) la aprobación del plan quedó `stale`. Este documento revalida las tareas sin cambiar alcance:

| Tarea | Estado |
| --- | --- |
| T1 | **done** |
| T2 | **done** |
| T3 | **done** |
| T4 | **done** |
| T5 | pending (etapa `verification`, depende de T4) |

Todas las tareas de implementación (T1–T4) están **done**; **T5** se ejecuta después, en la etapa `verification`.

## Orden de ejecución

```text
T1 (site.ts) ──► T2 (Projects.tsx) ──► T4 (build + lint, integración)
T3 (Projects.module.css) ──────────────┘
```

T1 y T3 tocan archivos distintos y son preparables en paralelo; T2 depende del tipo `cta` de T1. T4 depende de T1–T3. T5 (verificación manual/SEO) depende de T4.

---

## T1 — Ampliar `ProjectItem` y actualizar contenido ES/EN

- **Estado:** done
- **Agente:** `balanced-implementer`
- **Archivos:** `src/content/site.ts` (único)
- **Descripción:**
  - Añadir tipo `ProjectCta { label: string; href?: string }` y campo opcional `cta?: ProjectCta` a `ProjectItem`.
  - Sustituir el primer elemento de `projects.items` en ES y EN por Registro Vial (nombre, categoría, descripción, `tags: []`, estado, `cta` sin `href`), con el copy aprobado.
  - No tocar Pulseboard ni Shipyard, ni ningún otro bloque de contenido.
- **Criterio de aceptación:**
  - `ProjectItem` tiene `cta?` opcional; los demás elementos siguen compilando sin `cta`.
  - ES: categoría "Registro de accidentes", descripción y estado "En desarrollo", `cta: { label: 'Próximamente' }`.
  - EN: "Accident reporting", "In progress", `cta: { label: 'Coming soon' }`.
  - `tags: []` en ambos; "Orbit Notes" ya no aparece en `site.ts`.
  - `pnpm build` sigue pasando (typecheck de `tsc -b`).
- **Paralelizable:** [P] respecto a T3.

## T2 — Render del CTA y omisión de tags vacíos

- **Estado:** done
- **Agente:** `balanced-implementer`
- **Archivos:** `src/features/home/components/Projects.tsx` (único)
- **Depende de:** T1 (necesita el campo `cta` en el tipo)
- **Descripción:**
  - Helper de módulo puro `isSafeExternalHref(value: string | undefined): boolean` (trim + `new URL` + `protocol === 'https:'` + `hostname`).
  - Renderizar `tags` solo si `project.tags.length > 0` (ternario, no `&&`).
  - Renderizar el pie CTA solo si `project.cta` existe; como `<p className={styles.ctaForthcoming}>` cuando no hay href seguro, o `<a className={styles.ctaLink} href={...} target="_blank" rel="noopener noreferrer">` cuando sí.
  - Regla decorativa `aria-hidden` + etiqueta del contenido; en el enlace, texto solo-lector "(se abre en una pestaña nueva)"/"(opens in a new tab)".
  - No definir componentes inline; derivar el estado del href durante el render (sin estado/efectos).
- **Criterio de aceptación (FR-006…FR-009, AC-03, AC-04):**
  - Sin `cta` (Pulseboard, Shipyard): no se renderiza pie ni hueco.
  - Sin href seguro: `<p>`, sin `tabindex`, sin `role`, no enfocable, no enlace, no botón.
  - Con href https: `<a>` con `target="_blank"` y `rel="noopener noreferrer"`, texto accesible descriptivo, sin anidar enlaces.
  - `tags: []` no produce `<ul>` vacío ni renderiza `0`.
- **Paralelizable:** no (depende de T1).

## T3 — Estilos del CTA

- **Estado:** done
- **Agente:** `balanced-implementer`
- **Archivos:** `src/features/home/components/Projects.module.css` (único)
- **Depende de:** T2 solo para alinear nombres de clase (fijados en diseño: `ctaForthcoming`, `ctaLink`); preparable en paralelo.
- **Descripción:**
  - `.ctaForthcoming` (párrafo no interactivo) y `.ctaLink` (enlace esmeralda) según `design/design.md`: 13px, `margin-top: 24px`, regla 18×1px `var(--border-color)`, texto secundario vs acento, subrayado/offset/hover, altura mínima 32px del enlace.
  - Texto solo-lector local (no existe `sr-only` global) con clipping estándar.
  - Foco: reutilizar el anillo global; no usar `outline: none`.
  - No usar `pointer-events: none`; mantener `cursor: default` en el párrafo.
- **Criterio de aceptación (NFR-001, NFR-004, NFR-005, AC-03/AC-04):**
  - CTA coherente con tema oscuro/esmeralda y tokens existentes; sin colores nuevos.
  - Comporta bien en los 3 breakpoints (1000px→2 columnas, 760px→1 columna) sin desborde.
  - El enlace muestra foco visible sin que `overflow: hidden` lo recorte.
- **Paralelizable:** [P] respecto a T1.

## T4 — Integración: build y lint

- **Estado:** done
- **Agente:** `balanced-implementer` (autocomprobación)
- **Depende de:** T1, T2, T3
- **Descripción:** ejecutar `pnpm build` (incluye `tsc -b`) y `pnpm lint`; corregir solo lo necesario en los archivos de T1–T3 si algo falla.
- **Criterio de aceptación (FR-011, AC-06):** ambos comandos terminan sin errores (incluida la regla de React Compiler).
- **Resultado:** ambos comandos finalizaron sin errores el 2026-11-16. No fue necesaria ninguna corrección en los archivos de T1–T3.

## T5 — Verificación manual de interfaz y SEO

- **Estado:** pending
- **Agente:** `balanced-verifier` (etapa `verification`; la parte visual/SEO la revisa además un humano)
- **Depende de:** T4
- **Descripción:** comprobaciones sobre el sitio renderizado, sin scanner configurado:
  - ES/EN: tarjeta 01 correcta; sin "Orbit Notes"; sin tags ni `<ul>` vacío (AC-01, AC-02).
  - Sin href: CTA `<p>` no interactivo, sin `href` en el DOM (AC-03, SEO-002).
  - Con href https de prueba (solo revisión, no copiar a `site.ts`): `rel="noopener noreferrer"`, `target="_blank"`, nombre accesible y foco visible (AC-04, SEO-003).
  - Cambio ES↔EN sin restos del otro idioma (SEO-004).
  - Responsive en los 3 breakpoints y las otras tarjetas intactas (AC-05).
  - SEO manual: sin enlaces vacíos ni `href="#"`; la tarjeta no afirma publicación ni stack; title/description/canonical/hreflang de la home sin cambios (SEO-001…004).
  - Core Web Vitals: no se mide (sin scanner); se verifica que no se añaden imágenes/fuentes ni salto de layout.
- **Criterio de aceptación:** `verification.md` con evidencia; las comprobaciones no automatizadas se reportan como manuales/`not-configured`, no como superadas.

---

## Dependencias y paralelismo

| Tarea | Archivo | Depende de | [P] |
| --- | --- | --- | --- |
| T1 | `src/content/site.ts` | — | ✓ (con T3) |
| T2 | `src/features/home/components/Projects.tsx` | T1 | — |
| T3 | `src/features/home/components/Projects.module.css` | (T2, solo alineación) | ✓ (con T1) |
| T4 | — (build + lint) | T1, T2, T3 | — |
| T5 | — (verificación) | T4 | — |

Reglas:

- No planificar dos agentes sobre los mismos archivos.
- No cambiar de perfil ni de modelo sin aprobación.
- No instalar dependencias ni tocar archivos fuera de los listados.
- Detenerse tras T4 y dejar la evidencia de T5 en la etapa `verification`, sin commit automático.
