---
name: Design prototype
description: Produce una dirección visual y un prototipo navegable aprobable antes de implementar
---

# Diseño y prototipo

## Entregables

- `specs/<id>/design/design.md` con dirección, tokens, layout, componentes, estados, responsive y accesibilidad.
- `specs/<id>/design/prototype/index.html` navegable, autocontenido y sin dependencias externas, cuando la historia tenga interfaz.
- `specs/<id>/design/README.md` con cómo abrirlo y qué es ficticio.

## Skills de interfaz

- Carga `frontend-design` antes de definir la dirección visual y sigue su proceso de plan, crítica y construcción.
- Si la historia incluye páginas públicas o contenido indexable, carga también `seo-audit` y recoge en el diseño títulos, jerarquía de encabezados, metadatos, canonical/hreflang, datos estructurados y estructura de enlaces.
- La identidad, paleta y requisitos aprobados por el usuario **prevalecen** sobre las preferencias estéticas de la skill. No descartes una dirección aprobada solo porque la skill la considere un default.
- No implementes componentes React en esta etapa; `vercel-react-best-practices` se aplica en plan e implementación.

## Reglas

1. Lee `spec.md` y los criterios de aceptación antes de diseñar.
2. Usa HTML/CSS/JS estático para el prototipo; no instales un framework para aprobar una dirección visual.
3. Marca claramente el contenido de ejemplo. No atribuyas clientes, métricas o logros reales.
4. Incluye estados vacío, error, carga y responsive cuando apliquen.
5. Comprueba contraste, foco visible, navegación por teclado y `prefers-reduced-motion`.
6. No implementes la aplicación final ni toques código de producción en esta etapa.
7. Genera imágenes solo si el usuario las pide; de lo contrario, usa CSS/SVG.
8. Al terminar, deja la etapa `design` en `pending-approval` y pide aprobación.

## Criterio de aprobación

El usuario debe poder abrir el prototipo, recorrer el flujo principal y decidir si la dirección visual es correcta antes de que exista código de producción.
