# Implementación — 003-mafi-planes-precios

**Historia**: `003-mafi-planes-precios`
**Perfil**: `economy`
**Modelo implementer**: `opencode/deepseek-v4.1-flash-free#high` (gratuito, $0)
**Skills cargadas**: `implementation-work`, `frontend-design` (dirección aprobada respetada; sin cambios de CSS).
**Next.js / `vercel-react-best-practices`**: omitida por no aplicar (stack React + Vite). `seo-audit`: sin cambios de SEO/metadata; verificación SEO queda como gate manual en `verification`.

## Resumen

Se implementaron las Tareas 1 y 2 del plan (cambios de contenido y renderizado en `src/`, sin commit). No se tocó CSS, LoginModal, endpoints ni formularios. El estilo actual (tokens de `src/styles/themes.css`, acento esmeralda `#10B981`, CSS Modules) se conserva intacto.

## Cambios realizados

| Tarea | Archivo | Cambio |
|-------|---------|--------|
| T1 | `src/content/site.ts` | `ProductItem.status` eliminado del tipo. `SiteContent.products.subtitle` añadido. `products.title` → `"Mafi"` (ES/EN). `subtitle` → `"Multi-Agent Financial Intelligence"` (ES/EN). `intro` ES → `"Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido."`; intro EN → `"Document scanning and analysis plans for teams that need to move forward without the noise."`. 3 planes reemplazados en ES y EN, precios en USD (`0 USD`, `100 USD`, `Contactar`/`Contact us`), sin campo `status`. |
| T2 | `src/features/home/components/Products.tsx` | Eliminado `<span className={styles.status}>{product.status}</span>`; `.cardTop` conserva solo el `h3.name`. `content.subtitle` renderizado una vez bajo el título dentro de `.headingRow` (envuelto con el `h2` en un `<div>`), usando `styles.eyebrow` (color de acento esmeralda, mono). Sin cambios de CSS. |

### Planes ES/EN implementados

| # | ES | EN | Precio ES/EN | Features |
|---|----|----|--------------|----------|
| 1 | Prueba inicial | Free trial | 0 USD | Un cliente / Una declaración / 25 documentos máximo — One client / One statement / Maximum 25 documents |
| 2 | Estándar | Standard | 100 USD | Dos usuarios simultáneamente / Guarda los documentos — Two simultaneous users / Save documents |
| 3 | Empresarial | Business | Contactar / Contact us | Sin límite de usuarios / Trabaja con múltiples empresas y conglomerados — Unlimited users / Work with multiple companies and conglomerates |

## Verificación ejecutada

- `pnpm build` (`tsc -b && vite build`): **pasa** (35 módulos, sin errores de tipos).
- `pnpm lint` (`eslint .`, incluye React Compiler rule): **pasa**.
- `pnpm test:workflow`: **falla de forma preexistente y ajena a este cambio**. Node responde `Could not find 'scripts/test-workflow.mjs, scripts/test-profiles.mjs, scripts/test-skills.mjs'` al invocar `node --test` con varios archivos; incluso `node --test scripts/test-workflow.mjs` devuelve `Could not find 'scripts/test-workflow.mjs'`. No se modificó `package.json` ni los scripts de test (fuera de alcance). Queda pendiente para la etapa `verification`.
- `grep -n "status" src/content/site.ts`: solo las líneas del terminal de ejemplo (`{ command: 'git status', ... }`), ninguna en `ProductItem` ni en `products.items`.
- `grep -n "status" src/features/home/components/Products.tsx`: sin coincidencias.
- `grep -n "€\|euro\|/año\|/year" src/content/site.ts`: sin coincidencias en precios de productos.
- Archivos modificados por esta implementación: únicamente `src/content/site.ts` y `src/features/home/components/Products.tsx` (más este `implementation.md`). No se modificó ningún `.css`.

## Pruebas (`implementation-test`, TDD)

**Modelo**: `opencode-go/deepseek-v4.1-flash#high` (primario, perfil balanced).
**Escenarios cubiertos**: E-001..E-009 y E-011 de `design-test.md`.

### Archivos creados

