# AGENTS.md

Project reference for AI agents working on `nathanblaylock.com`.

## Stack

- **SvelteKit 2** + **Svelte 5** (runes mode)
- **TypeScript**, **Sass** (Bootstrap 5 + `@ngblaylock/bootstrap-extensions`), **mdsvex** (`.svx` pages)
- **Static adapter** (`@sveltejs/adapter-static`) — static generated site with `fallback: '404.html'`
- **Component Package** — `src/PACKAGE/components/` is packaged via `@sveltejs/package` and exported as `nathanblaylock.com` (along with `./icons` and `./styles` in `package.json`)
- No backend or database

## Key Files

| File                              | Purpose                                                                                                                 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `svelte.config.js`                | SvelteKit config, static adapter, mdsvex, SCSS `prependData`, path aliases                                              |
| `vite.config.ts`                  | Vite config, `unplugin-svelte-components` auto-imports from `src/PACKAGE/components`                                    |
| `src/sass/style.scss`             | Global SCSS (Bootstrap 5 + custom theme styles, compiled to `dist/nathanblaylock.min.css`)                              |
| `src/PACKAGE/components/`         | Reusable `G*` component library (auto-imported locally and published as `nathanblaylock.com`)                           |
| `src/PACKAGE/components/icons.ts` | Icon registry (`@mdi/js` + `custom-icon-paths.ts`)                                                                      |
| `blunt.config.cjs`                | Image optimization config (`npm run blunt`)                                                                             |
| `documentation/`                  | Human-readable docs (`Acceptance Criteria/`, `ADR/`, and `Topics/`) — check here for criteria, decisions, and processes |

## Path Aliases

| Alias                | Resolves to               |
| -------------------- | ------------------------- |
| `$components`        | `src/lib/components/`     |
| `$PACKAGE`           | `src/PACKAGE/`            |
| `nathanblaylock.com` | `src/PACKAGE/components/` |
| `$lib`               | `src/lib/`                |
| `$app/*`             | SvelteKit built-ins       |

## Component Library & Styling

Elemental components live in `src/PACKAGE/components/` and are prefixed with `G` (e.g., `<GBtn>`, `<GIcon>`, `<GModal>`). They are automatically imported in `.svelte` files by `unplugin-svelte-components` (type declarations in `components.d.ts`). Partial/page-specific components live in `src/lib/components/` (`$components`) and are imported manually.

- **Check libraries & match styles first**: Before doing UI work, inspect `src/PACKAGE/components/`, `src/sass/`, and `@ngblaylock/bootstrap-extensions` (`node_modules/@ngblaylock/bootstrap-extensions`) to see what components and utility classes should be used, and match the styling patterns in existing pages.
- **Prefer `G*` components**: Prefer existing `src/PACKAGE/components/` components over raw Bootstrap HTML markup wherever a component exists.
- **Icons**: Icons are pulled from `@mdi/js` or defined as single-path SVGs in `src/PACKAGE/components/custom-icon-paths.ts`, registered in `src/PACKAGE/components/icons.ts`, and rendered via `<GIcon>`.

## Dev & Build

```sh
npm run dev       # Vite dev server
npm run blunt     # Optimize images via @ngblaylock/blunt-images
npm run build     # Runs blunt + vite build, then postbuild (@sveltejs/package + sass to dist/)
npm run preview   # Preview production build
npm run check     # svelte-kit sync + svelte-check
npm run lint      # Prettier check
npm run format    # Prettier write
```

## Deploy

Update the version in `package.json`, verify `npm run build` and `npm run preview`, and merge to `main` to trigger the GitHub Actions workflow that deploys to GitHub Pages (see `documentation/Topics/Deployment.md`).

## Gotchas

- Svelte 5 runes (`$state`, `$derived`, `$props`, etc.) are used — options API is not used.
- `G*` components are auto-imported from `src/PACKAGE/components/`; keep `src/PACKAGE/components/index.ts` and `icons.ts` updated when adding package exports or icons.
- Changes to `src/PACKAGE/components/` or `src/sass/` also affect external consumers of the `nathanblaylock.com` package (`dist/` is updated during `postbuild`).

## Agent Behavior

- **Do not take action unless explicitly asked.** Never create, edit, or delete files, run state-changing commands, or implement unrequested features when the user is brainstorming, asking a question, or exploring options.
- When the user floats an idea or says _"I wonder if..."_, discuss options or ask if they want you to proceed instead of acting on it immediately.
- **Clipboard-friendly copy**: When the user asks for copyable text (e.g., release notes or raw markdown), show a preview in the response and copy the raw text to their clipboard with `pbcopy` so terminal indentation isn't copied.
- **First-person, casual voice**: Write personal bio, about, and portfolio copy in first person ("I", "my") rather than third person (see `documentation/ADR/0001-first-person-voice.md`). Keep the tone natural and conversational, and avoid hyphens, em dashes, and semicolons.
