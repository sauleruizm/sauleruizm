---
name: Quality gates
description: Ejecuta build, lint, tests, comparación visual, accesibilidad, dependencias y secretos; reporta evidencia sin ocultar fallos
---

# Puertas de calidad

## Procedimiento

1. Lee `quality.config.json` y el perfil de tecnología del proyecto.
2. Ejecuta:
   `node scripts/quality.mjs --story <id> --out specs/<id>/verification.md`
3. Lee el informe y resume en `verification.md`:
   - comando, código de salida y resultado;
   - fallos y su impacto;
   - puertas `not-configured`;
   - comprobaciones manuales realizadas.
4. Si una puerta requerida falla, deja la verificación bloqueada. No la marques como aprobada.
5. Si una puerta no está configurada, escribe **no configurada**, no “OK”.

## SEO

La puerta `seo` no tiene un comando automático por defecto. Cuando la historia incluya páginas públicas o contenido indexable, carga `seo-audit` y revisa manualmente:

- Título y meta description únicos.
- Un H1 y jerarquía de encabezados.
- Canonical, hreflang y consistencia de URL.
- Datos estructurados; renderiza la página antes de concluir que faltan.
- Robots, sitemap y enlaces internos.
- Alt de imágenes, formatos y carga.
- Core Web Vitals cuando haya navegador o PageSpeed Insights disponible.

Registra `seo` como `not-configured` si no se ejecutó una comprobación automática. No lo cuentes como aprobado y no prometas posiciones de ranking.

## Reglas

- No ocultes fallos ni reduces el nivel de severidad para pasar.
- No actualices baselines visuales sin revisar el diff y obtener aprobación.
- No instales dependencias de test sin aprobación.
- No ejecutes escaneos que envíen código a terceros sin aprobación.
- Las pruebas automáticas no sustituyen la revisión de accesibilidad ni de seguridad.
