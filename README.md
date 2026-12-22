# explore-pokemon

A Turborepo + pnpm monorepo.

## What's inside?

### Apps and Packages

- `pokemon`: a [Next.js](https://nextjs.org/) app (port 3000)
- `berries`: a [Next.js](https://nextjs.org/) app (port 3001)
- `@repo/ui`: React components shared by both apps, built from the design's components: `button`, `badge`, `item-card` (library card and its skeleton), `stat-row`, `skeleton`, `error-state`, `page-header`, `back-link`, `navbar`, `filter-chip` (a link styled as a toggle chip), `pagination` (numbered page links driven by the `?page=` query param, with `parsePageParam` and `getPageHref` helpers), and the form pieces both add pages use: `form-section`, `form-field`, `input`, `select`, `textarea`, `stat-input`, `alert`. Icons come from `lucide-react`; `back-link` uses `next/link`, so `next` is a peer dependency
- `@repo/tailwind-config`: Tailwind CSS v4 setup and the Dexlib design tokens (`src/theme.css`), mirrored from `pokemon-design.pen`. The palette is monochrome: status colors (`success`, `warning`, `danger`) are for messages only
- `@repo/form`: framework-free form helpers shared by both add pages: turning schema issues into TanStack field errors, deciding which errors to show, and the save banner text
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
- Import with the `@/*` alias, which maps to `src/*`: `import { TypeList } from "@/features/list/components/type-list"`.
- Data fetching goes in `api/`, never inline in components. Fetchers use `fetch` inside a `"use cache"` function with a `cacheLife` profile (Cache Components is on in `next.config.js`), and build URLs from `POKEAPI_BASE_URL` in `@repo/config/api`. Server Components call them directly. Paginated lists keep the current page in the `?page=` query param (page 1 is the bare path), so every page is its own server-rendered URL and cache entry.

Current features:

| App       | Feature | Route      | What it does                    |
| --------- | ------- | ---------- | ------------------------------- |
| `pokemon` | `list`  | `/`        | Pokémon library: rendered on the server, numbered pagination via `?page=`, Original / Custom chips via `?source=custom`, search via `?q=`: Original pages with PokeAPI's `limit` and `offset`, and searches by filtering the cached full list by name, because pokeapi.co has no search, Custom filters the JSON library by name, skeleton and error states |
| `pokemon` | `detail` | `/pokemon/[name]` | One Pokémon: artwork, types, abilities, base stats; rendered on the server, with skeleton, not-found and error states |
| `pokemon` | `detail` | `/pokemon/custom/[identifier]` | One custom Pokémon, looked up by its slug in the JSON library, marked Custom |
| `pokemon` | `add`   | `/add`     | Add a Pokémon (name, one or two types, up to three abilities, base stats): TanStack Form validated in the browser and again in a server action (zod schema plus a name check against PokeAPI and the custom library); works without JavaScript; saved to `apps/pokemon/data/custom-pokemon.json` (git-ignored; override with `CUSTOM_POKEMON_FILE`) |
| `berries` | `list`  | `/berries` | Berry library: rendered on the server, Original / Custom chips and search that work as in the Pokémon list, numbered pagination, skeleton and error states |
| `berries` | `detail` | `/berries/[name]` | One berry: sprite, properties, held effect, flavor profile, Natural Gift; with skeleton, not-found and error states |
| `berries` | `add`   | `/berries/add` | Add a berry (name, firmness, size and growth, effect trigger and text, five flavor potencies, Natural Gift type and power): validated the same way as the Pokémon add page, with a PokeAPI name check; works without JavaScript; nothing is persisted yet |

### Shared dependencies

Versions of shared dependencies (React, Next.js, TypeScript, `@types/*`, Biome, Turbo) live in the
`catalog` in [`pnpm-workspace.yaml`](./pnpm-workspace.yaml). Packages reference them with
`"<name>": "catalog:"`; bump a version there to upgrade it everywhere.

### Utilities

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [Tailwind CSS](https://tailwindcss.com/) v4 for styling; tokens such as `bg-surface`, `text-text-secondary`, `rounded-md` and `font-mono` come from `@repo/tailwind-config`
- [Biome](https://biomejs.dev/) for linting and formatting (`pnpm lint`, `pnpm format`), configured in [`biome.json`](./biome.json)
- [Vitest](https://vitest.dev/) for unit tests (`pnpm test`); each package runs its own `*.test.ts` files so Turborepo can cache them, and `pnpm --filter <package> test:watch` reruns one package's tests on change

### Build

To build all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo build
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo build
pnpm exec turbo build
pnpm exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo build --filter=berries
```

Without global `turbo`:

```sh
npx turbo build --filter=berries
pnpm exec turbo build --filter=berries
pnpm exec turbo build --filter=berries
```

### Develop

To develop all apps and packages, run the following command:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo dev
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo dev
pnpm exec turbo dev
pnpm exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo dev --filter=pokemon
```

Without global `turbo`:

```sh
npx turbo dev --filter=pokemon
pnpm exec turbo dev --filter=pokemon
pnpm exec turbo dev --filter=pokemon
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo login
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo login
pnpm exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
pnpm exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)
