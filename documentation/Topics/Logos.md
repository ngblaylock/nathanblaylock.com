# Logos

Tool and technology logos (used on the About page and project pages) live in `src/lib/assets/logos/` as SVG files and are rendered via `src/lib/components/Logo.svelte`.

## Finding New Logos

Most logos are pulled from [Iconify](https://icon-sets.iconify.design/) (especially the `logos`, `devicon`, and `simple-icons` sets).

## Adding a Logo

1. Save the `.svg` file to `src/lib/assets/logos/<Name>.svg`.
2. Make sure the `<svg>` uses numeric `width` and `height` values matching its `viewBox` (rather than `1em`) so `Logo.svelte` scales it consistently.
3. If the logo is dark/black and needs to invert in dark mode, add `class="white-on-dark"` to the `<path>` or shape elements.
4. To display the logo under **Tools & Technologies** on the About page, add `'<Name>'` to `src/lib/assets/logos/index.ts` (alphabetical order).
