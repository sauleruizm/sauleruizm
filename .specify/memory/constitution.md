# Constitución del producto y del flujo de agentes

## Core Principles

### I. Especificación antes de código

Ninguna historia se implementa sin una especificación funcional y criterios de aceptación verificables. La especificación describe comportamiento y valor; las decisiones de implementación viven en el plan técnico. Los requisitos ambiguos se resuelven antes de aprobar, no durante la implementación.

### II. Aprobaciones humanas explícitas

Cada puerta (`spec`, `design`, `plan`, `verification`, `review`, `security`, `commit`, `pr`) requiere una aprobación humana separada, con nota y registro. Una aprobación cubre un artefacto concreto y queda ligada por hash. Si el artefacto cambia, la aprobación y las posteriores quedan invalidadas.

### III. Diseño navegable antes de implementar

Las historias con interfaz presentan una dirección visual y un prototipo navegable antes del código de producción. El prototipo debe permitir recorrer el flujo principal, incluir estados relevantes y declarar qué contenido es ficticio. La aprobación del diseño es independiente de la aprobación del plan.

### IV. Cambios pequeños, reversibles y revisables

Las tareas se dividen por valor entregable. Los cambios no relacionados se separan. Se prefieren soluciones simples, con rollback claro y sin dependencias innecesarias. Las tareas independientes pueden ejecutarse en worktrees aislados, pero la integración se revisa y no se automatiza.

### V. Calidad verificable, no declarativa

Build, lint, typecheck, pruebas, comparación visual, accesibilidad, dependencias y secretos son puertas ejecutables. Una comprobación no configurada se reporta como tal; no cuenta como superada. No se ocultan fallos ni se actualizan baselines sin revisión.

### VI. Seguridad y privacidad desde el diseño

Los secretos no se versionan ni se exponen a agentes. La autorización se comprueba por recurso, no solo por sesión. Los datos personales se minimizan y se protegen. Las dependencias y la cadena de suministro se revisan. Una revisión de seguridad no promete ausencia de vulnerabilidades; documenta alcance, hallazgos y riesgos aceptados.

### VII. Transparencia de modelos y coste

Cada plan declara qué modelo y variante usa cada tarea, los tokens estimados, el coste estimado, la cuota de suscripción y una alternativa gratuita o más barata. No se cambia a un modelo de pago fuera de la lista aprobada sin preguntar. Si se agota una cuota, el flujo se detiene.

### VIII. Documentación reutilizable

Los comandos, agentes, skills, perfiles de tecnología y plantillas se versionan. Las instrucciones específicas de un proyecto viven en su perfil. Las decisiones y evidencias viven con la historia. La documentación no sustituye a los scripts: si hay conflicto, gana la fuente ejecutable.

## Restricciones adicionales

- El repositorio es público: no incluir secretos, credenciales, datos personales ni información de clientes.
- La ejecución es local; no se promete continuidad si el equipo se apaga o suspende.
- No se hace commit, push, PR ni merge automáticamente.
- No se instalan dependencias, se activa gasto extra ni se cambia de proveedor sin aprobación.
- El login visual del prototipo no recopila credenciales ni simula una autenticación real.
- Las tareas que toquen autenticación, pagos, datos personales o producción requieren revisión de seguridad específica.

## Flujo de desarrollo

1. `/story.start`: prompt, contexto y estado de la historia.
2. `/story.specify`: especificación y criterios de aceptación.
3. Aprobación de `spec`.
4. `/story.design`: dirección visual y prototipo navegable.
5. Aprobación de `design`.
6. `/story.plan`: plan, tareas, modelos y coste estimado.
7. Aprobación de `plan`.
8. `/story.implement`: implementación por tarea, sin commit.
9. `/story.verify`: puertas de calidad y evidencia.
10. `/story.review` y `/story.security`: revisión de código y seguridad.
11. Aprobaciones de `verification`, `review` y `security`.
12. `/story.commit`: aprobación y commit local.
13. `/story.pr`: aprobación y creación del PR.

El estado y las aprobaciones se guardan en `specs/<id>/workflow.json` y se consultan con `node scripts/workflow.mjs status <id>`.

## Governance

- Esta constitución prevalece sobre prácticas informales.
- Las enmiendas requieren justificación, revisión y actualización de la versión.
- Toda historia debe verificar su cumplimiento en el plan y en la revisión.
- La complejidad debe justificarse; si una regla no puede cumplirse, se documenta la excepción y se aprueba explícitamente.

**Version**: 1.0.0 | **Ratified**: 2026-11-07 | **Last Amended**: 2026-11-07
