# Historia: Registro Vial: enlace desde proyectos

**Id:** 001-registro-vial-home-link
**Creada:** 2026-11-16T05:39:04.699Z

## Prompt original

Quiero actualizar la primera tarjeta de la sección Proyectos del home: sustituir Orbit Notes (categoría App de notas) por Registro Vial, una aplicación para registrar información de accidentes de tránsito, y preparar un CTA que se activará cuando la app se publique.

Alcance:
- Actualizar nombre, categoría, descripción, tags y estado en español e inglés en src/content/site.ts.
- Extender ProjectItem con un CTA opcional: etiqueta y href opcional.
- Renderizar el CTA solo en las tarjetas que lo definan, en Projects.tsx.
- Mientras no haya href, mostrar Próximamente / Coming soon como indicador no interactivo; no renderizar un enlace sin href ni un botón deshabilitado.
- Cuando exista href, renderizar un enlace accesible que abra en pestaña nueva con target _blank y rel noopener noreferrer.
- Estilos del CTA coherentes con la tarjeta, el tema oscuro/esmeralda y el foco visible.

Fuera de alcance:
- Construir la app de accidentes, backend, autenticación o formularios.
- Cambiar las otras tarjetas, la estructura de la sección o el resto del home.
- Añadir routing o dependencias nuevas.

Restricciones:
- React + Vite, no Next.js; CSS Modules; sin dependencias nuevas.
- Copy ES/EN sincronizado en src/content/site.ts.
- Accesibilidad: foco visible, texto claro, sin anidar enlaces.
- Mantener el layout responsive y las otras tarjetas intactas.

Criterios de aceptación:
- La tarjeta 01 muestra Registro Vial, categoría Registro de accidentes / Accident reporting, descripción y tags actualizados en ambos idiomas.
- El CTA muestra Próximamente / Coming soon y no es interactivo mientras no haya URL.
- Si se añade un href en el contenido, el CTA se convierte en enlace y abre en pestaña nueva con rel seguro, sin cambios adicionales de código.
- Las otras dos tarjetas y el layout responsive no cambian.
- pnpm build y pnpm lint pasan.

Propuesta de copy para que la revises antes de lanzarlo:
- Categoría ES/EN: Registro de accidentes / Accident reporting
- Descripción ES: Registra ubicación, participantes, vehículos y evidencias de un accidente de tránsito en un flujo guiado.
- Descripción EN: Capture location, parties, vehicles and evidence from a traffic accident in a guided flow.
- Tags: React, TypeScript, PWA (cámbialos si el stack real será otro).
- Estado: En desarrollo / In progress, coherente con Próximamente.

## Contexto y decisiones

La historia actualiza únicamente la primera tarjeta de Proyectos en el home. El sitio es React + Vite y el contenido del portfolio está localizado en español e inglés. La app Registro Vial aún no está publicada; esta historia no incluye construirla.

Decisiones acordadas:

- Conservar la tarjeta como proyecto y sustituir Orbit Notes por Registro Vial.
- Mostrar “Próximamente” / “Coming soon” sin interacción mientras no haya URL.
- Dejar el CTA preparado para que, al definir un `href`, sea un enlace externo que abra en pestaña nueva con `rel="noopener noreferrer"`.
- No cambiar las otras tarjetas, añadir routing ni incorporar dependencias.
- Usar como propuesta de descripción ES/EN y categoría el copy incluido en el prompt; mantener los textos de ambos idiomas sincronizados.
- React, TypeScript y PWA no son tecnologías confirmadas para Registro Vial: no mostrarlas como tags ni afirmar que forman parte de su stack.
- No mostrar tags en la tarjeta de Registro Vial.

## Preguntas abiertas

Ninguna por ahora.
