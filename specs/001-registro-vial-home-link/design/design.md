# Diseño

**Historia:** 001-registro-vial-home-link  
**Estado:** Borrador para aprobación  
**Alcance visual:** solo la primera tarjeta de Proyectos y su CTA. El resto de la sección se conserva.

## Skills aplicadas

- `frontend-design`: se leyó antes de fijar la dirección. El proceso fue plan, crítica y construcción. La crítica descartó una identidad nueva (tipografía de display, ámbar de “incidente”, motivo de carretera o un botón primario esmeralda) porque el encargo no es rediseñar el home.
- `seo-audit`: se leyó para acotar rastreo, metadatos, encabezados, canonical/hreflang, datos estructurados y enlaces. **No se ejecutó una auditoría.** No hubo Search Console, rastreo, PageSpeed, Rich Results Test ni render de la página publicada. No se afirma que el sitio esté optimizado y no se promete indexación ni posición.
- Decisiones que prevalecen sobre los defaults de la skill:
  - Identidad ya aprobada: tema oscuro y acento `#10B981`. El fondo casi negro con un verde ácido es un default genérico de la skill, pero aquí es la paleta pedida, no una elección nueva.
  - No se cambian la grilla, las tarjetas Pulseboard y Shipyard, los breakpoints ni la jerarquía de la sección.
  - React + Vite y CSS Modules. No aplican metadata API, `alternates.languages` ni otros patrones de Next.js.
  - Sin dependencias nuevas y sin fuentes externas. El prototipo no carga Google Fonts ni iconos de un CDN.
  - El copy aprobado de la spec prevalece sobre cualquier reescritura “más SEO”.

## Dirección

- Concepto: la tarjeta sigue siendo una ficha del portfolio. Lo nuevo es un pie de tarjeta que dice, sin parecer un control roto, que Registro Vial todavía no tiene destino. El mismo pie se convierte en enlace solo cuando el contenido trae una URL https.
- Referencias: tokens de `src/styles/themes.css`, sección actual en `src/features/home/components/Projects.tsx` y `Projects.module.css`, copy aprobado en `spec.md` y `acceptance.md`.
- Qué debe sentirse: veraz y quieto. “En desarrollo” sigue siendo el estado del proyecto. “Próximamente” / “Coming soon” es otra frase: no hay sitio al que ir. El esmeralda en texto significa que se puede activar; el texto secundario significa que no.
- Qué evitar: botón deshabilitado, enlace vacío, `href="#"`, tarjeta entera clicable, tags inventados, afirmar que la app está publicada, un segundo pill que compita con el estado, mayúsculas nuevas, flecha decorativa `→`, y cualquier motivo visual de accidente (sirenas, conos, ámbar) que rompa las otras dos tarjetas.

### Plan visual y crítica

Plan inicial, antes de construir:

- Color: reutilizar la paleta aprobada, sin un sexto color.
- Tipo: la misma pila de sistema. No hay una familia nueva que cargar.
- Layout: grilla existente, texto alineado a la izquierda. El CTA ocupa el hueco del pie, donde hoy irían los tags.
- Principio: gastar la diferencia en un solo sitio, el pie, y dejar el resto igual.

Crítica contra el brief: una dirección “propia de una app de siniestros” habría fallado el alcance. Se revisó el plan para no introducir tipografía nueva, no recolorear la sección y no convertir el CTA en botón. Lo que queda de distintivo es la regla de 18px más la frase en texto secundario: se lee como una nota, no como un control. Cuando hay enlace, la frase pasa a esmeralda, con subrayado y un glifo de pestaña nueva. Eso es la señal de que ya se puede seguir.

## Tokens

No se añaden tokens. El CTA usa los existentes.

| Token | Valor | Uso en este cambio |
| --- | --- | --- |
| Fondo | `#0B0F19` (`--bg-primary`) | Fondo de página. No cambia. |
| Superficie | `#1F2937` / `#111827` (`--bg-card`, `--bg-card-strong`) | Tarjeta, igual que ahora. |
| Texto | `#F3F4F6` / `#A7B0C0` / `#6B7280` | Nombre en primario. CTA no interactivo en secundario. El muted no se usa para el CTA. |
| Acento | `#10B981` (`--color-accent`), hover `#34D399` | Punto del estado, categoría (ya existente) y texto del enlace cuando hay href. |
| Borde | `#273244` (`--border-color`) | Borde de tarjeta, pill de estado y regla decorativa del pie. |

Contraste calculado desde esos hex, no medido con una herramienta:

