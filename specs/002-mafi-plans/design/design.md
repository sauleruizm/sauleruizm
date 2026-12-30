# Diseño — 002-mafi-plans

## Decisión

Se mantiene el mismo diseño web actual. No hay cambios de paleta, tipografía, layout, gradientes, bordes, sombras ni estructura de clases CSS.

## Áreas afectadas (solo contenido/copia)

| Área | Cambio | Impacto visual |
|------|--------|----------------|
| Sección Proyectos | Eliminada | Se quita la sección `#proyectos` del DOM y del menú de navegación. El resto del flujo de scroll se reajusta naturalmente (Hero → Productos → Sobre mí → Contacto). |
| Hero | CTA primario cambia de `#proyectos` a `#productos`; etiqueta se ajusta | Ninguno (misma apariencia, distinto destino de ancla). |
| Sección Productos | Título pasa de "Herramientas en marcha" a "Mafi, multi agentic financial"; las tres tarjetas pasan a ser los planes de Mafi; se elimina el `demoNote` de ficticios | Misma estructura de tarjetas (3 columnas en escritorio, 2 en tablet, 1 en móvil); cambian únicamente textos internos. |
| Navegación | Se elimina el ítem "Proyectos" / "Projects" | Menú más corto, mismo estilo. |

## Archivos de diseño

No se crean nuevos archivos de diseño ni prototipos navegables, porque la identidad visual se preserva tal cual. Los únicos archivos que cambian son:

- `src/content/site.ts` (bloques `products`, `hero.primaryCta`, eliminación de `projects`)
- `src/features/home/HomePage.tsx` (elimina `<Projects />`)
- `src/features/home/components/Projects.tsx` (eliminado)
- `src/components/Layout/Layout.tsx` (elimina ítem `projects` de `NAV_ITEMS`)

## Diseño conservado

- CSS Modules sin modificar: `Products.module.css`, `Hero.module.css`, `Layout.module.css`, `Projects.module.css` (este último se elimina junto con el componente).
- Gradientes, bordes, radios, sombras y tipografía sin cambios.
- Responsive breakpoints iguales (1000px / 760px).

## Aprobación requerida

Confirma que mantener el diseño actual sin cambios visuales es aceptable para esta historia.
