# Feature Specification: Mafi planes y precios (actualización de sección de productos SaaS)

**Feature Branch**: `sauleruizm/feat/mafi-planes-precios`

**Created**: 2026-12-30T06:16:27.055Z

**Status**: Draft

**Profile**: economy (OpenCode Go, modelos gratuitos)

**Input**: Prompt del usuario: actualizar la sección de productos SaaS "Mafi" del portfolio (título, intro, planes, precios en USD, eliminar estados/badges, sincronizar ES/EN, mantener estilo actual, generar diseño previo navegable).

---

## Contexto

- Repositorio: `/home/sauleruizm/sauleruizm/proyectos/sauleruizm` (React + Vite + TypeScript, pnpm).
- Stack: React/Vite (NO Next.js). No aplicar `vercel-react-best-practices` (AGENTS.md lo prohíbe sin justificación).
- Página pública/indexable: SEO es gate manual (no hay scanner configurado).
- Rama git: `sauleruizm/feat/mafi-planes-precios` (desde `origin/main`), árbol limpio.
- Historia previa `002-mafi-plans` ya completa (approved en todas las puertas, commit local 74a6834). Esta historia `003-mafi-planes-precios` es una nueva iteración sobre la sección de productos.

---

## Alcance

Se modifica únicamente el contenido de la sección productos en `src/content/site.ts` (ambos idiomas, `ES` y `EN`, sincronizados) y su renderizado en `src/features/home/components/Products.tsx`. No se toca el CSS ni el diseño visual (se conserva el estilo actual: CSS Modules, tokens en `src/styles/themes.css`, acento esmeralda `#10B981`). La etapa `design` decidirá el tratamiento visual del nuevo subtítulo y la eliminación del badge de estado.

No se toca `src/components/LoginModal` (visual-only, sin credenciales). No se añaden endpoints ni formularios que envíen datos.

---

## Cambios de contenido (ES y EN)

### 1. Título y subtítulo de la sección

| Campo | Antes (ES) | Después (ES) | Antes (EN) | Después (EN) |
|-------|-----------|--------------|------------|--------------|
| `products.title` | "Mafi, multi agentic financial" | "Mafi" | "Mafi, multi agentic financial" | "Mafi" |
| `products.subtitle` | — (no existía) | "Multi-Agent Financial Intelligence" | — | "Multi-Agent Financial Intelligence" |

- `products.subtitle` es un campo nuevo a nivel de sección (no por ítem). Se renderiza cerca del título, no reemplaza el tagline de cada card.

### 2. Intro de la sección

| Campo | ES | EN |
|-------|----|----|
| `products.intro` | "Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido." | "Document scanning and analysis plans for teams that need to move forward without the noise." |

### 3. Eliminar estado (badge) de todos los planes

- El campo `ProductItem.status` deja de ser obligatorio.
- `Products.tsx` deja de renderizar el `<span className={styles.status}>{product.status}</span>`.
- Ningún card muestra "Activo"/"Active".

### 4. Precios en dólares estadounidenses (USD)

Todos los precios pasan de euros (`€`) a dólares (`USD`).

### 5. Plan "Gratuito" → "Prueba inicial"

| Campo | ES | EN |
|-------|----|----|
| `name` | "Prueba inicial" | "Free trial" |
| `tagline` | "Hasta 25 lecturas" | "Up to 25 readings" |
| `description` | "Conoce nuestro producto, orientado a contadores" | "Get to know our product, oriented to accountants" |
| `price` | "0 USD" | "0 USD" |
| `features` | ["Un cliente", "Una declaración", "25 documentos máximo"] | ["One client", "One statement", "Maximum 25 documents"] |
| `status` | eliminado | eliminado |

Se elimina "25 lecturas al año" / "25 readings per year" (ya no está en tagline ni en features).

### 6. Plan "Estándar"

| Campo | ES | EN |
|-------|----|----|
| `name` | "Estándar" | "Standard" |
| `tagline` | "Hasta 1K lecturas" | "Up to 1K readings" |
| `description` | "Trabaja en equipo para organizar múltiples clientes" | "Work as a team to organize multiple clients" |
| `price` | "100 USD" | "100 USD" |
| `features` | ["Dos usuarios simultáneamente", "Guarda los documentos"] | ["Two simultaneous users", "Save documents"] |
| `status` | eliminado | eliminado |

### 7. Plan "Empresarial" / "Business"

| Campo | ES | EN |
|-------|----|----|
| `name` | "Empresarial" | "Business" |
| `tagline` (verde/acento) | "+ 10K lecturas" | "+ 10K readings" |
| `description` | "Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes" | "Grow the team, add conglomerates and multiple clients" |
| `price` | "Contactar" (importe en blanco) | "Contact us" (no amount) |
| `features` | ["Sin límite de usuarios", "Trabaja con múltiples empresas y conglomerados"] | ["Unlimited users", "Work with multiple companies and conglomerates"] |
| `status` | eliminado | eliminado |

### 8. Estilo

- Mantener el estilo actual (CSS, tokens, paleta esmeralda `#10B981`). No tocar `src/styles/themes.css` ni `.module.css` de Products en esta etapa.
- La etapa `design` definirá el tratamiento visual del `subtitle` de sección y cómo eliminar el badge sin dejar huecos visuales.

---

## Fuera de alcance

- Cambios de CSS/paleta/diseño visual (etapa `design`).
- Funcionalidad de autenticación real (LoginModal sigue visual-only).
- Endpoints, formularios de envío, pagos reales.
- Próximos commits/PR (etapas `commit`/`pr`).

---

## Requisitos funcionales

- **FR-001**: La sección productos muestra el título "Mafi" (ES y EN).
- **FR-002**: La sección productos muestra el subtítulo "Multi-Agent Financial Intelligence" (ES y EN).
- **FR-003**: El intro es "Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido." (ES) y su traducción EN.
- **FR-004**: Ningún plan muestra un badge/estado ("Activo"/"Active" ni equivalente).
- **FR-005**: Todos los precios están en USD (dólares estadounidenses).
- **FR-006**: El primer plan se llama "Prueba inicial" / "Free trial", tagline "Hasta 25 lecturas" / "Up to 25 readings", price "0 USD" / "0 USD", features ["Un cliente","Una declaración","25 documentos máximo"] / ["One client","One statement","Maximum 25 documents"].
- **FR-007**: El plan "Estándar" / "Standard" tiene tagline "Hasta 1K lecturas" / "Up to 1K lecturas", description "Trabaja en equipo para organizar múltiples clientes" / "Work as a team to organize multiple clients", features ["Dos usuarios simultáneamente","Guarda los documentos"] / ["Two simultaneous users","Save documents"].
- **FR-008**: El plan "Empresarial" / "Business" tiene tagline verde "+ 10K lecturas" / "+ 10K readings", description "Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes" / "Grow the team, add conglomerates and multiple clients", price "Contactar" / "Contact us" sin importe, features ["Sin límite de usuarios","Trabaja con múltiples empresas y conglomerados"] / ["Unlimited users","Work with multiple companies and conglomerates"].
- **FR-009**: El copy ES y EN se mantiene sincronizado (mismo número de planes, mismos campos, misma semántica).

---

## Criterios de aceptación (verificables)

Véase `acceptance.md`.

---

## Notas de diseño previo

- La etapa `design` producirá `design/design.md` y un prototipo navegable que muestre los cambios (título, subtítulo, tres cards sin badge, precios USD, taglines nuevas).
- No se modifica el CSS en esta etapa; el diseño previo se basa en el estilo actual.