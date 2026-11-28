# Criterios de aceptación — Registro Vial: enlace desde proyectos

**Historia:** 001-registro-vial-home-link

Los criterios son verificables sin leer el código de implementación: se comprueban sobre el sitio renderizado en español e inglés y con `pnpm build` / `pnpm lint`.

## Criterios principales (dado / cuando / entonces)

### AC-01 — Sustitución de la tarjeta

- **Dado** que el sitio está en español, **cuando** se observa la primera tarjeta de Proyectos, **entonces** muestra:
  - nombre "Registro Vial"
  - categoría "Registro de accidentes"
  - descripción "Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado."
  - estado "En desarrollo"
- **Dado** que el sitio está en inglés, **cuando** se observa la primera tarjeta de Proyectos, **entonces** muestra:
  - nombre "Registro Vial"
  - categoría "Accident reporting"
  - descripción "Capture location, parties, vehicles and evidence from a traffic accident in a guided flow."
  - estado "In progress"
- **Dado** cualquier idioma, **cuando** se observa la tarjeta de Registro Vial, **entonces** "Orbit Notes" ya no aparece en la sección Proyectos.

### AC-02 — Sin tags

- **Dado** el sitio en español o inglés, **cuando** se observa la tarjeta de Registro Vial, **entonces** no muestra ningún tag (ni React, TypeScript, PWA ni ningún otro) y no queda una lista vacía visible.

### AC-03 — CTA no interactivo sin URL

- **Dado** que el contenido de Registro Vial no define `href`, **cuando** se observa el CTA de la tarjeta, **entonces** muestra "Próximamente" (ES) / "Coming soon" (EN).
- **Dado** que no hay `href`, **cuando** el usuario interactúa con el CTA (ratón o teclado), **entonces** no ocurre navegación, no recibe foco y no es un enlace ni un botón deshabilitado.

### AC-04 — CTA se activa como enlace externo seguro

- **Dado** que el contenido de Registro Vial define un `href` https válido, **cuando** se renderiza el CTA, **entonces** es un enlace accesible con texto descriptivo.
- **Dado** el enlace activo, **cuando** se inspecciona, **entonces** abre en pestaña nueva (`target="_blank"`) y usa `rel="noopener noreferrer"`.
- **Dado** el enlace activo, **cuando** se navega con teclado, **entonces** es enfocable y muestra un foco visible.

### AC-05 — Las otras tarjetas y el layout no cambian

- **Dado** el sitio en español o inglés, **cuando** se observan las tarjetas 02 (Pulseboard) y 03 (Shipyard), **entonces** conservan nombre, categoría, descripción, tags y estado actuales y no muestran CTA.
- **Dado** el cambio aplicado, **cuando** se prueba en los breakpoints existentes (3 columnas → 2 columnas → 1 columna), **entonces** la grilla y las tarjetas se comportan igual que antes, sin desbordes.

### AC-06 — Verificación de build y lint

- **Dado** el código con el cambio aplicado, **cuando** se ejecuta `pnpm build`, **entonces** finaliza sin errores.
- **Dado** el código con el cambio aplicado, **cuando** se ejecuta `pnpm lint`, **entonces** finaliza sin errores (incluida la regla del compilador de React).

## Casos límite

- **`href` vacío (`''`)**: debe tratarse como ausente → el CTA permanece no interactivo ("Próximamente" / "Coming soon").
- **`href` no https** (p. ej. `javascript:`, `mailto:` o relativo): no se considera enlace externo seguro; no debe activarse como enlace de pestaña nueva.
- **CTA omitido en el contenido**: la tarjeta no renderiza CTA alguno (sin espacio reservado ni contenedor vacío).
- **Cambio de idioma en caliente (ES ↔ EN)**: nombre, categoría, descripción, estado y CTA cambian al idioma activo; ningún texto queda en el idioma anterior.
- **Solo la primera tarjeta define CTA**: las demás tarjetas no heredan ni muestran el CTA de Registro Vial.
- **Sin tags pero con CTA**: la ausencia de tags no desplaza ni rompe la posición del CTA dentro de la tarjeta.

## Datos de ejemplo (contenido esperado)

### Español

```jsonc
{
  "name": "Registro Vial",
  "category": "Registro de accidentes",
  "description": "Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado.",
  "tags": [],
  "status": "En desarrollo",
  "cta": { "label": "Próximamente" }
}
```

### Inglés

```jsonc
{
  "name": "Registro Vial",
  "category": "Accident reporting",
  "description": "Capture location, parties, vehicles and evidence from a traffic accident in a guided flow.",
  "tags": [],
  "status": "In progress",
  "cta": { "label": "Coming soon" }
}
```

> Los ejemplos anteriores describen el contenido esperado, no el tipo de dato exacto ni la implementación. El `href` queda omitido hasta que la app se publique.

## Criterios SEO (verificables, sin prometer rankings)

- La tarjeta no afirma que la app está publicada ni le atribuye un stack no confirmado.
- No existen enlaces vacíos ni `href="#"` en el DOM del CTA cuando no hay URL.
- Si hay `href`, es https y el enlace incluye `rel="noopener noreferrer"` y `target="_blank"`.
- El contenido visible de la tarjeta está traducido por completo en cada idioma.

Estas comprobaciones son estructurales y manuales; no constituyen una auditoría SEO ni garantizan resultados de indexación o posicionamiento.
