# Diseño y prototipo navegable — Mafi planes y precios

**Historia**: `003-mafi-planes-precios`
**Perfil**: `economy`
**Etapa**: `design` (pendiente de aprobación)
**Artefacto obligatorio**: este archivo (`design/design.md`)

---

## 1. Dirección visual

Se conserva el estilo actual sin modificaciones de CSS:
- CSS Modules en `src/features/home/components/Products.module.css`.
- Tokens de diseño en `src/styles/themes.css` (acento esmeralda `#10B981`, `var(--color-accent)`, `var(--color-accent-border)`, `var(--color-accent-light)`, `var(--text-primary)`, `var(--text-secondary)`, `var(--border-color)`, `var(--radius-lg)`).
- No se toca `src/styles/themes.css` ni se añaden nuevos tokens en esta etapa.
- La identidad aprobada por el usuario prevalece sobre los defaults de `frontend-design`: no se introduce look templado ni genérico.

---

## 2. Estructura de la sección productos (sin cambios de layout)

El contenedor `<section id="productos">` y su `.inner` se mantienen. Solo cambia el contenido renderizado:

### Cabecera (`.header`)
- `.eyebrow`: "Productos SaaS" (ES) / "SaaS products" (EN) — sin cambios.
- `.headingRow` (grid 2 columnas):
  - `.title` (`<h2>`): **"Mafi"** (ES y EN).
  - **Nuevo**: subtítulo de sección **"Multi-Agent Financial Intelligence"** (ES y EN), renderizado justo debajo o junto al título, con el mismo color de acento esmeralda (`var(--color-accent)`) y tipografía mono/pequeña para distinguirlo del título principal. No es el tagline de una card.
  - `.intro`: "Planes de escaneo y analisis de documentos, para equipos que necesitan avanzar sin ruido." (ES) / traducción EN — sin cambios de estilo.

### Grid de cards (`.grid`)
- `repeat(3, minmax(0, 1fr))` en desktop; 2 columnas en ≤1000px; 1 columna en ≤760px. Sin cambios de CSS.
- Cada card (`.article`) ya **no** renderiza el `<span className={styles.status}>` (eliminado el badge "Activo"/"Active").

---

## 3. Tratamiento de las 3 cards

Cada card conserva su estructura actual (`.cardTop`, `.name`, `.tagline`, `.description`, `.price`, `.features`, `.cta`). Cambian solo los textos y el precio.

### Card 1 — "Prueba inicial" (antes Gratuito)
| Elemento | ES | EN |
|----------|----|----|
| `.name` | Prueba inicial | Free trial |
| `.tagline` (acento esmeralda) | Hasta 25 lecturas | Up to 25 readings |
| `.description` | Conoce nuestro producto, orientado a contadores | Get to know our product, oriented to accountants |
| `.price` | 0 USD | 0 USD |
| `.features` | Un cliente / Una declaración / 25 documentos máximo | One client / One statement / Maximum 25 documents |
| `.status` | eliminado | eliminado |

### Card 2 — "Estándar"
| Elemento | ES | EN |
|----------|----|----|
| `.name` | Estándar | Standard |
| `.tagline` (acento esmeralda) | Hasta 1K lecturas | Up to 1K readings |
| `.description` | Trabaja en equipo para organizar múltiples clientes | Work as a team to organize multiple clients |
| `.price` | 100 USD | 100 USD |
| `.features` | Dos usuarios simultáneamente / Guarda los documentos | Two simultaneous users / Save documents |
| `.status` | eliminado | eliminado |

### Card 3 — "Empresarial" / "Business"
| Elemento | ES | EN |
|----------|----|----|
| `.name` | Empresarial | Business |
| `.tagline` (acento esmeralda, verde) | + 10K lecturas | + 10K readings |
| `.description` | Aumente el equipo de trabajo, agrega conglomerados y múltiples clientes | Grow the team, add conglomerates and multiple clients |
| `.price` | Contactar | Contact us |
| `.features` | Sin límite de usuarios / Trabaja con múltiples empresas y conglomerados | Unlimited users / Work with multiple companies and conglomerates |
| `.status` | eliminado | eliminado |

---

## 4. Prototipo navegable (diseño previo)