| Par | Ratio aproximado | Uso |
| --- | --- | --- |
| `#A7B0C0` sobre `#111827` | 8.2:1 | Texto del CTA no interactivo sobre el tramo oscuro de la tarjeta. |
| `#A7B0C0` sobre `#1F2937` | 6.8:1 | El mismo texto sobre el tramo superior. |
| `#10B981` sobre `#111827` | 7.1:1 | Enlace sobre el tramo oscuro. |
| `#10B981` sobre `#1F2937` | 5.8:1 | Enlace sobre el tramo superior. |

El CTA usa 13px (`0.8125rem`). Esos pares superan 4.5:1. No se depende solo del color: el enlace también lleva subrayado y glifo.

## Tipografía y espaciado

- Sans y títulos: `'Segoe UI', system-ui, -apple-system, sans-serif`.
- Mono, solo donde ya se usa (índice, estado, categoría, tags, nota `//`): `'Fira Code', 'Cascadia Code', ui-monospace, SFMono-Regular, monospace`. Si Fira Code no está instalada, cae a la mono del sistema. No se descarga.
- El CTA no va en mono ni en mayúsculas. Frase en sentence case, 13px, interlineado 1.4, color secundario o acento según el estado.
- Pie del CTA: `margin-top: 24px`, el mismo ritmo que `.tags`. Hueco interno de 10px entre la regla y la frase.
- Regla decorativa: 18×1px, `aria-hidden`, color de borde. No comunica por sí sola.
- La descripción conserva `flex: 1`. El pie no usa `margin-top: auto`, para no pelear con ese flex y alinearse con la fila de tags de las otras tarjetas.
- Longitud de línea: la intro de sección sigue en `max-width: 46ch`. La descripción de la tarjeta cabe en la columna.

## Estructura y flujo

El flujo a revisar es la sección Proyectos, no el home entero.

```text
>1000px, tres columnas, texto a la izquierda

[ 01          En desarrollo ] [ 02          Prototipo ] [ 03              Beta ]
[ REGISTRO DE ACCIDENTES    ] [ DASHBOARD            ] [ HERRAMIENTA CLI      ]
[ Registro Vial             ] [ Pulseboard           ] [ Shipyard             ]
[ descripción               ] [ descripción          ] [ descripción          ]
[ — Próximamente            ] [ tag  tag  tag        ] [ tag  tag  tag        ]

≤1000px: dos columnas; la tercera baja
≤760px: una columna; el encabezado de sección se apila
```

Estados del pie:

```text
Sin href seguro:   —  Próximamente          párrafo, sin foco, cursor por defecto
Con https:         —  Próximamente ⧉        enlace, foco visible, pestaña nueva
Sin CTA:           (Pulseboard y Shipyard no reservan esta línea)
Sin tags:          no hay <ul> vacía encima del pie
```

- Secciones: solo `#proyectos`. El H1 del home sigue en el hero y no se toca. En el prototipo, el H1 pertenece al marco de revisión, fuera del fragmento.
- Navegación: esta historia no añade rutas ni ítems de menú. El ancla existente `#proyectos` se mantiene.
- Estados vacíos / error / carga: no aplican como pantallas. El contenido es estático. El vacío relevante es `tags: []`: no se renderiza lista. Un `href` vacío o no https no es un error de red; se trata como ausente y el pie sigue siendo la nota no interactiva. No hay skeleton ni mensaje de fallo.
- Responsive: los breakpoints de la sección no cambian (`1000px` → 2 columnas, `760px` → 1 columna y encabezado apilado). El pie hace wrap si una etiqueta futura es larga. No hay scroll horizontal ni desborde de la grilla.

## Componentes

### Tarjeta de proyecto (existente, con dos reglas nuevas)

Se conserva: índice, pill de estado, categoría, nombre en `h3`, descripción, tags si hay, hover de la tarjeta.

Reglas nuevas, solo de render:

1. Si `tags` está vacío, no se pinta `<ul>`.
2. Si no hay `cta`, no se pinta pie ni un hueco reservado.
3. Si hay `cta` y el `href` no es https seguro, el pie es un `<p>`, no un enlace ni un botón.
4. Si hay `cta` y el `href` es https seguro, el pie es un `<a>`.

Contrato de contenido, ya fijado en la spec:

```text
cta?: { label: string; href?: string }
```

Registro Vial, ahora: `tags: []` y `cta` sin `href`.

