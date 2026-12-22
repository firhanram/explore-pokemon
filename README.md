# explore-pokemon

A Turborepo + pnpm monorepo.

## What's inside?

### Apps and Packages

- `pokemon`: a [Next.js](https://nextjs.org/) app (port 3000). It serves `/` and rewrites `/berries/*` to the `berries` app, so both are reached from one origin ([multi-zones](https://nextjs.org/docs/app/guides/multi-zones)); set `BERRIES_URL` when `berries` isn't at `http://localhost:3001`
- `berries`: a [Next.js](https://nextjs.org/) app (port 3001) with `basePath: "/berries"`
- `@repo/ui`: React components shared by both apps, built from the design's components: `button`, `badge`, `item-card` (library card and its skeleton), `stat-row`, `skeleton`, `error-state`, `page-header`, `back-link`, `navbar`, `filter-chip` (a link styled as a toggle chip), `pagination` (numbered page links driven by the `?page=` query param, with `parsePageParam` and `getPageHref` helpers), and the form pieces both add pages use: `form-section`, `form-field`, `input`, `select`, `textarea`, `stat-input`, `alert`. Icons come from `lucide-react`; `back-link` uses `next/link`, so `next` is a peer dependency
- `@repo/tailwind-config`: Tailwind CSS v4 setup and the Dexlib design tokens (`src/theme.css`), mirrored from `pokemon-design.pen`. The palette is monochrome: status colors (`success`, `warning`, `danger`) are for messages only
- `@repo/form`: framework-free form helpers shared by both add pages: turning schema issues into TanStack field errors, deciding which errors to show, and the save banner text
- `@repo/hooks`: React hooks shared by both apps: `use-search` (the search field's value, validation and debounced URL updates), built from `use-search-param` (reads and writes a query param) and `use-debounced-callback`
- `@repo/config`: shared runtime config, e.g. `POKEAPI_BASE_URL` from `@repo/config/api`
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### App structure

The repo follows **separation of concerns (SoC)**, and every app under `apps/` is organized **by feature, one feature per page** — not by file type.
Everything a page needs lives in its feature folder; the Next.js `app/` directory only declares routes and renders the feature.

```
apps/<app>/src/
├── app/                      # Next.js routes, layouts, global CSS — thin, no business logic
│   ├── page.tsx              # route "/"    → renders features/list
│   └── add/page.tsx          # route "/add" → renders features/add
└── features/
    ├── list/                 # the list page
    │   ├── components/
    │   ├── api/              # cached fetchers ("use cache")
    │   ├── types/
    │   └── utils/
    └── add/                  # the add page
        ├── components/       # presentational only
        ├── hooks/            # client form logic
        ├── actions/          # server actions ("use server")
        ├── api/
        ├── types/
        └── utils/
```

Rules:

- One feature folder per page, named after the page (`list`, `add`, …). A new page means a new route in `app/` and a new folder in `features/`.
- Create only the subfolders a feature needs; don't add empty ones.
- `app/` imports from `features/`; a feature never imports from `app/`.
- A feature doesn't reach into another feature's internals. If two pages need the same code (e.g. a shared type or query key), move it to `src/shared/` (app-wide) or to a `packages/*` workspace (cross-app, e.g. `@repo/ui`).
- Import with the `@/*` alias, which maps to `src/*`: `import { PokemonList } from "@/features/list/components/pokemon-list"`.
- Data fetching goes in `api/`, never inline in components. Fetchers use `fetch` inside a `"use cache"` function with a `cacheLife` profile (Cache Components is on in `next.config.js`), and build URLs from `POKEAPI_BASE_URL` in `@repo/config/api`. Server Components call them directly. Paginated lists keep the current page in the `?page=` query param (page 1 is the bare path), so every page is its own server-rendered URL and cache entry.

Current features:

| App       | Feature | Route      | What it does                    |
| --------- | ------- | ---------- | ------------------------------- |
| `pokemon` | `list`  | `/`        | Pokémon library: rendered on the server, numbered pagination via `?page=`, Original / Custom chips via `?source=custom`, search via `?q=`: Original pages with PokeAPI's `limit` and `offset`, and searches by filtering the cached full list by name, because pokeapi.co has no search, Custom filters the JSON library by name, skeleton and error states |
| `pokemon` | `detail` | `/pokemon/[name]` | One Pokémon: artwork, types, abilities, base stats; rendered on the server, with skeleton, not-found and error states |
| `pokemon` | `detail` | `/pokemon/custom/[identifier]` | One custom Pokémon, looked up by its slug in the JSON library, marked Custom |
| `pokemon` | `add`   | `/add`     | Add a Pokémon (name, one or two types, up to three abilities, base stats): TanStack Form validated in the browser and again in a server action (zod schema plus a name check against PokeAPI and the custom library); works without JavaScript; saved to `apps/pokemon/data/custom-pokemon.json` (git-ignored; override with `CUSTOM_POKEMON_FILE`) |
| `pokemon` | `favorites` | `/favorites` | Favorite Pokémon, newest first, each with a button to remove it. The bookmark button on every Pokémon card adds or removes a favorite; saved to `apps/pokemon/data/favorite-pokemons.json` (git-ignored; override with `FAVORITE_POKEMON_FILE`) |
| `berries` | `list`  | `/berries` | Berry library: rendered on the server, Original / Custom chips and search that work as in the Pokémon list, numbered pagination, skeleton and error states |
| `berries` | `detail` | `/berries/[name]` | One berry: sprite, properties, held effect, flavor profile, Natural Gift; with skeleton, not-found and error states |
| `berries` | `detail` | `/berries/custom/[identifier]` | One custom berry, looked up by its slug in the JSON library, marked Custom |
| `berries` | `add`   | `/berries/add` | Add a berry (name, firmness, size and growth, effect trigger and text, five flavor potencies, Natural Gift type and power): validated the same way as the Pokémon add page, with a name check against PokeAPI and the custom library; works without JavaScript; saved to `apps/berries/data/custom-berries.json` (git-ignored; override with `CUSTOM_BERRY_FILE`) |

### Shared dependencies

Versions of shared dependencies (React, Next.js, TypeScript, `@types/*`, Biome, Turbo) live in the
`catalog` in [`pnpm-workspace.yaml`](./pnpm-workspace.yaml). Packages reference them with
`"<name>": "catalog:"`; bump a version there to upgrade it everywhere.

### Utilities

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [Tailwind CSS](https://tailwindcss.com/) v4 for styling; tokens such as `bg-surface`, `text-text-secondary`, `rounded-md` and `font-mono` come from `@repo/tailwind-config`
- [Biome](https://biomejs.dev/) for linting and formatting (`pnpm lint`, `pnpm format`), configured in [`biome.json`](./biome.json)
- [Vitest](https://vitest.dev/) for unit tests (`pnpm test`); each package runs its own `*.test.ts` files so Turborepo can cache them, and `pnpm --filter <package> test:watch` reruns one package's tests on change

## Getting started

Requires Node.js 24 or later and [pnpm](https://pnpm.io/). Run everything from the repository root.

```sh
pnpm install
pnpm dev
```

Every environment variable is optional. To override a default, copy the app's `.env.example` to `.env.local` in the same folder (`apps/pokemon` or `apps/berries`) and edit it.

Then open <http://localhost:3000>; the berries app is at <http://localhost:3000/berries>.

| Command            | What it does                                |
| ------------------ | ------------------------------------------- |
| `pnpm dev`         | Start both apps in development              |
| `pnpm build`       | Build both apps                             |
| `pnpm test`        | Run the unit tests                          |
| `pnpm lint`        | Check linting and formatting with Biome     |
| `pnpm format`      | Apply Biome's fixes                         |
| `pnpm check-types` | Type-check every app and package            |

To run a task for one app or package, use a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters), e.g. `pnpm build --filter=berries`.

## Docker

Runs production builds of both apps, without Node.js or pnpm on your machine:

```sh
docker compose up --build
```

Then open <http://localhost:3000>. The berries app is at <http://localhost:3000/berries>; its container has no port of its own on your machine. If port 3000 is taken, pick another one with `POKEMON_PORT=3100 docker compose up --build`.

- One [`Dockerfile`](./Dockerfile) builds either app, chosen with the `APP` build argument.
- `BERRIES_URL` is a build argument, because Next.js resolves rewrites at build time. Rebuild after changing it.
- Custom Pokémon, custom berries and favorites are kept in Docker volumes, separate from the `data/` folders `pnpm dev` uses. `docker compose down` keeps them; `docker compose down --volumes` deletes them.
