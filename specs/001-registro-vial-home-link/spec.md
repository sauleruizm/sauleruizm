# Especificación: Registro Vial — enlace desde proyectos

**Historia:** 001-registro-vial-home-link
**Perfil:** balanced
**Estado:** Draft (pending-approval)
**Creada:** 2026-11-16

## Problema y valor

La primera tarjeta de la sección Proyectos del home muestra "Orbit Notes", un proyecto de ejemplo que ya no representa el trabajo que se quiere destacar. Se quiere sustituirla por "Registro Vial", una aplicación (aún no publicada) para registrar información de accidentes de tránsito, y dejar preparado un CTA que hoy informa de que "está por llegar" y que se convertirá en un enlace externo seguro cuando la app se publique.

Valor: mantener el portfolio actualizado y veraz, sin afirmar que la app está publicada ni inventar un stack tecnológico, y sin romper la tarjeta, la sección ni el layout responsive actuales.

## Usuarios y escenarios

- **Visitante del portfolio (ES o EN):** ve la tarjeta "Registro Vial" con nombre, categoría, descripción y estado correctos en su idioma, y un indicador claro de "Próximamente" / "Coming soon" que no le engaña con un enlace roto ni un botón deshabilitado.
- **Mantenedor del contenido:** cuando la app se publique, solo tendrá que añadir un `href` al contenido para que el CTA se convierta en enlace externo, sin tocar código de render.

## Alcance

Dentro de alcance:

- Sustituir la primera tarjeta de Proyectos (Orbit Notes → Registro Vial) en `src/content/site.ts`, en español e inglés.
- Ampliar el modelo de contenido de proyecto para permitir un CTA opcional (etiqueta + `href` opcional).
- Renderizar el CTA únicamente en las tarjetas que lo definan.
- Mientras no haya `href`: mostrar "Próximamente" / "Coming soon" como indicador no interactivo.
- Cuando exista `href`: renderizar un enlace accesible que abra en pestaña nueva con `rel="noopener noreferrer"`.
- Estilos del CTA coherentes con la tarjeta, el tema oscuro/esmeralda y con foco visible.

Fuera de alcance:

- Construir la aplicación de accidentes, su backend, autenticación o formularios.
- Cambiar las otras tarjetas (Pulseboard, Shipyard), la estructura de la sección o el resto del home.
- Añadir routing, dependencias nuevas o cambiar el stack (React + Vite, CSS Modules).
- Modificar cualquier otra parte de `src/` más allá de lo necesario para la tarjeta y el CTA.

## Requisitos funcionales

- **FR-001**: La primera tarjeta de Proyectos debe mostrar "Registro Vial" (nombre propio, igual en ambos idiomas).
- **FR-002**: La categoría de la tarjeta debe ser "Registro de accidentes" (ES) y "Accident reporting" (EN).
- **FR-003**: La descripción de la tarjeta debe ser:
  - ES: "Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado."
  - EN: "Capture location, parties, vehicles and evidence from a traffic accident in a guided flow."
- **FR-004**: El estado de la tarjeta debe ser "En desarrollo" (ES) y "In progress" (EN), coherente con "Próximamente" / "Coming soon".
- **FR-005**: La tarjeta de Registro Vial no debe mostrar ningún tag (React, TypeScript y PWA no son stack confirmado para esta app).
- **FR-006**: El contenido de un proyecto debe poder declarar un CTA opcional compuesto por una etiqueta y un `href` opcional. Las tarjetas que no lo declaren no renderizan CTA.
- **FR-007**: Mientras el `href` esté ausente (o vacío), el CTA debe renderizarse como un indicador no interactivo con la etiqueta "Próximamente" / "Coming soon". No debe ser un enlace, ni un botón deshabilitado, ni un elemento enfocable o clicable.
- **FR-008**: Cuando el `href` esté presente con una URL https válida, el CTA debe renderizarse como un enlace que abre en pestaña nueva: `target="_blank"` y `rel="noopener noreferrer"`, sin cambios adicionales de código para activarse.
- **FR-009**: El enlace del CTA (cuando exista) debe tener texto accesible y no anidar otros enlaces.
- **FR-010**: Las otras dos tarjetas (Pulseboard, Shipyard), la estructura de la sección y el layout responsive deben permanecer sin cambios.
- **FR-011**: `pnpm build` y `pnpm lint` deben pasar.

