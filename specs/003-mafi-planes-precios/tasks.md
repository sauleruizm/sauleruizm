# Tareas — Mafi planes y precios (historia 003)

**Historia**: `003-mafi-planes-precios`
**Perfil**: `economy`
**Plan**: `specs/003-mafi-planes-precios/plan.md`
**Modelo de implementación (economy)**: `opencode/deepseek-v4.1-flash-free#high` (gratuito, $0)

Leyenda: cada tarea esboza archivos, dependencias, criterios de aceptación del `acceptance.md` y si es paralelizable.

---

## Tarea 1 — Actualizar el contenido de productos en `src/content/site.ts` (ES y EN)

- **Agente sugerido**: `economy-implementer` (`opencode/deepseek-v4.1-flash-free#high`).
- **Depende de**: aprobación de `plan`.
- **Paralelizable**: No (Tarea 2 y 3 dependen de esta).
- **Archivo**: `src/content/site.ts` (único archivo de la tarea).
- **Requisitos**: FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, FR-008, FR-009.
- **Criterios de aceptación**: AC-001, AC-002, AC-003, AC-004 (parte de tipos/datos), AC-005, AC-006, AC-007, AC-008, AC-009.

### Pasos concretos

1. En la interfaz `ProductItem` (línea ~13), eliminar `status: string;`. Mantener `name`, `tagline`, `description`, `price`, `features`, `featured?`.
2. En la interfaz `SiteContent.products` (línea ~76), añadir `subtitle: string;` después de `title`.
3. En el bloque ES (`siteContent.es.products`, líneas ~151-186):
   - `title: 'Mafi'`
   - añadir `subtitle: 'Multi-Agent Financial Intelligence'`
   - `intro: 'Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido.'` (texto literal aprobado, sin tilde en "analisis")
   - `items`: sustituir los 3 objetos por los valores de `plan.md` §3.2 (Prueba inicial / Estándar / Empresarial), precios `0 USD`, `100 USD`, `Contactar`, sin `status`.
4. En el bloque EN (`siteContent.en.products`, líneas ~282-317):
   - `title: 'Mafi'`
   - añadir `subtitle: 'Multi-Agent Financial Intelligence'`
   - `intro: 'Document scanning and analysis plans for teams that need to move forward without the noise.'`
   - `items`: sustituir los 3 objetos por los valores de `plan.md` §3.3 (Free trial / Standard / Business), precios `0 USD`, `100 USD`, `Contact us`, sin `status`.
5. No cambiar `eyebrow`, `cta`, ni el resto de `siteContent`. No reformatear el archivo más allá del bloque `products`.

### Criterio de aceptación verificable

- `grep -n "status" src/content/site.ts` no muestra `status:` en `ProductItem` ni en ítems de `products`.
- `grep -n "€\|euro\|/año\|/year" src/content/site.ts` no muestra coincidencias en precios de productos.
- Ambos bloques ES y EN contienen 3 ítems con las mismas claves y sin `status`.
- `subtitle` presente en ES y EN con valor exacto `'Multi-Agent Financial Intelligence'`.
- `title` ES/EN = `'Mafi'`; intros exactas según AC-003.
- Todos los strings de AC-006, AC-007, AC-008 coinciden carácter a carácter.

---

## Tarea 2 — Actualizar el renderizado de `src/features/home/components/Products.tsx`

- **Agente sugerido**: `economy-implementer` (`opencode/deepseek-v4.1-flash-free#high`).
- **Depende de**: Tarea 1 (necesita `content.subtitle` y `ProductItem` sin `status` para tipar).
- **Paralelizable**: No respecto a Tarea 1 (mismos requisitos de tipos); puede hacerse inmediatamente después. No hay solapamiento con la Tarea 3.
- **Archivo**: `src/features/home/components/Products.tsx` (único archivo de la tarea).
- **Requisitos**: FR-002, FR-004.
- **Criterios de aceptación**: AC-002 (renderizado cerca del título), AC-004 (sin `<span className={styles.status}>`), AC-010 (sin tocar CSS).

### Pasos concretos

1. En `.headingRow`, envolver el `h2` y el nuevo subtítulo en un `<div>`:
   ```tsx
   <div>
     <h2 className={styles.title} id="products-title">
       {content.title}
     </h2>
     <p className={styles.eyebrow}>{content.subtitle}</p>
   </div>
   <p className={styles.intro}>{content.intro}</p>
   ```
   Mantener `id="products-title"` y `aria-labelledby="products-title"`.
2. En cada `article`, eliminar `<span className={styles.status}>{product.status}</span>`. Mantener `div.cardTop` con solo el `h3.name`.
3. No cambiar `styles.tagline`, `styles.description`, `styles.price`, `styles.features`, `styles.cta`, ni el SVG.
4. No modificar `Products.module.css` ni `src/styles/themes.css`.