El prototipo navegable se construye sobre la implementación existente de `Products.tsx` + `siteContent[lang].products`, cambiando el idioma con el selector de idioma ya presente en el header (`<LanguageSwitcher>` / `usePreferences`). No se crea una ruta nueva; se navega por la misma página de portfolio en ES y EN.

### Flujo de navegación del prototipo
1. Cargar la página de portfolio (HomePage → Products).
2. Ver la sección productos con título "Mafi" y subtítulo "Multi-Agent Financial Intelligence".
3. Ver las 3 cards sin badge de estado, con precios en USD.
4. Cambiar idioma a ES: verificar que todos los textos aparecen en español (AC-009).
5. Cambiar idioma a EN: verificar que todos los textos aparecen en inglés (AC-009).
6. Confirmar que ningún card muestra "Activo"/"Active" en ninguno de los dos idiomas.

### Representación visual de referencia (ASCII, solo orientativa)

```
┌─────────────────────────────────────────────────────────────┐
│ Productos SaaS                                              │
│                                                             │
│  Mafi                                                       │
│  Multi-Agent Financial Intelligence                         │
│                                                             │
│  Planes de escaneo y analisis de documentos, para equipos   │
│  que necesitan avanzar sin ruido.                           │
│                                                             │
│  ┌─────────┐ ┌──────────┐ ┌──────────────┐                │
│  │Prueba   │ │Estándar  │ │Empresarial   │                │
│  │inicial  │ │          │ │              │                │
│  │Hasta 25 │ │Hasta 1K  │ │+ 10K lecturas│                │
│  │lecturas │ │lecturas  │ │              │                │
│  │         │ │          │ │Aumente el    │                │
│  │Conoce...│ │Trabaja...│ │equipo de...  │                │
│  │         │ │          │ │              │                │
│  │0 USD    │ │100 USD   │ │Contactar     │                │
│  │         │ │          │ │              │                │
│  │✓Un cli… │ │✓Dos usua.│ │✓Sin límite   │                │
│  │✓Una dec.│ │✓Guarda…  │ │de usuarios   │                │
│  │✓25 doc… │ │          │ │✓Múltiples…   │                │
│  │         │ │          │ │              │                │
│  │[Solicitar│ │[Solicitar│ │[Solicitar    │                │
│  │ acceso]  │ │ acceso]  │ │ acceso]      │                │
│  └─────────┘ └──────────┘ └──────────────┘                │
│                                                             │
│  (ES ↔ EN: cambiar idioma para verificar sincronización)   │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Reglas de estilo aplicadas

- **Tipografía**: `.name` usa `var(--font-heading)`; `.tagline` usa `font-weight: 600` con color `var(--color-accent)` (esmeralda). `.subtitle` de sección hereda el color de acento para diferenciarse del `.title`.
- **Espaciado**: sin cambios (`.card` padding 28px, `.gap` del grid 18px).
- **Estados**: se elimina `.status` (badge redondeado). No se sustituye por ningún otro indicador visual.
- **Hover/focus**: se mantienen los estilos actuales de `.card:hover` y `.cta:hover`.
- **Accesibilidad**: las cards siguen usando `<article>` con `key={product.name}`; el CTA mantiene su enlace a `#contacto`. No se añaden interacciones nuevas que rompan la navegación por teclado.

---

## 6. Fuera de alcance del diseño

- Modificación de `src/styles/themes.css` ni de `.module.css` (se decide en implementación si es necesario, pero el spec pide mantener el estilo actual).
- Páginas nuevas, rutas, o componentes fuera de `src/features/home/components/Products.tsx`.
- Funcionalidad de pago real (los precios "Contactar" son solo texto).
- SEO automático (gate manual, no hay scanner configurado).

---

## Criterios de éxito del diseño (para la etapa de verificación)

- `design/design.md` existe y describe la dirección visual, el subtítulo, la eliminación del badge, las 3 cards con nuevos textos/precios USD y el prototipo navegable (cambio ES/EN).
- El prototipo navegable permite verificar la sincronización ES/EN y la ausencia de badges de estado.
- Ningún cambio de CSS se propone en esta etapa; el estilo actual se conserva.

---

Al finalizar la implementación, el diseñador/implementer verificará que el renderizado coincida con este diseño antes de la aprobación de `design`.