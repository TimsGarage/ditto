# Svelte library

Everything you need to build a Svelte library, powered by [`sv`](https://npmjs.com/package/sv).

## Theming

Theming is token-based with three tiers, all defined as CSS custom properties:

1. **Primitives** (`src/lib/styles/tokens.css`) — OKLCH color ramps, spacing, typography, radii, motion.
2. **Semantic themes** (`src/lib/styles/themes.css`) — map primitives to roles (`--surface-canvas`, `--text-primary`, `--accent`, …) per theme: `light` (default), `dark`, and `midnight`. A `prefers-color-scheme` media query provides a no-JS fallback.
3. **Components** — each component consumes semantic tokens via local `--_*` overrides (see `Button.svelte`).

Import the styles once in your app entry:

```js
import '@ditto/styles/tokens.css';
import '@ditto/styles/themes.css';
```

Switch themes at runtime with `ThemeProvider` + `ThemeSwitch`:

```svelte
<ThemeProvider defaultTheme="system">
	<ThemeSwitch variant="segmented" />
	<App />
</ThemeProvider>
```

- The resolved theme is applied as `data-theme` on `<html>` (or on a wrapper `div` when `scoped` is set).
- The choice is persisted to `localStorage` (key `ui-theme` by default, configurable via `storageKey`).
- An inline script in `src/app.html` sets `data-theme` before first paint, so there is no flash of the wrong theme on load.
- Add a custom theme by defining a `[data-theme='<name>']` block in `themes.css` and passing the name to `ThemeProvider`/`ThemeSwitch`.

Read more about creating a library [in the docs](https://svelte.dev/docs/kit/packaging).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.7.0 create --template library --types jsdoc --add prettier eslint vitest="usages:unit,component" playwright="demo:yes" storybook mdsvex="plugins:anchors,code-blocks,external-links,figures,page-data,toc" --install npm ditto
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

Everything inside `src/lib` is part of your library, everything inside `src/routes` can be used as a showcase or preview app.

## Building

To build your library:

```sh
npm pack
```

To create a production version of your showcase app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Publishing

Go into the `package.json` and give your package the desired name through the `"name"` option. Also consider adding a `"license"` field and point it to a `LICENSE` file which you can create from a template (one popular option is the [MIT license](https://opensource.org/license/mit/)).

To publish your library to [npm](https://www.npmjs.com):

```sh
npm publish
```
