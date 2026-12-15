# Haven Furniture

# Haven Furnitures

Haven Furnitures is a furniture shopping UI concept I brought to life after coming across an inspiring design on YouTube.

The project is a frontend-focused exercise to practise and showcase my UI implementation and cross-platform development skills.

Built with Expo, Expo Router and React Native Web, it uses a shared codebase to target iOS, Android and the web.

**Design:** [Figma](https://www.figma.com/design/F192u1OGL3QZf5rR6GYlYw/Furniture-App?node-id=1-857&t=vJEH5Ih4tFiKaxPu-0)

React 19 + TypeScript + Vite + Tailwind 4.

## Routes

`/` welcome · `/home` · `/shop` (search + category filter) · `/product/:id` · `/cart` · `/favorites` · `/profile` · `*` not found

Cart and favorites live in `src/store.tsx` and persist to localStorage.

## Performance

- Product shots, hero, banner, logo and avatar are WebP in three sizes where needed (`srcset`). Originals live in `design-assets/` and are not bundled.
- Regenerate after changing originals: `npm run optimize:images` (Pillow), `npm run optimize:icons` (SVGO).
- Inter is self-hosted via `@fontsource-variable/inter` (no Google Fonts request).
- Routes after Home are lazy-loaded; below-the-fold images use `loading="lazy"`, the LCP images use `fetchpriority="high"`.
