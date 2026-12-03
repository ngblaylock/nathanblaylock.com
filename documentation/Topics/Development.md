# Develop

1. Create a new branch for what you are working on
2. Run `npm run dev` to start the Vite dev server

## Useful Scripts

- `npm run blunt` — Optimize images in `src/raw-images/` via `@ngblaylock/blunt-images`
  - Note: On newer versions of `npm` (e.g., npm 12+), `sharp`'s install script may be blocked by default. Run `npm install-scripts approve sharp && npm rebuild sharp` if `sharp` fails to load.
- `npm run check` — Run `svelte-kit sync` and `svelte-check`
- `npm run lint` / `npm run format` — Check or write formatting with Prettier
- `npm run preview` — Preview the production build locally