| Idioma | Nombre | Categoría | Descripción | Estado | CTA |
| --- | --- | --- | --- | --- | --- |
| ES | Registro Vial | Registro de accidentes | Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado. | En desarrollo | Próximamente |
| EN | Registro Vial | Accident reporting | Capture location, parties, vehicles and evidence from a traffic accident in a guided flow. | In progress | Coming soon |

Pulseboard y Shipyard conservan su copy, tags y estado actuales. No declaran `cta`.

### Pie no interactivo

- Elemento: `<p class="ctaForthcoming">`. Sin `role`, sin `tabindex`, sin `aria-disabled`, sin `disabled`.
- Contenido visible: regla decorativa + etiqueta del contenido.
- Sin fondo, sin borde de botón, sin cambio en hover, `cursor: default`.
- El texto se puede seleccionar. No usar `pointer-events: none`.

### Pie con enlace

- Elemento: `<a>` con `target="_blank"` y `rel="noopener noreferrer"`.
- `href` es la URL recortada. No se reescribe la etiqueta: sale del contenido.
- Nombre accesible: etiqueta visible + texto solo para lector de pantalla, “(se abre en una pestaña nueva)” / “(opens in a new tab)”. El glifo es `aria-hidden`.
- Visual: mismo pie y misma regla, texto `#10B981`, subrayado de 1px con offset 3px, hover `#34D399`. Altura mínima 32px (por encima de 24px). No es un botón relleno.
- Foco: el anillo global, `outline: 2px solid var(--color-accent); outline-offset: 3px`. No quitar el outline. El anillo cabe en el padding de 26px; si en implementación `overflow: hidden` de la tarjeta lo recorta, hay que comprobarlo y corregir solo ese recorte, sin cambiar el hover de la tarjeta.
- La tarjeta sigue siendo `<article>`, no un enlace. El CTA no se anida dentro de otro enlace.

### Qué cuenta como href seguro

Activar el enlace solo si, tras `trim`:

- la cadena no está vacía;
- `new URL(valor)` no lanza;
- `protocol === 'https:'`;
- hay `hostname`.

Si falla, el pie permanece no interactivo. Cubre `''`, espacios, `javascript:`, `mailto:`, `http:` y rutas relativas. No se resuelve una ruta relativa contra el origen del portfolio para “hacerla https”.

No hay lista blanca de hosts: todavía no existe el dominio de la app. El mantenedor pondrá la URL real en el contenido. Esta historia no publica `https://example.com`.

La etiqueta del enlace publicado (“Abrir Registro Vial” u otra) es contenido futuro. El componente no la inventa. Si solo se añade `href` y se deja “Próximamente”, el enlace mostrará esa frase: es correcto según la spec, y conviene cambiar la etiqueta cuando la app exista para que diga a dónde va.

Clases previstas para CSS Modules, sin implementarlas aquí: `ctaForthcoming`, `ctaLink`, y un texto oculto local (no hay utilidad `sr-only` en `src/`). La regla puede ser un `::before` o un `span` con `aria-hidden="true"`.

## Accesibilidad

- Contraste: pares de arriba. El estado “no se puede pulsar” no se comunica solo con gris: no hay rol de control, no entra en el tabulado y el cursor no es de enlace.
- Teclado: sin href seguro, el pie no recibe foco. Con href seguro, es el único control nuevo de la tarjeta y se alcanza con Tab. Las otras tarjetas no añaden paradas.
- Foco: anillo esmeralda de 2px ya definido en `src/styles/global.css`. Visible sobre la tarjeta oscura. No usar `outline: none`.
- Semántica: un `h2` de sección (`Trabajo reciente` / `Recent work`) y un `h3` por tarjeta. La categoría sigue siendo párrafo, como ahora. No promoverla a encabezado. El pie no interactivo es párrafo. No usar `<button disabled>` ni `<a>` sin `href`.
- Movimiento reducido: respetar el colapso de transiciones que ya hace `global.css`. En el prototipo, el hover de la tarjeta no se desplaza si `prefers-reduced-motion: reduce`. No hay animación de entrada nueva.
- Nombre del enlace: no queda solo en `title`. El aviso de pestaña nueva es texto en el nombre accesible.

## Consideraciones de rastreo, metadatos y estructura

Esto no es un informe de auditoría. Es lo que el diseño debe respetar para no introducir señales falsas. La puerta `seo` del repositorio no está configurada; nada de esto cuenta como puerta superada.

### Qué se observó en el código, sin renderizar el sitio