### Criterio de aceptación verificable

- `grep -n "status" src/features/home/components/Products.tsx` no devuelve coincidencias.
- `content.subtitle` se renderiza una vez en la sección, dentro de `.header`/`.headingRow` (no por card).
- `git diff --name-only` no incluye ningún `.css`.
- El componente compila con `content.items` sin `status` (lo valida `pnpm build` en Tarea 3).

---

## Tarea 3 — Verificación automatizada y manual (calidad, interfaz y SEO)

- **Agente sugerido**: `economy-verifier` (`opencode/mimo-v2.6-flash-free`) o, si se ejecuta en la misma pasada de implementación, el `economy-implementer`; en etapa `verification` prevalece el verifier del perfil.
- **Depende de**: Tarea 1 y Tarea 2 completadas.
- **Paralelizable**: No (consolida la evidencia final).
- **Archivos**: ninguno de `src/`; escribe evidencia en `specs/003-mafi-planes-precios/implementation.md`/`verification.md` en sus etapas.
- **Requisitos**: Q-001, Q-002, Q-003, Q-004; AC-001 a AC-010.

### Pasos concretos

1. Ejecutar y capturar salida:
   - `pnpm build` → debe salir 0 (Q-001).
   - `pnpm lint` → debe salir 0 (Q-002).
   - `pnpm test:workflow` → debe salir 0 (Q-003).
2. Inspección de contenido: comprobar AC-001 a AC-009 con `grep`/lectura sobre `site.ts` y `Products.tsx`.
3. Confirmar con `git diff --name-only` que solo se modificaron `src/content/site.ts` y `src/features/home/components/Products.tsx` (fuera de `specs/`).
4. Verificación manual de interfaz con `pnpm dev` (Q-004, design §4):
   - Título "Mafi" + subtítulo "Multi-Agent Financial Intelligence" visibles junto al título.
   - 3 cards sin badge "Activo"/"Active".
   - Precios USD y "Contactar"/"Contact us" correctos.
   - Cambio de idioma ES ↔ EN sin textos sin traducir ni badges.
   - Sin regresiones visuales ni de layout (3/2/1 columnas).
5. Verificación SEO manual (página pública/indexable, sin scanner):
   - `index.html` sin cambios; un solo `h1`; `h2` de sección y `h3` por plan; subtítulo como `<p>`.
   - Sin enlaces nuevos/rotos; CTA sigue a `#contacto`.
   - Moneda consistente en USD en ES/EN.
   - Registrar resultado como revisión manual en `verification.md`; no marcar SEO como "pass automático".
6. No hacer commit (eso corresponde a la etapa `commit` con aprobación explícita).

### Criterio de aceptación verificable

- Los tres comandos terminan con código 0 y su salida queda registrada.
- Checklist de AC-001 a AC-010 y de SEO manual documentado en `verification.md` (etapa posterior) o `implementation.md` (etapa implementación).
- `git diff --name-only` acotado a los dos archivos de `src/`.

---

## Orden y dependencias

```text
plan (aprobación)
  → Tarea 1 (site.ts)
      → Tarea 2 (Products.tsx)
          → Tarea 3 (build + lint + test:workflow + verificación manual/SEO)
              → etapa verification
```

Ninguna tarea es paralelizable: las tres forman una cadena sobre los mismos dos archivos y su verificación consolidada. No hay dos agentes planificados sobre el mismo archivo. No se planifican tareas de CSS, dependencias, endpoints ni autenticación (fuera de alcance).

---

## Mapeo requisitos → tareas

| Requisito / AC | Tarea |
|----------------|-------|
| FR-001 / AC-001 (título "Mafi") | Tarea 1 (+ verificación T3) |
| FR-002 / AC-002 (subtítulo nuevo) | Tarea 1 (dato) + Tarea 2 (render) (+ T3) |
| FR-003 / AC-003 (intro ES/EN) | Tarea 1 |
| FR-004 / AC-004 (sin badge/status) | Tarea 1 (tipos/datos) + Tarea 2 (render) |
| FR-005 / AC-005 (precios USD) | Tarea 1 |
| FR-006 / AC-006 (Prueba inicial) | Tarea 1 |
| FR-007 / AC-007 (Estándar) | Tarea 1 |
| FR-008 / AC-008 (Empresarial/Business) | Tarea 1 |
| FR-009 / AC-009 (sync ES/EN) | Tarea 1 (+ verificación T3) |
| AC-010 (estilo conservado, sin CSS) | Tarea 2 y Tarea 3 (`git diff`) |
| Q-001/Q-002/Q-003 (build/lint/test) | Tarea 3 |
| Q-004 + SEO manual | Tarea 3 |