## Requisitos no funcionales

- **NFR-001 (Accesibilidad)**: foco visible en el CTA cuando sea interactivo, texto claro, sin enlaces anidados y sin usar un botón deshabilitado como patrón para "próximamente".
- **NFR-002 (i18n)**: todo el copy de la tarjeta (nombre, categoría, descripción, estado y CTA) debe estar sincronizado entre español e inglés, sin mezcla de idiomas en el contenido principal.
- **NFR-003 (Tecnología)**: React + Vite, CSS Modules y sin dependencias nuevas. No aplican patrones exclusivos de Next.js.
- **NFR-004 (Responsive)**: el CTA debe comportarse bien en los tres breakpoints existentes de la sección sin romper la grilla.
- **NFR-005 (Consistencia visual)**: el CTA respeta el tema oscuro con acento esmeralda `#10B981` y los tokens de `src/styles/themes.css`.

## Requisitos SEO (verificables, no una auditoría)

Esta es una página pública con contenido potencialmente indexable. Los siguientes requisitos son comprobaciones estructurales y verificables en el DOM renderizado. **No constituyen una auditoría SEO, no afirman que la página esté optimizada y no prometen ninguna posición ni resultado de indexación.**

- **SEO-001**: La tarjeta debe aportar texto descriptivo y veraz (nombre, categoría, descripción) en ambos idiomas; no debe afirmar que la app está publicada ni atribuirle un stack tecnológico no confirmado.
- **SEO-002**: El indicador "Próximamente" / "Coming soon" no debe renderizarse como enlace ni elemento enfocable, y el DOM no debe contener enlaces vacíos o con `href="#"`.
- **SEO-003**: Cuando exista `href`, debe ser una URL https válida y el enlace debe incluir `rel="noopener noreferrer"` y `target="_blank"` con texto accesible descriptivo.
- **SEO-004**: El contenido visible de la tarjeta debe estar completamente traducido en cada idioma (sin contenido principal sin traducir entre locales).

Nota: la puerta de calidad `seo` no está configurada en este repositorio; la revisión SEO queda como comprobación manual y no se reporta como "superada" automáticamente.

## Entidades

- **ProjectItem** (extendido): nombre, categoría, descripción, tags, estado y un CTA opcional `{ label: string; href?: string }`. La tarjeta de Registro Vial usa `tags: []` (sin tags) y `cta` con `href` omitido por ahora.

No se introducen entidades de dominio nuevas; se trata de un cambio de contenido y de un pequeño ajuste de interfaz.

## Supuestos

- "Registro Vial" es un nombre propio y se mantiene igual en ES y EN.
- La aplicación aún no está publicada; el `href` del CTA queda sin definir hasta que exista una URL real.
- El copy de categoría y descripciones propuesto en `story.md` es el aprobado.
- La tarjeta de Registro Vial no muestra tags (array vacío) y el render no debe dejar una lista vacía visible.

## Riesgos y dependencias

- **Lista de tags vacía**: si el render mapea `tags` sin filtrar, podría dejar una `<ul>` vacía o con restos visuales. El criterio de aceptación exige que no se muestre ningún tag y que no quede una lista vacía visible.
- **CTA no interactivo mal interpretado**: debe distinguirse visualmente como indicador de estado y no parecer un botón roto. Depende de los estilos aprobados en diseño.
- **Activación futura del enlace**: depende de que el contenido reciba un `href` https real cuando la app se publique; fuera del alcance de esta historia.
- **Sin dependencias nuevas**: no se añade ningún paquete; el cambio se limita a contenido y componentes existentes.
