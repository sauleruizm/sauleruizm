# Plan técnico — Mafi planes y precios (historia 003)

**Historia**: `003-mafi-planes-precios`
**Perfil**: `economy`
**Modelo planner**: `opencode/deepseek-v4.1-flash-free` (gratuito, coste $0)
**Etapa**: `plan` (pendiente de aprobación)

Artefactos obligatorios de esta etapa: `plan.md`, `tasks.md`, `models.md`.

---

## 1. Resumen

Actualizar la sección de productos SaaS "Mafi" del portfolio: nuevo título "Mafi" con subtítulo "Multi-Agent Financial Intelligence", nuevo intro, tres planes sin badge de estado, precios en dólares estadounidenses (USD), y copy sincronizado ES/EN. Se conserva el estilo actual (sin tocar CSS).

---

## 2. Stack y entorno

- React + Vite + TypeScript
- Gestor de paquetes: `pnpm` (tiene `pnpm-lock.yaml`)
- Build: `tsc -b` + Vite (`pnpm build`)
- Lint: `pnpm lint` (incluye React Compiler rule como error)
- Tests del flujo: `pnpm test:workflow`
- Calidad: `node scripts/quality.mjs` (build, lint y auditoría de dependencias configurados; el resto `not-configured`)

No se añaden dependencias nuevas.

---

## 3. Archivos a modificar

Solo edición de contenido (no implementación de funcionalidad nueva):

| Archivo | Qué se modifica |
|---------|-----------------|
| `src/content/site.ts` | `products.title` → "Mafi"; nuevo `products.subtitle` → "Multi-Agent Financial Intelligence"; `products.intro` ES/EN; 3 planes (`items`) con nuevos `name`, `tagline`, `description`, `price` (USD), `features`; eliminar `status` de todos; sincronizar ES y EN |
| `src/features/home/components/Products.tsx` | Eliminar el renderizado de `<span className={styles.status}>` (badge "Activo"/"Active") |

No se toca:
- `src/styles/themes.css` (estilo actual conservado)
- `src/features/home/components/Products.module.css` (sin cambios de CSS)
- `src/components/LoginModal/` (visual-only, sin credenciales)
- Ningún endpoint ni formulario de envío

---

## 4. Cambios de contenido (ES y EN)

### products.title / products.subtitle / products.intro
- `title`: "Mafi" (ambos idiomas)
- `subtitle` (nuevo): "Multi-Agent Financial Intelligence" (ambos idiomas)
- `intro` ES: "Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido."
- `intro` EN: "Document scanning and analysis plans for teams that need to move forward without the noise."

### Plan 1 — "Prueba inicial" (antes Gratuito)
| Campo | ES | EN |
|-------|----|----|
| name | Prueba inicial | Free trial |
| tagline | Hasta 25 lecturas | Up to 25 readings |
| description | Conoce nuestro producto, orientado a contadores | Get to know our product, oriented to accountants |
| price | 0 USD | 0 USD |
| features | Un cliente / Una declaración / 25 documentos máximo | One client / One statement / Maximum 25 documents |
| status | eliminado | eliminado |

### Plan 2 — "Estándar"
| Campo | ES | EN |
|-------|----|----|
| name | Estándar | Standard |
| tagline | Hasta 1K lecturas | Up to 1K readings |
| description | Trabaja en equipo para organizar múltiples clientes | Work as a team to organize multiple clients |
| price | 100 USD | 100 USD |
| features | Dos usuarios simultáneamente / Guarda los documentos | Two simultaneous users / Save documents |
| status | eliminado | eliminado |

### Plan 3 — "Empresarial" / "Business"
| Campo | ES | EN |
|-------|----|----|
| name | Empresarial | Business |
| tagline (verde/acento) | + 10K lecturas | + 10K readings |
| description | Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes | Grow the team, add conglomerates and multiple clients |
| price | Contactar (sin importe) | Contact us (no amount) |
| features | Sin límite de usuarios / Trabaja con múltiples empresas y conglomerados | Unlimited users / Work with multiple companies and conglomerates |
| status | eliminado | eliminado |

---

## 5. Tareas (ver detalle en tasks.md)

1. `site.ts`: actualizar título, subtítulo, intro, 3 planes, precios USD, eliminar status, sincronizar ES/EN.
2. `Products.tsx`: eliminar renderizado del badge `.status`.
3. Verificación: `pnpm build`, `pnpm lint`, `pnpm test:workflow`.

---

## 6. Estimación de coste

- Modelo planner: `opencode/deepseek-v4.1-flash-free` (gratuito) → $0
- Modelo implementer: `opencode/deepseek-v4.1-flash-free` (gratuito) → $0
- Coste total estimado: **$0**
- No hay fallback a modelos de pago (perfil economy).

---

## 7. Riesgos y notas

- El diseño previo (etapa `design`) no modifica CSS; si en la implementación surge la necesidad de un ajuste visual mínimo para el subtítulo o la eliminación del badge, se debe consultar antes de tocar CSS.
- SEO es gate manual (no hay scanner configurado); la página es pública/indexable.
- Los precios "Contactar" son solo texto, sin funcionalidad de pago real.
