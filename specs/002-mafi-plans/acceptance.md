# Criterios de aceptación — 002-mafi-plans

| ID | Criterio | Cómo verificar |
|----|----------|----------------|
| A1 | La sección de proyectos ha sido eliminada por completo. | No existe `src/features/home/components/Projects.tsx`; no hay `<Projects />` en `HomePage.tsx`; no hay ítem `projects` en `NAV_ITEMS` de `Layout.tsx`; no hay bloque `projects` en `site.content` ES ni EN. |
| A2 | El Hero ya no enlaza a `#proyectos`. | El CTA primario del Hero tiene `href="#productos"` y su etiqueta ya no dice "Explorar proyectos" / "Explore projects". |
| A3 | La sección productos muestra los tres planes de Mafi. | En `#productos` hay tres tarjetas: Gratuito, Estándar, Empresarial. |
| A4 | Plan gratuito: 0 €/año, 25 lecturas/documentos imagen al año, un solo cliente. | Texto de la tarjeta gratuita contiene esos datos. |
| A5 | Plan estándar: 100 €/año, 200 lecturas/año, 200 imágenes, 200 PDF de la DGI, un usuario simultáneo. | Texto de la tarjeta estándar contiene esos datos. |
| A6 | Plan empresarial: 150 €/año, 5000 imágenes, 5000 PDF de la DGI, conglomerados, 3 usuarios simultáneos. | Texto de la tarjeta empresarial contiene esos datos. |
| A7 | Título de la sección productos es "Mafi, multi agentic financial". | `content.products.title` ES y EN es "Mafi, multi agentic financial". |
| A8 | Se eliminó el comentario de ficticios en productos. | `content.products.demoNote` ya no contiene "Nombres, precios y funcionalidades son ficticios..." ni su equivalente en inglés; el componente no renderiza un `demoNote` con ese texto. |
| A9 | Diseño mantenido. | No hay cambios en `*.module.css` de las secciones conservadas; la estructura de clases y gradientes es la misma. |
| A10 | Build, lint y tests de flujo pasan. | `pnpm build`, `pnpm lint`, `pnpm test:workflow` finalizan con código de salida 0. |
| A11 | Contenido ES/EN sincronizado. | Ambos idiomas de `src/content/site.ts` reflejan los mismos cambios. |
