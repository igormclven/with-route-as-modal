# with-route-as-modal

Ejemplo moderno de Next.js App Router para abrir contenido en un modal mediante la URL sin perder la página de fondo. La navegación cliente usa **Intercepting Routes** y **Parallel Routes**; los accesos directos y las recargas muestran la ruta real.

## Comportamiento

| Ruta                   | Navegación desde `/`   | Acceso directo o recarga           |
| ---------------------- | ---------------------- | ---------------------------------- |
| `/post/[postId]`       | Modal sobre la rejilla | Página completa                    |
| `/article/[articleId]` | Modal                  | Modal, incluso después de recargar |

Los artículos se generan estáticamente para los IDs `1`–`9`. Un artículo fuera de ese conjunto devuelve `404`.

## Stack

- Node.js `26.14.0`
- Next.js `16.5.3`
- React `19.3.1`
- TypeScript `7.1.2`
- `react-modal` `3.16.3`
- Vitest, Testing Library, Oxlint, Oxfmt y Playwright

## Requisitos

- Node.js 26.14.0.
- npm 12.2.3.

## Uso local

```bash
npm ci
npm run dev
```

Abre <http://localhost:3000>.

## Scripts

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm start            # Sirve el build de producción
npm run typecheck    # Genera tipos de rutas y valida TypeScript
npm run lint         # Oxlint
npm run format       # Aplica formato
npm run format:check # Comprueba el formato
npm run test         # Pruebas unitarias
npm run test:watch   # Vitest en modo observador
npm run e2e          # Playwright contra un build de producción
npm run check        # Formato, lint, tipos, unitarias y build
```

## Cómo funciona

El layout raíz expone un slot paralelo `@modal`. La ruta interceptada `@modal/(.)post/[postId]` captura la navegación cliente a `/post/[postId]` y renderiza el modal, mientras la página `src/app/post/[postId]/page.tsx` sigue disponible para accesos directos.

Las páginas de artículos usan un modal persistente y `generateStaticParams`. El componente `RouteModal` configura `react-modal` contra el contenedor `#app-content`, de modo que el fondo se oculta a lectores de pantalla sin ocultar el propio modal.

## Validación

```bash
npm ci
npm run check
npm run e2e
npm audit --audit-level=moderate
```

Las pruebas E2E cubren interceptación, recarga, historial del navegador, cierre por botón/`Escape`/fondo, accesibilidad básica, artículos inexistentes y viewport móvil.

## Créditos

Basado en el ejemplo oficial [`with-route-as-modal`](https://github.com/vercel/next.js/tree/canary/examples/with-route-as-modal) de Next.js y en el PR [#98815](https://github.com/vercel/next.js/pull/98815) de [@niketchandivade](https://github.com/niketchandivade). Esta copia adapta la idea a Next.js 16 estable, TypeScript, React 19 y pruebas automatizadas.
