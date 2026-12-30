# Design test — Escenarios y plan de pruebas (historia 003)

**Historia**: `003-mafi-planes-precios`
**Perfil**: `balanced` (SaruFlow global, 13 etapas)
**Etapa**: `design-test`
**Modelo**: `opencode-go/glm-5.3#high` (primario) / `opencode-go/deepseek-v4-pro#high` (fallback)
**Artefacto**: este archivo (`specs/003-mafi-planes-precios/design-test.md`)

---

## 1. Objetivo

Definir los escenarios de prueba reales derivados de `acceptance.md` (AC-001..AC-010 y Q-001..Q-004) y el plan de pruebas para las etapas `implementation-test` e `implementation-plan`.

---

## 2. Escenarios (criterio de aceptación citado + resultado esperado)

Cada escenario se prueba en ES y EN salvo indicación.

### E-001 — Título de la sección (AC-001)
- **Dado** ``siteContent.ES.products`` y ``siteContent.EN.products``
- **Entonces** `title === "Mafi"` en ambos idiomas.

### E-002 — Subtítulo de la sección (AC-002)
- **Dado** ``siteContent[lang].products``
- **Entonces** `subtitle === "Multi-Agent Financial Intelligence"` en ES y EN; la propiedad existe en el tipo `SiteContent.products`.

### E-003 — Intro de la sección (AC-003)
- **Entonces** `intro` ES === `"Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido."`
- **Y** `intro` EN === `"Document scanning and analysis plans for teams that need to move forward without the noise."`

### E-004 — Sin estado/badge en ningún plan (AC-004)
- **Entonces** ningún ítem de `products.items` (ES ni EN) tiene la propiedad `status`.
- **Y** `src/features/home/components/Products.tsx` no contiene `product.status` ni `styles.status` ni el texto `Activo`/`Active`.
- **Y** `ProductItem` ya no declara `status`.

### E-005 — Precios en dólares estadounidenses (AC-005)
- **Entonces** ningún `price` ni `description`/`features` contiene `€`, `euro` ni `/año` ni `/year`.
- **Y** los precios con importe contienen `USD`.

### E-006 — Plan "Prueba inicial" (AC-006)
- ES: `name === "Prueba inicial"`, `tagline === "Hasta 25 lecturas"`, `description === "Conoce nuestro producto, orientado a contadores"`, `price === "0 USD"`, `features === ["Un cliente", "Una declaración", "25 documentos máximo"]`.
- EN: `name === "Free trial"`, `tagline === "Up to 25 readings"`, `description === "Get to know our product, oriented to accountants"`, `price === "0 USD"`, `features === ["One client", "One statement", "Maximum 25 documents"]`.
- No contiene `"25 lecturas al año"` ni `"25 readings per year"`.
- Sin `status`.

### E-007 — Plan "Estándar" (AC-007)
- ES: `name === "Estándar"`, `tagline === "Hasta 1K lecturas"`, `description === "Trabaja en equipo para organizar múltiples clientes"`, `price === "100 USD"`, `features === ["Dos usuarios simultáneamente", "Guarda los documentos"]`.
- EN: `name === "Standard"`, `tagline === "Up to 1K readings"`, `description === "Work as a team to organize multiple clients"`, `price === "100 USD"`, `features === ["Two simultaneous users", "Save documents"]`.
- Sin `status`.

### E-008 — Plan "Empresarial" / "Business" (AC-008)
- ES: `name === "Empresarial"`, `tagline === "+ 10K lecturas"`, `description === "Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes"`, `price === "Contactar"`, `features === ["Sin límite de usuarios", "Trabaja con múltiples empresas y conglomerados"]`.
- EN: `name === "Business"`, `tagline === "+ 10K readings"`, `description === "Grow the team, add conglomerates and multiple clients"`, `price === "Contact us"`, `features === ["Unlimited users", "Work with multiple companies and conglomerates"]`.
- Sin `status`.

### E-009 — Sincronización ES/EN (AC-009)
- **Entonces** `ES.products.items.length === 3` y `EN.products.items.length === 3`.
- **Y** para cada ítem, las claves de ES y EN son iguales y las longitudes de `features` coinciden.

### E-010 — Estilo conservado (AC-010)
- **Entonces** `src/styles/themes.css` y `src/features/home/components/Products.module.css` no aparecen modificados en `git diff -- src/`.
- (Verificación manual; no automatizable sin snapshot.)

### E-011 — Renderizado del subtítulo (diseño)
- **Entonces** `Products.tsx` renderiza `content.subtitle`.
- (Verificación estática de texto sobre `Products.tsx`.)

### E-012 — Calidad (Q-001, Q-002, Q-003)
- `pnpm build` sale 0.
- `pnpm lint` sale 0.
- `pnpm test:workflow` sale 0 (si los scripts del flujo están presentes tras restaurar la infraestructura).

---

## 3. Plan de pruebas

### Archivos y casos (se escriben primero en `implementation-test`)

**`tests/content.test.mjs`** (Node built-in test runner, `node:test` + `node:assert/strict`):
- Importa `siteContent` desde `../src/content/site.ts` (Node 24 ejecuta TypeScript con type stripping).
- Casos (uno por escenario):
  1. `E-001`: título "Mafi" ES/EN.
  2. `E-002`: subtítulo en ES/EN.
  3. `E-003`: intros ES/EN.
  4. `E-004`: `status` ausente en todos los items (ES/EN).
  5. `E-005`: sin `€`/`euro`/`/año`/`/year` en precios; importe con `USD`.
  6. `E-006`: plan Prueba inicial exacto ES/EN; sin "25 lecturas al año"/"25 readings per year".
  7. `E-007`: plan Estándar exacto ES/EN.
  8. `E-008`: plan Empresarial/Business exacto ES/EN.
  9. `E-009`: sincronización de claves y longitudes ES/EN.
- `tests/products.test.mjs`:
  10. `E-004`/`E-011`: lee `src/features/home/components/Products.tsx` y afirma que no contiene `styles.status`, `product.status`, "Activo" ni "Active"; y que contiene `content.subtitle`.

### Orden (rojo → verde)

1. Primero los casos de contenido (E-001..E-009) que deben fallar antes del cambio (o fallarían si se revirtiera la producción).
2. Después `tests/products.test.mjs` (E-004/E-011).
3. Ejecutar: `node --test tests/content.test.mjs tests/products.test.mjs`.
4. Opcional: añadir script `test:content` en `package.json`.

### Comandos

```bash
node --test tests/content.test.mjs tests/products.test.mjs
pnpm build
pnpm lint
```

### Nota TDD

La producción (`src/content/site.ts`, `src/features/home/components/Products.tsx`) ya fue implementada en la etapa `implementation` v1 (previa a la migración a 13 etapas). En `implementation-test` se escribirán y ejecutarán las pruebas derivadas de este documento; se documentará en `implementation.md` que el estado "rojo" no es reproducible retroactivamente porque la producción ya existe, y se validará que las pruebas fallan si se revierte temporalmente (verificación opcional) o al menos que pasan con la producción actual.

---

## 4. Criterios de aceptación de la etapa `design-test`

- `design-test.md` existe con escenarios citando AC y resultados esperados, y plan de pruebas con archivos y comandos.
- Cubre AC-001..AC-010 y Q-001..Q-003.
