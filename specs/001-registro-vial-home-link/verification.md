# Verificación de calidad

- Fecha: 2026-11-16T07:34:08.899Z
- Historia: 001-registro-vial-home-link
- Configuración: /home/sauleruizm/sauleruizm/proyectos/sauleruizm/quality.config.json
- Resultado global: FAIL

| Puerta | Estado | Comando | Código | Duración |
| --- | --- | --- | --- | --- |
| build | passed | `pnpm build` | 0 | 2832 ms |
| lint | passed | `pnpm lint` | 0 | 3010 ms |
| unit | not-configured | — | — | 0 ms |
| browser | not-configured | — | — | 0 ms |
| visual | not-configured | — | — | 0 ms |
| accessibility | not-configured | — | — | 0 ms |
| seo | not-configured | — | — | 0 ms |
| dependencies | failed | `pnpm audit --audit-level=high` | 1 | 1133 ms |
| secrets | not-configured | — | — | 0 ms |

## Salida por puerta

### build

- Estado: **passed**
- Comando: `pnpm build`
- Código de salida: 0

~~~text
vite v8.0.16 building client environment for production...
[2Ktransforming...✓ 37 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.71 kB │ gzip:  0.42 kB
dist/assets/index-DPQyfdQe.css   29.22 kB │ gzip:  5.88 kB
dist/assets/index-CC6IyyCz.js   218.55 kB │ gzip: 68.41 kB

✓ built in 240ms
$ tsc -b && vite build
~~~

### lint

- Estado: **passed**
- Comando: `pnpm lint`
- Código de salida: 0

~~~text
$ eslint .
~~~

### unit

- Estado: **not-configured**

### browser

- Estado: **not-configured**

### visual

- Estado: **not-configured**

### accessibility

- Estado: **not-configured**

### seo

- Estado: **not-configured**

### dependencies

- Estado: **failed**
- Comando: `pnpm audit --audit-level=high`
- Código de salida: 1

~~~text
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ brace-expansion: DoS via exponential-time expansion of │
│                     │ consecutive non-expanding {} groups                    │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ brace-expansion                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=3.0.0 <5.0.7                                         │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=5.0.7                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@eslint/js>eslint>@eslint/config-                    │
│                     │ array>minimatch>brace-expansion                        │
│                     │                                                        │
│                     │ .>@eslint/js>eslint>minimatch>brace-expansion          │
│                     │                                                        │
│                     │ .>eslint>@eslint/config-array>minimatch>brace-         │
│                     │ expansion                                              │
│                     │                                                        │
│                     │ ... Found 39 paths, run `pnpm why brace-expansion` for │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-3jxr-9vmj-r5cp      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ brace-expansion: DoS via unbounded expansion length    │
│                     │ causing an out-of-memory process crash                 │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ brace-expansion                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=4.0.0 <5.0.8                                         │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=5.0.8                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@eslint/js>eslint>@eslint/config-                    │
│                     │ array>minimatch>brace-expansion                        │
│                     │                                                        │
│                     │ .>@eslint/js>eslint>minimatch>brace-expansion          │
│                     │                                                        │
│                     │ .>eslint>@eslint/config-array>minimatch>brace-         │
│                     │ expansion                                              │
│                     │                                                        │
│                     │ ... Found 39 paths, run `pnpm why brace-expansion` for │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-mh99-v99m-4gvg      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ brace-expansion: DoS via unbounded intermediate        │
│                     │ arrays, bypassing the CVE-2026-14257 mitigation        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ brace-expansion                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=4.0.0 <5.0.9                                         │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=5.0.9                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@eslint/js>eslint>@eslint/config-                    │
│                     │ array>minimatch>brace-expansion                        │
│                     │                                                        │
│                     │ .>@eslint/js>eslint>minimatch>brace-expansion          │
│                     │                                                        │
│                     │ .>eslint>@eslint/config-array>minimatch>brace-         │
│                     │ expansion                                              │
│                     │                                                        │
│                     │ ... Found 39 paths, run `pnpm why brace-expansion` for │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-rgw5-rvv9-x895      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ nanoid: non-secure generators can loop indefinitely    │
│                     │ with negative size                                     │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ nanoid                                                 │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ <3.3.16                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=3.3.16                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@rolldown/plugin-babel>vite>postcss>nanoid           │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-               │
│                     │ babel>vite>postcss>nanoid                              │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>vite>postcss>nanoid             │
│                     │                                                        │
│                     │ ... Found 4 paths, run `pnpm why nanoid` for more      │
│                     │ information                                            │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-28wg-ghj8-5hjv      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ nanoid: custom generators can loop indefinitely when   │
│                     │ size is zero                                           │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ nanoid                                                 │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ <3.3.18                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=3.3.18                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@rolldown/plugin-babel>vite>postcss>nanoid           │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-               │
│                     │ babel>vite>postcss>nanoid                              │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>vite>postcss>nanoid             │
│                     │                                                        │
│                     │ ... Found 4 paths, run `pnpm why nanoid` for more      │
│                     │ information                                            │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-2v37-7h3g-55p8      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ PostCSS: Path Traversal in Previous Source Map         │
│                     │ Auto-Loading (sourceMappingURL) leads to Arbitrary     │
│                     │ .map File Disclosure                                   │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ postcss                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ <=8.5.17                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=8.5.18                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@rolldown/plugin-babel>vite>postcss                  │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-               │
│                     │ babel>vite>postcss                                     │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>vite>postcss                    │
│                     │                                                        │
│                     │ ... Found 4 paths, run `pnpm why postcss` for more     │
│                     │ information                                            │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-r28c-9q8g-f849      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ Browserslist: Unbounded memory growth (no cache        │
│                     │ eviction) via distinct query results, leading to       │
│                     │ eventual OOM                                           │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ browserslist                                           │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ <=4.28.6                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=4.28.7                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@babel/core>@babel/helper-compilation-               │
│                     │ targets>browserslist                                   │
│                     │                                                        │
│                     │ .>@rolldown/plugin-babel>@babel/core>@babel/helper-    │
│                     │ compilation-targets>browserslist                       │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-babel>@babel/  │
│                     │ core>@babel/helper-compilation-targets>browserslist    │
│                     │                                                        │
│                     │ ... Found 8 paths, run `pnpm why browserslist` for     │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-c83g-rgw3-j3cx      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ Browserslist: Uncaught crash / prototype write via     │
│                     │ untrusted browserslist-stats.json custom stats         │
│                     │ (normalizeStats)                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ browserslist                                           │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ <=4.28.6                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=4.28.7                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@babel/core>@babel/helper-compilation-               │
│                     │ targets>browserslist                                   │
│                     │                                                        │
│                     │ .>@rolldown/plugin-babel>@babel/core>@babel/helper-    │
│                     │ compilation-targets>browserslist                       │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-babel>@babel/  │
│                     │ core>@babel/helper-compilation-targets>browserslist    │
│                     │                                                        │
│                     │ ... Found 8 paths, run `pnpm why browserslist` for     │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-73wf-gq98-2v4g      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ brace-expansion: DoS via uncontrolled recursion on     │
│                     │ nested brace groups causing stack exhaustion           │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ brace-expansion                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=4.0.0 <5.0.11                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=5.0.11                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@eslint/js>eslint>@eslint/config-                    │
│                     │ array>minimatch>brace-expansion                        │
│                     │                                                        │
│                     │ .>@eslint/js>eslint>minimatch>brace-expansion          │
│                     │                                                        │
│                     │ .>eslint>@eslint/config-array>minimatch>brace-         │
│                     │ expansion                                              │
│                     │                                                        │
│                     │ ... Found 39 paths, run `pnpm why brace-expansion` for │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-qhr7-859c-m2p7      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ brace-expansion: DoS via uncontrolled recursion in     │
│                     │ parseCommaParts causing stack exhaustion               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ brace-expansion                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=4.0.0 <5.0.10                                        │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=5.0.10                                               │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@eslint/js>eslint>@eslint/config-                    │
│                     │ array>minimatch>brace-expansion                        │
│                     │                                                        │
│                     │ .>@eslint/js>eslint>minimatch>brace-expansion          │
│                     │                                                        │
│                     │ .>eslint>@eslint/config-array>minimatch>brace-         │
│                     │ expansion                                              │
│                     │                                                        │
│                     │ ... Found 39 paths, run `pnpm why brace-expansion` for │
│                     │ more information                                       │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ More info           │ https://github.com/advisories/GHSA-6j4f-fj2g-mc7p      │
└─────────────────────┴────────────────────────────────────────────────────────┘
┌─────────────────────┬────────────────────────────────────────────────────────┐
│ high                │ source-map-js allows event-loop denial of service      │
│                     │ through indexed source-map section offsets             │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Package             │ source-map-js                                          │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Vulnerable versions │ >=1.0.0 <1.2.2                                         │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Patched versions    │ >=1.2.2                                                │
├─────────────────────┼────────────────────────────────────────────────────────┤
│ Paths               │ .>@rolldown/plugin-babel>vite>postcss>source-map-js    │
│                     │                                                        │
│                     │ .>@vitejs/plugin-react>@rolldown/plugin-               │
│                     │ babel>vite>postcss>source-map-js                       │
│                     │                                                   
...[salida truncada]
~~~

### secrets

- Estado: **not-configured**


---

# Verificación manual T5

- **Fecha:** 2026-11-16
- **Etapa:** `verification` (no aprobada)
- **Alcance:** T5 de `tasks.md`; no se modificó código de producción, contenido ni configuración.
- **Método:** aplicación construida servida con `vite preview` en `http://localhost:4173`; revisión manual con Firefox 160 en modo headless vía WebDriver BiDi (no es la puerta `browser` del repositorio). Anchos comprobados: 1440, 1366, 1000, 900, 760 y 375 px. Cambio de idioma ES → EN → ES desde la interfaz. Capturas en `/tmp/opencode/` (fuera del repositorio).
- **Límite:** no hay baseline visual ni scanner de navegador, accesibilidad o SEO. `browser`, `visual`, `accessibility` y `seo` siguen **not-configured**; esta sección es evidencia manual, no una puerta superada.

## Lectura del informe automático

| Puerta | Estado | ¿Requerida? | Lectura |
| --- | --- | --- | --- |
| `build` | passed (código 0) | Sí | `pnpm build` (incluye `tsc -b`) terminó sin errores. |
| `lint` | passed (código 0) | Sí | `pnpm lint` terminó sin errores, incluida la regla del React Compiler. |
| `dependencies` | **failed** (código 1) | No | `pnpm audit --audit-level=high`: 13 vulnerabilidades high, 7 moderate y 1 low en el árbol de herramientas (eslint, vite/postcss, browserslist, nanoid, brace-expansion, source-map-js, zod y otras). No es una puerta requerida, pero **no se oculta ni se declara superada**. |
| `unit` | not-configured | No | Sin comando configurado. |
| `browser` | not-configured | No | Sin comando configurado; la revisión con Firefox fue manual. |
| `visual` | not-configured | No | Sin baseline ni comparación automática. |
| `accessibility` | not-configured | No | Sin escáner; solo comprobaciones manuales puntuales. |
| `seo` | not-configured | No | Sin escáner; solo revisión manual estructural. |
| `secrets` | not-configured | No | Sin comando configurado. |

**Resultado global del script: FAIL**, con código de salida 1, porque `quality.mjs` devuelve error ante cualquier puerta configurada fallida, aunque no sea requerida. Las dos puertas requeridas (`build` y `lint`) pasan. La puerta `dependencies` queda fallida y debe resolverse o aceptarse explícitamente antes de `commit`; no se aprueba aquí.

`package.json` y `pnpm-lock.yaml` no cambiaron en esta historia (`git diff` vacío). El fallo de dependencias es del proyecto y de su árbol de herramientas, no de una dependencia añadida por este cambio.

## AC-01 / SEO-001 / SEO-004 — Contenido ES y EN renderizado

| Campo | ES renderizado | EN renderizado |
| --- | --- | --- |
| Nombre | Registro Vial | Registro Vial |
| Categoría | Registro de accidentes | Accident reporting |
| Descripción | Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado. | Capture location, parties, vehicles and evidence from a traffic accident in a guided flow. |
| Estado | En desarrollo | In progress |
| CTA | Próximamente | Coming soon |

- `"Orbit Notes"` no aparece en `#proyectos` en ninguno de los dos idiomas.
- El cambio ES → EN → ES no dejó restos del otro idioma en la tarjeta; el nombre propio se mantiene igual.
- No se afirma que la aplicación esté publicada ni se le atribuye un stack tecnológico.
- Jerarquía observada en la sección: un `h2` (`Trabajo reciente` / `Recent work`) y un `h3` por tarjeta.

## AC-02 — Sin tags ni lista vacía

- Tarjeta 01 (Registro Vial): `0` elementos `ul`, `0` `li` y `0` listas vacías, en ES y EN.
- Pulseboard: 3 tags en un `ul`, sin lista vacía.
- Shipyard: 3 tags en un `ul`, sin lista vacía.
- En toda la sección no hay ninguna `ul` vacía.

## AC-03 / SEO-002 — CTA no interactivo sin `href`

DOM renderizado de la tarjeta 01, en ES y EN:

- Elemento: `<p>` con clase del módulo `ctaForthcoming`; no es `<a>` ni `<button>`.
- Sin atributo `href`, sin `role`, sin `aria-disabled`.
- `tabIndex` efectivo: `-1`; `focus()` no lo convierte en `document.activeElement` (queda `BODY`).
- `cursor: default`; sin navegación tras `click()` (`location.href` no cambia).
- En `#proyectos` no hay ningún `<a>` cuando el contenido no define `href`: `0` anclas, `0` con `href=""` o `href="#"`, `0` enlaces anidados.

## AC-04 / SEO-003 — Escenario con `href` https seguro

El contenido de producción no define `href`, así que la rama de enlace no se puede ejercitar sin cambiar el contenido. Para comprobarla sin tocar el repositorio se construyó una **copia desechable en `/tmp/opencode/href-scenario`** con `href: "https://example.com/registro-vial"` y etiquetas de prueba. Esa copia no se copió a `src/content/site.ts` ni forma parte del entregable.

Resultado renderizado en la copia desechable, en ES y EN:

- Elemento: `<a>` con `href` https, `target="_blank"` y `rel="noopener noreferrer"`.
- Texto accesible: `Abrir Registro Vial (se abre en una pestaña nueva)` / `Open Registro Vial (opens in a new tab)`.
- `tabIndex: 0`, enfocable, sin anidar otros enlaces; la tarjeta sigue siendo `<article>`.
- Foco visible: `:focus-visible` activo, `outline: 2px solid rgb(16, 185, 129)` con `outline-offset: 3px`; la captura confirma que no lo recorta `overflow: hidden`.
- `min-height: 32px`, color de acento y subrayado.

El helper `isSafeExternalHref` se extrajo del propio `Projects.tsx` y se evaluó sin modificar el archivo:

| Entrada | Seguro |
| --- | --- |
| `undefined`, `''`, `'   '` | No |
| `'javascript:alert(1)'`, `'mailto:a@b.c'` | No |
| `'http://example.com'`, `'ftp://example.com'` | No |
| `'/relative'`, `'example.com'`, `'https://'` | No |
| `'https://example.com/registro-vial'` | Sí |
| `' https://example.com/registro-vial '` (con espacios) | Sí |

Límite: la comprobación con `href` es una réplica en copia desechable, no una prueba automatizada dentro del repositorio. No se añadió ningún test ni dependencia.

## AC-05 — Otras tarjetas y responsive

Tarjetas 02 y 03 renderizadas, sin CTA y con sus tags actuales:

| Tarjeta | ES | EN | Tags |
| --- | --- | --- | --- |
| Pulseboard | Dashboard / Prototipo | Dashboard / Prototype | Next.js, PostgreSQL, Recharts |
| Shipyard | Herramienta CLI / Beta | CLI tool / Beta | Node.js, CLI, GitHub Actions |

`git diff` confirma que solo cambió el primer proyecto y el tipo `ProjectCta`; Pulseboard y Shipyard no se tocaron. El layout medido:

| Ancho | Columnas de la grilla | Desborde horizontal |
| --- | --- | --- |
| 1440 / 1366 px | 3 columnas | No (`scrollWidth` 1428 / 1354) |
| 1000 px | 2 columnas | No (revisión por captura) |
| 900 px | 2 columnas (411 px cada una) | No (`scrollWidth` 888) |
| 760 px | 1 columna | No (revisión por captura) |
| 375 px | 1 columna (331 px) | No (`scrollWidth` 363) |

Las capturas de 1440, 1000, 900, 760 y 375 px se revisaron manualmente; no hay solapamientos ni desbordes visibles. La tercera tarjeta baja a la segunda fila a 2 columnas y las tres se apilan a 1 columna. Esto es revisión visual manual, no una puerta `visual` configurada.

## AC-06 — Build y lint

Ambos pasan según el informe automático (`build` y `lint`, código 0). Es la única parte cubierta por puertas requeridas.

## Revisión SEO manual (sin auditoría)

Comprobaciones estructurales sobre el DOM renderizado:

- **Título y meta description:** cambian por idioma (`saru — Desarrollador de producto` / `saru — Product developer`; descripción ES/EN correspondiente). Hay una sola URL de home y el idioma se cambia en cliente.
- **Encabezados:** un solo `h1` en la página; en `#proyectos`, un `h2` y tres `h3`, sin saltos dentro de la sección.
- **Canonical y hreflang:** no hay `link[rel="canonical"]` ni `link[rel="alternate"][hreflang]` en el DOM renderizado. No se añadieron en esta historia; el cambio de idioma en cliente no genera URLs `/en/`. Es una limitación estructural existente y queda fuera de alcance.
- **Datos estructurados:** `0` bloques `script[type="application/ld+json"]` en el DOM renderizado. No se afirma nada sobre schema inyectado en otros despliegues.
- **Robots y sitemap:** no hay `robots.txt` ni `sitemap` en `public/` ni referencias en el proyecto. No se crearon.
- **Enlaces internos y vacíos:** en `#proyectos` no hay enlaces cuando no hay `href`; no hay `href=""`, `href="#"` ni anclas vacías.
- **Imágenes y fuentes:** la sección no añade imágenes ni fuentes; el diff de CSS solo añade las clases del CTA. No se midieron Core Web Vitals ni se promete mejora de LCP/INP/CLS.
- **Contenido:** el copy es veraz, está completo en ambos idiomas y no atribuye stack ni publicación.

La puerta `seo` sigue **not-configured**. Esta revisión no es una auditoría SEO, no usa Search Console, rastreadores, PageSpeed Insights ni Rich Results Test y no promete indexación ni posicionamiento.

## Accesibilidad y visual: límites

- Se comprobó manualmente la semántica del CTA (`<p>` no enfocable vs. `<a>` enfocable), el nombre accesible del enlace, el foco visible y la ausencia de enlaces anidados.
- **No** se midió contraste con herramienta; los ratios del diseño son cálculos, no mediciones. **No** se ejecutó un escáner de accesibilidad ni pruebas con lector de pantalla. `accessibility` sigue **not-configured**.
- **No** hay comparación contra baseline visual ni pruebas de regresión visual. `visual` sigue **not-configured**.

## Conclusión de la etapa

- Puertas requeridas (`build`, `lint`): **pasan**.
- Puerta configurada `dependencies`: **falla** con 13 high; no es requerida, pero el informe global es FAIL y el riesgo no se oculta. Debe resolverse o aceptarse antes de `commit`.
- T5 manual: contenido ES/EN, ausencia de tags/`ul` vacía, CTA no interactivo, escenario https en copia desechable, otras tarjetas y responsive **comprobados**. Las puertas no configuradas no se reportan como superadas.
- No hay una puerta requerida fallida, por lo que `verification` queda en **pending-approval** para revisión humana. No se aprueba ninguna puerta y no se avanza a `review` ni `security`.

**Nota sobre `tasks.md`:** T5 no se marca `done` en este paso. Modificar `tasks.md` cambiaría el hash de un artefacto aprobado, dejaría el plan `stale` y, por cascada, `implementation` pasaría a `changes-requested`, bloqueando la aprobación de `verification`. La evidencia de T5 queda registrada aquí; la revalidación del plan y el estado de la tarea son decisión humana.
