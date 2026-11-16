# Perfil: React + Vite (este repositorio)

## Stack

- React 19, TypeScript 6, Vite 8.
- pnpm 11 con `pnpm-lock.yaml`.
- CSS Modules y tokens en `src/styles/`.
- Sin backend, base de datos ni autenticación real todavía.

## Puntos de entrada

- `index.html` → `src/main.tsx`.
- `src/main.tsx` envuelve `App` con `PreferencesProvider`.
- `src/App.tsx` compone `Layout` y `HomePage`.
- Contenido bilingüe en `src/content/site.ts`.
- Secciones en `src/features/home/components/`.
- Shell y modal visual en `src/components/`.

## Comandos

| Acción | Comando |
| --- | --- |
| Instalar | `pnpm install` |
| Desarrollo | `pnpm dev` |
| Build | `pnpm build` |
| Lint | `pnpm lint` |
| Calidad | `node scripts/quality.mjs` |

No hay script de tests todavía.

## Convenciones

- No editar `dist/`.
- Mantener ES y EN sincronizados en `src/content/site.ts`.
- Usar CSS Modules; los estilos globales solo en `src/styles/`.
- El login es visual: no añadir captura de credenciales ni sesiones falsas.
- El tema es oscuro; el acento es `#10B981`.
- Respetar React Compiler; ejecutar `pnpm lint` tras cambios de React.

## Deuda conocida

- Archivos de artículo sin uso: `src/services/mockData.ts`, `src/services/api.ts`, `ArticleCard`, `Button`, `FeaturedArticle`, `LatestArticle`. No eliminar sin aprobación.
- `useTheme` queda sin uso si se simplifica el contexto a idioma.
- Sin pruebas unitarias, de navegador, visuales ni de accesibilidad.
- Sin backend, base de datos, SSO real ni despliegue.

## Verificación específica

- `pnpm build` y `pnpm lint` son obligatorios.
- Revisar manualmente responsive, teclado, contraste, cambio ES/EN y modal.
- Si se añade auth, actualizar el perfil y la política de seguridad antes de implementar.