Revisión de `index.html`, `HomePage.tsx`, `PreferencesContext.tsx` y `Projects.tsx`. No sustituye a un render ni a un rastreador.

- Una sola URL de home. Título inicial: `saru — Desarrollador de producto`. Meta description inicial en español. `html lang="es"`. `theme-color` `#0B0F19`.
- El idioma de la interfaz cambia en cliente (`document.documentElement.lang` y, en `HomePage`, título y meta description). No hay URLs `/en/` ni `?lang=`.
- No hay canonical, hreflang, sitemap ni JSON-LD en el HTML estático revisado, ni en los componentes de la sección. `web_fetch` y `curl` no verían schema inyectado por JavaScript; aquí tampoco se ejecutó el bundle. No se afirma “no existe schema en el DOM renderizado”.
- La sección ya es alcanzable desde el home (`#proyectos`). No es una página huérfana ni una URL nueva.
- Los proyectos de ejemplo no son enlaces hoy. Orbit Notes no debe seguir en el DOM de la sección.

### Qué debe cumplir el cambio

- El texto visible de la tarjeta es el copy aprobado, completo en cada idioma. “Registro Vial” es nombre propio y no se traduce. No se mezcla el otro idioma en nombre, categoría, descripción, estado o CTA.
- No se dice que la app está publicada ni se le atribuye stack. Por eso no hay tags.
- Sin href seguro no hay `<a>`, ni `href=""`, ni `href="#"`, ni otro enlace vacío en esa tarjeta.
- Con href seguro: URL https, texto visible, `rel="noopener noreferrer"`, `target="_blank"`. Es un enlace externo, no una ruta interna del portfolio.
- No envolver la tarjeta en un enlace. Evita enlaces anidados y un ancla que promete un destino que no existe.
- El H1 del home no se duplica ni se sustituye por “Registro Vial”. El nombre de la tarjeta sigue en `h3` bajo el `h2` de la sección.
- Esta historia no añade `noindex` a la home. El `noindex` del prototipo es solo del archivo de revisión.

### Qué no entra en esta historia

- Cambiar título o meta description del portfolio para “posicionar” Registro Vial. El título actual no menciona el producto; meterlo ahora implicaría que es un destino publicado o cambiaría metadatos fuera del alcance.
- Crear URLs de idioma, canonical o hreflang. Apuntar `es` y `en` al mismo URL, o canonizar un idioma contra el otro, sería una señal incorrecta. Los parámetros `?lang=` no son la estructura recomendada y además están fuera de alcance.
- Añadir `SoftwareApplication` o `Offer` con `url` / `downloadUrl`. Afirmaría disponibilidad. Si más adelante hubiera un `ItemList`, Registro Vial no llevaría URL hasta que exista, ni `programmingLanguage` inventado.
- Sitemap, `robots.txt`, redirecciones y Core Web Vitals medidos. No hay imágenes ni fuentes nuevas; el pie está en el flujo del documento, así que no se espera un salto de layout por un CTA que aparece tarde. Eso es una expectativa de diseño, no una medición.
- Patrones de Next.js (`alternates.languages` no añade solo el self-reference, etc.). El stack es Vite.

### Comprobaciones manuales posteriores

Quedan para verificación humana, no como resultado de esta etapa:

- En ES y EN, la tarjeta no contiene “Orbit Notes”, tags ni un `<ul>` vacío.
- El DOM del pie sin URL no tiene `href`.
- Con una URL https de prueba, el enlace tiene `rel` y `target` pedidos, nombre accesible y foco visible.
- El cambio de idioma no deja frases del otro idioma en la tarjeta.
- Título, description, canonical y hreflang de la home siguen como están, salvo una tarea futura explícita.

## Prototipo

- Ruta: `specs/001-registro-vial-home-link/design/prototype/index.html`
- Cómo abrirlo: ver `design/README.md`.
- Qué es ficticio: Pulseboard, Shipyard y la nota `//` ya eran contenido de ejemplo. El escenario “href https” usa `https://example.com/registro-vial` solo para revisar el enlace; no es la app y no debe copiarse a `site.ts`. Los controles de idioma, escenario y ancho son el marco de revisión, no la interfaz a implementar.
- Qué falta para producción: implementar el contrato en contenido y en la tarjeta, sin depender del HTML del prototipo. La URL real no existe todavía.

## Decisiones pendientes

Ninguna que bloquee esta dirección. La URL https real y la etiqueta del CTA cuando la app se publique son contenido futuro; el componente ya las admite sin otro cambio visual.
