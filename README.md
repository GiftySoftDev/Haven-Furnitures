# Haven Furniture

Haven Furnitures is a furniture shopping UI concept I brought to life after coming across an inspiring design on YouTube.

The project is a frontend-focused exercise to practise and showcase my UI implementation and cross-platform development skills.

Built with Expo, Expo Router and React Native Web, it uses a shared codebase to target iOS, Android and the web.

**Design:** [Figma](https://www.figma.com/design/F192u1OGL3QZf5rR6GYlYw/Furniture-App?node-id=1-857&t=vJEH5Ih4tFiKaxPu-0)

## Getting started

One codebase for iOS, Android and web. Expo SDK 58, expo-router, react-native-web.

```bash
npm install
npx expo start          # press i (iOS), a (Android), w (web), or scan the QR code with Expo Go
npm run build:web       # static web export to dist/ (deploy to any static host, with SPA fallback to index.html)
npm run typecheck
```

## Structure

- `app/`: file-based routes. `index` (welcome), `(tabs)/` home, shop, favourites, profile with the floating nav bar, `product/[id]`, `cart`.
- `src/store.tsx`: cart and favourites, persisted with AsyncStorage (localStorage on web).
- `src/data.ts`: products, categories, colours. Images come in 240/480/800px WebP.
- `src/components/ui.tsx`: shared header, buttons, stepper, product card.

Not tested on a device or simulator yet; only the web build was run and checked in a browser.
