# Historia: 002-mafi-plans

## Prompt original

Organizar el sitio web:
- eliminar la sección de proyectos;
- en la sección saas mostrar las opciones de "Mafi" con tres planes: 25 gratis anuales, 200 lecturas anuales por 100 y 2000 lecturas anuales por 150;
- plan gratuito: solo un cliente, escanea 25 documentos en imagen;
- plan estándar: escanear 200 imágenes, obtener 200 pdf de la DGI, un usuario simultáneo;
- plan empresarial: escanear 5000 imágenes y 5000 pdf del DGI, conglomerados y 3 usuarios simultáneos;
- eliminar el comentario `Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.`;
- la sección productos saas pasa de "Herramientas en marcha" a "Mafi, multi agentic financial";
- usar el plan económico;
- mantener el mismo diseño web.

## Alcance

1. Eliminar la sección `Proyectos` del sitio (`src/features/home/components/Projects.tsx`, su registro en `HomePage.tsx`, el ítem de navegación en `Layout.tsx` y el bloque `projects` de `src/content/site.ts` en ES y EN).
2. Reemplazar los productos SaaS de la sección `Productos SaaS` por los tres planes de **Mafi**:
   - **Gratuito**: 0 €/año — 25 lecturas/documentos imagen al año, un solo cliente.
   - **Estándar**: 100 €/año — 200 lecturas al año, 200 imágenes, 200 PDF de la DGI, un usuario simultáneo.
   - **Empresarial**: 150 €/año — 5000 imágenes, 5000 PDF de la DGI, conglomerados, 3 usuarios simultáneos.
3. Cambiar el título de la sección productos SaaS de "Herramientas en marcha" / "Tools in motion" a "Mafi, multi agentic financial" (ES y EN).
4. Eliminar el comentario `demoNote` de la sección productos (`Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.` y su equivalente en inglés), en ambos idiomas.
5. Actualizar el CTA del Hero que apuntaba a `#proyectos` para que apunte a `#productos`, y ajustar su etiqueta.
6. Mantener el mismo diseño web (sin cambios de CSS ni de estructura visual de las secciones que se conservan).

## Fuera de alcance

- Cambiar paleta, tipografía, layout o componentes de estilo.
- Añadir autenticación real ni backend de pagos.
- Crear nuevas secciones más allá de lo indicado.

## Criterios de aceptación (resumen)

- No existe el componente `Projects` ni su referencia en `HomePage.tsx`.
- El menú de navegación (escritorio y móvil) no tiene el ítem "Proyectos" / "Projects".
- La sección `#productos` muestra exactamente tres tarjetas: Gratuito, Estándar, Empresarial, con los detalles de Mafi indicados arriba.
- El título de la sección productos es "Mafi, multi agentic financial" (ES) / "Mafi, multi agentic financial" (EN).
- No aparece el texto `Nombres, precios y funcionalidades son ficticios. Forman parte del prototipo visual.` ni su equivalente en inglés.
- El CTA principal del Hero apunta a `#productos`.
- `pnpm build`, `pnpm lint` y `pnpm test:workflow` pasan.
- El diseño visual de las secciones conservadas se mantiene igual.
