# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Exo-MachinePills is a personal art/blog site (content mostly in Spanish) built with Angular 21 (standalone components, no NgModules; `standalone: true` is the default and is omitted), Bootstrap 5 + ng-bootstrap, and canvas-confetti. There is no backend: all content is static TypeScript data plus files under `src/assets/`.

## Commands

- `npm start` (`ng serve`): dev server at http://localhost:4200 (development configuration by default)
- `npm run build` (`ng build`): production build to `dist/exo-machine-pills`
- `npm run watch`: development build in watch mode
- `npm test` (`ng test`): Karma + Jasmine unit tests. Run a single spec with `ng test --include src/app/path/to/file.spec.ts`. Karma needs a Chrome binary: when none is on the PATH, set `CHROME_BIN` and run `ng test --watch=false --browsers=ChromeHeadless`.

There is no linter configured. The only spec is `src/app/app.component.spec.ts`.

Tooling: builders come from `@angular/build` (esbuild/Vite; no webpack). Angular 21 requires Node ^20.19, ^22.12 or ^24. Upgrade one major at a time with `ng update @angular/core@N @angular/cli@N`, together with the matching `@ng-bootstrap/ng-bootstrap` major (ng-bootstrap 20 ↔ Angular 21).

Production build budgets (`angular.json`): a component's styles warn at 2kb and fail at 4kb; the initial bundle warns at 500kb and fails at 1mb.

## Architecture

Bootstrap: `app.config.ts` registers `provideZoneChangeDetection()` explicitly. Angular 21 is zoneless by default, and the app relies on zone.js change detection (event handlers, `setTimeout`, canvas and audio callbacks), so keep that provider and the `zone.js` polyfill.

Routing (`src/app/app.routes.ts`): `/` is `HomeComponent` (eagerly loaded). Every other page is lazy-loaded with `loadComponent`/`loadChildren`. Unknown routes fall back to Home. The `ErrorPageComponent` and `CyberiaComponent` use **default exports**, so their lazy imports have no `.then(...)`.

### Layers (`src/app/layers/`)

The seven "layers" (essence, immersion, aurora, wadom, connection, ether, crypt) are gallery pages that share one pattern:

- **Content data** lives in `layers/shared/layers-data/<layer>.ts`: `layerMainData` (`IlayerMainData`) and `layerBodyData` (an array of `IlayerBodyElement`: `cardText`, `imageName`, `footer` date). Interfaces are in `layers/shared/models/layer-interface.ts`.
- **The layer component** (`layers/<layer>/<layer>.component.{ts,html}`) imports that data and lays out cards **by explicit index** (`layerBodyData[5]`, etc.) in the template. The display order is set by the HTML, not by the array order, and indices are often out of order. Adding content means appending an entry to the data array **and** adding the matching card markup to the HTML. Commits titled "ADD: New content to <layer>" show this workflow.
- **Images** are resolved by convention: `/assets/images/layers/<layerName lowercased>/<imageName>`. `layerName` in the data file must therefore match the asset folder name.
- **Shared card components** in `layers/shared/components/`: `layer-main-card` (header), `text-card`, `img-card`, `img-text-card`, `special-card` (chromatic border with `color1..3`, `(imageClick)` output, glitch/swap effect, `<ng-content>` for buttons), `separator`, `spinner`. `cardText` is bound with `[innerHTML]`, so data strings may contain HTML such as `<br>`.
- Layer components use `ViewEncapsulation.None` and set the tab title via `Title` in the constructor. Some add side effects: Crypt adds the `error-page-bg` class to `<body>` and plays ambient audio, removing both in `ngOnDestroy`. Aurora and Wadom have click handlers for confetti or sounds.
- Long layers wrap their lower cards in `@defer (on timer(...))` / `@defer (on viewport)` blocks, with `app-spinner` placeholders, for progressive loading.

### Cyberia (`src/app/cyberia/pages/`)

This is a lazy child route tree (`cyberia/cyberia.routes.ts`):

- `cyberia.component.ts`: a hand-rolled `<canvas>` scene (a Lain sprite walking, a TV, and background music that cycles through `assets/audio/cyberia/lyr*.mp3`). Drawing starts only after all 7 images and adjustments have loaded (a `canvasLoadingProgress` counter reaching 7). The scene scales by 0.5 on mobile and is not rendered below 406px wide. Minigame cards come from `cyberia-minigame-data.ts`.
- `laintest/`: a personality quiz. `LaintestService` fetches `assets/data/lain-test/questions.json` with `HttpClient` (provided in `app.config.ts`). Each option maps to personality codes (e.g. `LB`, `LG`) that correspond to the result cards in `assets/images/lain-test/lain-cards/`.

### Misc

- The "Last update: dd/mm/yyyy" date on the home page (`home/home.component.html`) is updated by hand when new content is added.
- Besides `src/assets`, these are also copied to the build output: `src/.well-known/` (Android `assetlinks.json` for the Lain Chikita app, Brave verification), `sitemap.xml` and `robots.txt`. Keep their entries in `angular.json` → `assets` if you restructure.
- `src/types/canvas-confetti.d.ts` declares the untyped `canvas-confetti` module.
- Style: 2-space indent, single quotes in `.ts` (`.editorconfig`). Strict TypeScript and `strictTemplates` are on. Inputs are usually initialized with placeholder defaults in the constructor rather than with `!`.
- Commit messages use prefixes such as `ADD:`, `UPDATE:` and `FIX:` (older ones use the form `Add - ...`).
