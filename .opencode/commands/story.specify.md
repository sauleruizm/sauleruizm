---
description: Genera la especificación funcional y los criterios de aceptación con el agente del perfil
---

Historia: `$1`

Si falta el id, pide la historia y detente.

Procedimiento:

1. Ejecuta `node scripts/workflow.mjs models $1` y localiza la fila `spec-writer`.
2. Lanza el subagente indicado en la columna **Agente** con este encargo:
   - cargar el skill `spec-authoring`;
   - escribir `specs/$1/spec.md` y `specs/$1/acceptance.md`;
   - si hay páginas públicas o contenido indexable, cargar `seo-audit` y añadir requisitos SEO verificables;
   - resolver ambigüedades con un máximo de 3 preguntas;
   - no implementar ni modificar `src/`;
   - dejar `spec` en `pending-approval`.
3. Espera el resultado y ejecuta `node scripts/workflow.mjs status $1`.
4. Si la especificación no está en `pending-approval`, reporta el bloqueo.
5. Detente y pide aprobación con `/story.approve $1 spec "<nota>"`.
