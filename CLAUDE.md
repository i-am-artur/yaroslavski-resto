# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

QR-menu and ordering site for the restaurant "Ярославський". It is a pnpm + Turborepo monorepo. Nearly all work happens in `apps/web`. `apps/docs` is the untouched Turborepo starter. The root README is also the stock starter text (it mentions a `@repo/ui` package that doesn't exist), so don't rely on it.

## Commands

Run from the repo root unless noted. Package manager is pnpm (`pnpm@8.15.6`).

- `pnpm install`: also runs `panda codegen` (the `prepare` script) to generate the git-ignored `styled-system/` dirs. If `styled-system` imports fail, run `pnpm --filter web prepare`.
- `pnpm --filter web dev`: dev server (Turbopack). The site is served under the base path: `http://localhost:3000/assortment/`.
- `pnpm build`: static export to `apps/web/out`.
- `pnpm lint`: runs `next lint` in each app and `eslint` in `packages/shared`.
- `pnpm --filter web check-types`: **the only type check.** `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `pnpm build` passes with type errors.
- `pnpm format`: Prettier on `**/*.{ts,tsx,md}`.
- There is no test framework.

## Architecture (apps/web)

**Static export under a base path.** `next.config.mjs` uses `output: 'export'`, `basePath: '/assortment'` and `trailingSlash`. The base path is also exposed as `process.env.basePath`, and raw `fetch` calls prefix it by hand (`${process.env.basePath}/assets/...`). Do the same for any new fetch. The app has no server runtime, so no API routes or server-side data fetching at request time.

**Entry and routing.** QR codes link to `/assortment/?tableId=N` (dine-in) or `/assortment/?isDelivery=1` (delivery). `app/(index)/_components/ClientPage.tsx` overwrites the saved context, then `router.replace`s to the categories page. A `tableId` found in `tables.json` gives eat-in plus a table session (it wins over `isDelivery`), `isDelivery=1` gives delivery, and anything else, including no parameters, gives eat-in with no table. `app/[slug]/` (`slug` is `ua` or `en`, from `generateStaticParams`) holds `categories`, `(base)/menu`, `(base)/basket` and `(base)/privacyPolicy`. The root `app/layout.tsx` renders `<html>`/`<body>` (Next requires that; dev shows "Missing required html tags" otherwise). Because it can't read `[slug]`, `[slug]/_components/HtmlLang.tsx` sets `<html lang>` on the client.

**Client-side state (React contexts, persisted in localStorage).**
- `src/app/context/AppContext.tsx` (root layout) holds the ordering `mode` (`eat-in` | `delivery`, chosen with the `ModeSwitch` on the menu and basket pages), an optional QR `tableSession` and the category list. Its actions (`setMode`, `startTableSession`, `endTableSession`) also write localStorage (`src/localStorage/*`). A table session lasts exactly 1h from the scan (`TABLE_SESSION_MS`) and is not extended by activity. A 30s clock ends it while the page is open, which also empties the eat-in cart. In delivery mode, categories without `delivery: true` are filtered out.
- Components read `useOrderingContext()` (same file) for `canOrder`, `canCallWaiter`, `prices(product)` and `assertTableValid()` instead of combining raw state. `Order` and `CallService` call `assertTableValid()` before sending anything to Telegram.
- `app/[slug]/(base)/_components/CartContext.tsx` keeps one cart per mode (`qrCartItems` for eat-in, `deliveryCartItems`; see `src/localStorage/cart.ts`), each with a 7-day expiry, and exposes only the active mode's cart.
- `menu/_components/context/Context.tsx` holds the current `?cat1=` category. `useStructuredData` fetches that category's JSON and builds the category/sub-category tree.
- Ordering is possible in delivery mode, or in eat-in mode with a valid table session (`canOrder`). The waiter call needs eat-in plus a valid table. `Prices.tsx` stores the selected size (`capacity`) and resolves the price from the active mode's list.

**Menu data is static JSON, not a backend.** This is where most changes land, such as price edits.
- `public/assets/menuData/categories.json`: category tree (`id`, `parentId`, `delivery`, `name.{ua,en}`).
- `public/assets/menuData/<topLevelCategoryId>.json`: the product array for that category, fetched client-side. A product has `categories[]` (ids), `name` and `description` as `{ua,en}`, `price.qr[]` plus optional `price.delivery[]` (each `{capacity, value}`), `capacityUnit` (`g|ml|ball|qty`, see `src/product/utils.ts`) and `image` (a file in `public/assets/products/images/`).
- A product only appears if its `categories` ids match entries in `categories.json`. In delivery mode the `price.delivery` array is shown instead of `price.qr`, so a product with no `price.delivery` has no price for delivery.
- The sibling `*.js` files and `categories copy.json` are not imported by app code. `public/assets/tables.json` maps `tableId` to a table name.

**Order submission.** `basket/_components/Order.tsx` builds a plain-text (Ukrainian) message and POSTs it through `src/services/service.ts` to `${basePath}/test.php`. That PHP script is deployed next to the static export and relays the message to a Telegram chat. For local testing, `service.ts` has a commented-out switch to `http://localhost/assortment/test.php`.

**Styling.** Panda CSS, with the shared config in `packages/shared/src/styles/panda/config.ts` (tokens, recipes `button`/`card`/`stack`, global CSS, breakpoints). Each app's `panda.config.ts` spreads it and sets its own `include` globs. Import `css`/`cx`/`stack`/`button` from the generated `styled-system` (the app's own, or `@repo/shared/styled-system/...`). Spacing tokens are `box|item|unit|side` with `.h` / `.v` (for example `columnGap: 'box.h'`). styled-components is also wired up (root layout registry, `compiler.styledComponents`) but is barely used.

**i18n.** Languages are listed in `src/languages/data.ts` (`id` is the URL slug `ua`/`en`/`es`; `htmlLang` is the BCP 47 code, `uk` for Ukrainian). UI strings live in `src/languages/translation/app/<area>/<lang>.ts`: `ua.ts` defines the object and its type, `en.ts` uses `satisfies`. Server pages load their area with a dynamic `import()` keyed on `[slug]`. Client components call `useLanguage()` (`src/languages/LanguageContext.tsx`) for `{ lang, t }`, where `t` is the `common` dictionary that `[slug]/layout.tsx` provides. Render menu data text with `localized(value, lang)` (`src/languages/utils.ts`), which falls back to `ua` when the requested language is empty. Fill in `name.en`/`.es` and `description.en`/`.es` when adding products. There is no Spanish privacy policy; `es` shows the English one. The chosen language is saved in localStorage, and the QR entry redirect uses it. The Telegram messages (order and waiter call) go to staff and stay in Ukrainian whatever the UI language, so keep `name.ua` and `capacityUnit(..., 'ua')` there.

## Conventions

Prettier is configured in `.prettierrc`: single quotes (`jsxSingleQuote` too), semicolons, `printWidth` 90, `trailingComma: es5`, LF. Match it.
