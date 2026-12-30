# Criterios de aceptación — Mafi planes y precios (historia 003)

**Historia**: `003-mafi-planes-precios`
**Perfil**: `economy`
**Artefacto aprobado en la puerta `spec`**: este archivo + `spec.md`

---

## Criterios funcionales (uno por cambio)

Cada criterio debe poder verificarse inspeccionando `src/content/site.ts` y `src/features/home/components/Products.tsx` (o renderizando la página en ambos idiomas).

### AC-001 — Título de la sección
- `products.title` ES = "Mafi"
- `products.title` EN = "Mafi"

### AC-002 — Subtítulo de la sección (nuevo campo)
- `products.subtitle` ES = "Multi-Agent Financial Intelligence"
- `products.subtitle` EN = "Multi-Agent Financial Intelligence"
- El subtítulo se renderiza cerca del título (no es el tagline de una card).

### AC-003 — Intro de la sección
- ES: "Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido."
- EN: "Document scanning and analysis plans for teams that need to move forward without the noise."

### AC-004 — Sin estado/badge en ningún plan
- `ProductItem` ya no exige campo `status`.
- Ningún `item` de `products.items` define `status`.
- `Products.tsx` no renderiza el `<span className={styles.status}>`.
- En el DOM renderizado no aparece el texto "Activo" ni "Active" en ninguna card.

### AC-005 — Precios en dólares estadounidenses (USD)
- Ningún precio contiene el símbolo `€` ni la palabra "euro"/"euro/año".
- Los precios con importe usan `USD` (ES/EN), sin sufijo de periodo.

### AC-006 — Plan "Prueba inicial" (antes Gratuito)
- `name` ES = "Prueba inicial", EN = "Free trial".
- `tagline` ES = "Hasta 25 lecturas", EN = "Up to 25 readings".
- `description` ES = "Conoce nuestro producto, orientado a contadores", EN = "Get to know our product, oriented to accountants".
- `price` ES = "0 USD", EN = "0 USD".
- `features` ES = ["Un cliente", "Una declaración", "25 documentos máximo"], EN = ["One client", "One statement", "Maximum 25 documents"].
- No contiene "25 lecturas al año" ni "25 readings per year".
- Sin `status`.

### AC-007 — Plan "Estándar"
- `name` ES = "Estándar", EN = "Standard".
- `tagline` ES = "Hasta 1K lecturas", EN = "Up to 1K readings".
- `description` ES = "Trabaja en equipo para organizar múltiples clientes", EN = "Work as a team to organize multiple clients".
- `price` ES = "100 USD", EN = "100 USD".
- `features` ES = ["Dos usuarios simultáneamente", "Guarda los documentos"], EN = ["Two simultaneous users", "Save documents"].
- Sin `status`.

### AC-008 — Plan "Empresarial" / "Business"
- `name` ES = "Empresarial", EN = "Business".
- `tagline` ES = "+ 10K lecturas", EN = "+ 10K readings" (estilo verde/acento, definido en design).
- `description` ES = "Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes", EN = "Grow the team, add conglomerates and multiple clients".
- `price` ES = "Contactar", EN = "Contact us" (sin importe numérico).
- `features` ES = ["Sin límite de usuarios", "Trabaja con múltiples empresas y conglomerados"], EN = ["Unlimited users", "Work with multiple companies and conglomerates"].
- Sin `status`.

### AC-009 — Sincronización ES/EN
- Ambos idiomas tienen exactamente 3 planes con los mismos nombres de clave (`name`, `tagline`, `description`, `price`, `features`).
- Misma semántica y orden de características en ES y EN.

### AC-010 — Estilo conservado
- No se modifican `src/styles/themes.css` ni los `.module.css` de `Products` en esta etapa.
- La paleta esmeralda `#10B981` y los tokens de diseño se mantienen.

---

## Criterios de calidad (puertas posteriores)

- **Q-001**: `pnpm build` pasa (TypeScript + Vite).
- **Q-002**: `pnpm lint` pasa (incluye React Compiler rule).
- **Q-003**: `pnpm test:workflow` pasa.
- **Q-004**: Diseño previo navegable generado en la etapa `design` que muestre los cambios (título, subtítulo, tres cards sin badge, precios USD, taglines nuevas).

---

## Rechazo / cambios solicitados

Si algún criterio no se cumple, la etapa `spec` queda en `changes-requested` y el agente revisa `spec.md` y `acceptance.md` antes de volver a someter a aprobación.