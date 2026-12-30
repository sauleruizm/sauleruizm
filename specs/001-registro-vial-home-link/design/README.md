# Prototipo — Registro Vial

Archivo: `prototype/index.html`

Es un prototipo estático para revisar la dirección visual de la primera tarjeta de Proyectos. No es la aplicación, no es el portfolio y no sustituye a `src/`.

## Cómo abrirlo

Desde la raíz del repositorio:

```bash
xdg-open specs/001-registro-vial-home-link/design/prototype/index.html
```

También vale abrir ese archivo en el navegador. No tiene dependencias externas, así que `file://` es suficiente. No hace falta un servidor ni `pnpm install`.

## Qué revisar

1. La primera tarjeta muestra Registro Vial, sin tags y con “Próximamente” / “Coming soon”.
2. Ese pie no recibe foco con Tab mientras el escenario no sea el enlace https.
3. El escenario “href https de ejemplo” convierte el pie en enlace, con foco visible. Abre `example.com` en una pestaña nueva: es una prueba, no el producto.
4. Los escenarios de href vacío o no seguro vuelven al pie no interactivo. El valor rechazado solo se muestra como texto en el panel, nunca como `href`.
5. ES / EN cambia todo el fragmento de la sección. Pulseboard y Shipyard no ganan un CTA.
6. Ancho automático responde al viewport (3 columnas, 2 a partir de 1000px, 1 a partir de 760px). Los botones de ancho simulan esos layouts sin redimensionar la ventana.

## Qué es ficticio

- Pulseboard, Shipyard, sus tags y la nota `//` son el contenido de ejemplo que ya tiene el portfolio.
- `https://example.com/registro-vial` no es la URL de Registro Vial. No debe copiarse al contenido de producción.
- El marco superior (controles, panel de contrato, este H1) no se implementa en el sitio.
- El prototipo lleva `noindex` para no confundirlo con la home. La home pública no debe heredar ese `noindex`.

## Qué no es

- No es una auditoría SEO ni una medición de Core Web Vitals.
- No demuestra build, lint ni el componente React. Eso queda fuera de esta etapa.
