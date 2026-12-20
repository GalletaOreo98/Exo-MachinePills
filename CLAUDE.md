# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Exo-MachinePills is a personal art/blog site (content mostly in Spanish) built with Angular 21 (standalone components, no NgModules; `standalone: true` is the default and is omitted), plain CSS (no UI framework) and canvas-confetti. The look is a dark 2000s "nightcore blog". There is no backend: all content is static TypeScript data plus files under `src/assets/`.

## Commands

- `npm start` (`ng serve`): dev server at http://localhost:4200 (development configuration by default)
- `npm run build` (`ng build`): production build to `dist/exo-machine-pills`
- `npm run watch`: development build in watch mode
- `npm test` (`ng test`): Karma + Jasmine unit tests. Run a single spec with `ng test --include src/app/path/to/file.spec.ts`. Karma needs a Chrome binary: when none is on the PATH, set `CHROME_BIN` and run `ng test --watch=false --browsers=ChromeHeadless`.

There is no linter configured. Specs live next to the code they test.

Tooling: builders come from `@angular/build` (esbuild/Vite; no webpack). Angular 21 requires Node ^20.19, ^22.12 or ^24. Upgrade one major at a time with `ng update @angular/core@N @angular/cli@N`.

Production build budgets (`angular.json`): a component's styles warn at 2kb and fail at 4kb; the initial bundle warns at 500kb and fails at 1mb.

## Architecture

Bootstrap: `app.config.ts` registers `provideZoneChangeDetection()` explicitly. Angular 21 is zoneless by default, and the app relies on zone.js change detection (event handlers, `setTimeout`, canvas and audio callbacks), so keep that provider and the `zone.js` polyfill.

Routing (`src/app/app.routes.ts`): `/` is `HomeComponent` (eagerly loaded), every other page is lazy. `layers/:slug` serves the seven layers with one component; its `canMatch` rejects unknown slugs, so they fall through to the 404 page like any other unknown URL. Route params reach components as inputs (`withComponentInputBinding`). `ErrorPageComponent` and `CyberiaComponent` use **default exports**.

### Styles

`src/styles.css` holds the design tokens (`--bg`, `--box`, `--ink`, `--pink`, `--cyan`, `--accent`, `--font-*`) and the shared classes (`.box`, `.box-body`, `.btn`, `.btn.main`, `.btn-row`, `.stack`, `.pixel`, `.visually-hidden`, `.sky`, `.eyes`). Reuse them before adding component CSS. `--accent` is the colour of the current layer (buttons, player, cover border); box headings are always `--heading`. Animations must stay off under `prefers-reduced-motion`. The body font comes from `@fontsource/m-plus-rounded-1c` (listed in `angular.json` → `styles`); titles and pixel texts use Monogram (`assets/fonts/monogram.woff2`, the same font as the old `dsbios.ttf`).

### Shared (`src/app/shared/`)

- `shell.component`: the three-column frame of Home and the layers (menu, about, updates / page / player, links). Content for the full-width header goes in the `shell-header` slot.
- `player.service.ts`: the single music player (`assets/audio/cyberia/lyr*.mp3`), shared by the sidebar and Cyberia. Pages with their own sound pause it first. Create sounds with `audio.ts`, which tolerates the browser blocking autoplay.
- `pill.service.ts`: whether the pill was taken, which reveals Crypt in the menu. `seo.service.ts`: description and Open Graph tags.
- `site.ts`: `LAST_UPDATE` (edited by hand when content is added) and the external links.

### Layers (`src/app/layers/`)

Each layer is one data file, `layers/data/<slug>.ts` (`Layer` in `layer.model.ts`), listed in `layers.ts`. `layer-page` and `layer-post` render all of them.

**Adding content**: add an entry to `posts` in the data file; it is displayed in array order, and no HTML is needed. Dates are `dd/mm/yyyy`. The newest posts and the updates list on Home are derived from the dates (hidden layers excluded).

- Images live in `/assets/images/layers/<slug>/` as WebP, at most 1000px wide. `image` needs the file's real `width` and `height` and a Spanish `alt`. Convert with `magick in.jpg -resize '1000x>' -quality 82 out.webp`. `main.webp` is the cover and `main.jpg` is only for social previews.
- `text` is bound with `[innerHTML]`, so it may contain HTML such as `<br>`.
- `effect` (`xmas`, `meow`, `hearts`, `swap`) turns the image into a button with a glowing border (`glow`); `swap` also needs `swapFile`.
- The layout (text beside or below) is chosen from the image's proportions and the text length. Images are never letterboxed.
- `<code>` in `text` is the highlighted reddish style. `ink` in the layer tints all its texts (Crypt).

### Cyberia (`src/app/cyberia/pages/`)

This is a lazy child route tree (`cyberia/cyberia.routes.ts`):

- `cyberia.component.ts`: a `<canvas>` scene, always 800x600 and scaled by CSS. Lain walks to the speakers, starts the music and dances until stopped. The async loops must check `isDestroyed` after each wait, so that nothing keeps running on other pages. Minigame cards come from `cyberia-minigame-data.ts`.
- `laintest/`: a personality quiz. `LaintestService` fetches `assets/data/lain-test/questions.json` with `HttpClient` (provided in `app.config.ts`). Each option maps to personality codes (e.g. `LB`, `LG`) that correspond to the result cards in `assets/images/lain-test/lain-cards/` (WebP is displayed, PNG is downloaded).

### Misc

- Besides `src/assets`, these are also copied to the build output: `src/.well-known/` (Android `assetlinks.json` for the Lain Chikita app, Brave verification), `sitemap.xml` and `robots.txt`. Keep their entries in `angular.json` → `assets` if you restructure.
- `src/types/canvas-confetti.d.ts` declares the untyped `canvas-confetti` module.
- Style: 2-space indent, single quotes in `.ts` (`.editorconfig`). Strict TypeScript and `strictTemplates` are on. Components use signals (`input()`, `signal()`, `computed()`). Code comments are in Spanish.
- Commit messages use prefixes such as `ADD:`, `UPDATE:` and `FIX:` (older ones use the form `Add - ...`).
