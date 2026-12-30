---
name: Security review
description: Revisa secretos, dependencias, autorización, datos y configuración antes de commit o PR
---

# Revisión de seguridad

## Alcance

Revisa el diff y los archivos de configuración, no solo el código nuevo. Si hay autenticación, pagos o datos personales, amplía la revisión.

## Checklist

- Secretos: claves, tokens, cookies, `.env`, logs y capturas.
- Dependencias: vulnerabilidades conocidas, paquetes sin mantenimiento, scripts de instalación.
- Entrada: validación, encoding, inyección, rutas, SSRF y deserialización.
- Autorización: comprobación por recurso, no solo “hay sesión”.
- Sesiones: cookies, SameSite, expiración, CSRF, logout.
- Datos: minimización, cifrado, retención, backups y borrado.
- Errores y logs: sin datos sensibles ni stack traces en producción.
- Configuración: CORS, CSP, headers, debug y permisos.
- Cadena de suministro: lockfile, integridad y actualizaciones.

## Salida

Escribe `specs/<id>/security.md` con tabla de hallazgos por severidad, ubicación, recomendación y riesgos aceptados. Distingue entre “no se encontró evidencia de problema” y “se verificó que no hay problema”. No prometas seguridad absoluta.

## Límites

- No ejecutes exploits ni pruebas destructivas.
- No envíes datos reales a herramientas externas.
- No marques la revisión como aprobada si hay un hallazgo crítico sin resolver o aceptado explícitamente.