| Archivo | Casos | Escenarios |
|---------|-------|------------|
| `tests/content.test.mjs` | 9 | E-001 título, E-002 subtítulo, E-003 intro ES/EN, E-004 ausencia de `status` en items, E-005 precios USD sin `€`/`euro`/`/año`/`/year`, E-006 Prueba inicial/Free trial, E-007 Estándar/Standard, E-008 Empresarial/Business, E-009 sincronización ES/EN (claves y longitudes de features). Importa `siteContent` desde `../src/content/site.ts` (Node 24 type stripping). |
| `tests/products.test.mjs` | 3 | E-004 `Products.tsx` sin `styles.status`, `product.status`, "Activo" ni "Active" y `ProductItem` sin `status`; E-011 `Products.tsx` contiene `content.subtitle`. Lectura estática con `node:fs`. |

### Nota TDD

La producción (`src/content/site.ts`, `src/features/home/components/Products.tsx`) ya existía de la etapa `implementation` v1. Por tanto el ciclo rojo→verde no es reproducible retroactivamente en esta etapa; las pruebas se escribieron derivadas de `acceptance.md`/`design-test.md` contra la producción existente y se ejecutaron. No se modificó producción para esta etapa.

### Comandos y resultados reales

```bash
time node --test tests/content.test.mjs tests/products.test.mjs
```

Resultado: **12 tests, 12 pass, 0 fail** (duración reportada por el runner: 159.2 ms; tiempo de pared ~0.21 s). Sin dependencias añadidas ni cambios en `package.json`.

### Pendientes

- E-010 (estilo conservado) y E-012 (`pnpm build`, `pnpm lint`, `pnpm test:workflow`) corresponden a la etapa `verification`.
- El estado de `implementation-test` se registra en `workflow.json` como `done` (etapa sin puerta de aprobación).

## Implementación de producción (`implementation-plan`)

**Etapa**: `implementation-plan` (producción tras las pruebas; sin puerta de aprobación).
**Perfil**: `balanced` (SaruFlow global).
**Modelo**: `opencode-go/deepseek-v4.1-flash#high` (primario).
**Skill**: `implementation-work`.

### Verificación contra `plan.md` y `tasks.md`

- **T-001 (`src/content/site.ts`)**: cumple. `ProductItem` sin `status`; `SiteContent.products` con `subtitle`; ES/EN con `title: 'Mafi'`, `subtitle: 'Multi-Agent Financial Intelligence'`, intros literales y 3 planes (`Prueba inicial`/`Free trial`, `Estándar`/`Standard`, `Empresarial`/`Business`), precios `0 USD`, `100 USD`, `Contactar`/`Contact us`, features y descripciones idénticas a `plan.md`.
- **T-002 (`src/features/home/components/Products.tsx`)**: cumple. Subtítulo renderizado una vez dentro de `.headingRow` junto al `h2` con `id="products-title"`; sin `styles.status`, `product.status`, "Activo"/"Active"; `aria-labelledby` conservado; sin cambios de CSS.
- **T-003 (verificación)**: comandos ejecutados en esta etapa (abajo). Solo `src/content/site.ts` y `src/features/home/components/Products.tsx` modificados en `src/`; ningún `.css`, `LoginModal` ni `package.json` tocado.

### Comandos y resultados reales (etapa `implementation-plan`)

| Comando | Código de salida | Resultado |
|---------|------------------|-----------|
| `node --test tests/content.test.mjs tests/products.test.mjs` | `0` | 12 tests / 12 pass / 0 fail (163.2 ms) |
| `pnpm build` (`tsc -b && vite build`) | `0` | 35 módulos transformados, `dist/` generado sin errores |
| `pnpm lint` (`eslint .`) | `0` | sin errores |
| `git diff --name-only -- '*.css' 'src/components/LoginModal' package.json` | `0` | sin coincidencias (nada tocado fuera de alcance) |

### Estado

- `implementation-plan` se registra como `done` (etapa auxiliar sin puerta).
- Sin commit, push, PR ni merge; sin aprobaciones modificadas.

## Desviaciones y pendientes

- `tasks.md` no tiene columna de estado por tarea y forma parte de los artefactos aprobados del plan; no se editó para no invalidar la aprobación de `plan`. El estado de avance se documenta en este archivo.
- `pnpm test:workflow` no ejecuta en este entorno por el problema de invocación de `node --test` descrito arriba (preexistente).
- Verificación manual de interfaz/SEO y registro de evidencia: corresponde a la etapa `verification`.
- Sin commit, push, PR ni merge.
