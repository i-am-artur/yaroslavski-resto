# Tasks

The repo has no test framework. Each task is verified with `pnpm --filter web check-types` plus a manual check against `pnpm --filter web dev` at `http://localhost:3000/assortment/`. Use DevTools > Application > Local Storage to inspect and backdate stored values.

## 1. State model and storage (D1, D3)

- [ ] 1.1 Rework `src/localStorage/table.ts`: store `{id, name, scannedAt}`, export `TABLE_SESSION_MS = 60 * 60 * 1000`, read legacy entries as `scannedAt ?? time`, and add `isTableSessionValid(session, now)`. Verify that check-types passes.
- [ ] 1.2 Replace `src/localStorage/isDelivery.ts` with `src/localStorage/orderingMode.ts` (key `orderingMode`, values `'eat-in' | 'delivery'`, default `'eat-in'`). Also add a cleanup that removes the legacy `isDelivery` key. Verify that check-types passes and no imports of `isDelivery.ts` remain (search for them with grep).
- [ ] 1.3 Refactor `src/app/context/AppContext.tsx` to hold `mode`, `tableSession`, `now` and `tableExpired`, with actions `setMode`, `startTableSession` and `endTableSession` that write state and storage together. Hydrate from storage on mount, filter categories by `mode === 'delivery'`, and drop the 24h logic. Verify that check-types passes.
- [ ] 1.4 Add the expiry clock to `AppContext`: a 30s `setInterval` while a session exists, plus a refresh on `visibilitychange`. On expiry, call `endTableSession()` and set `tableExpired`. Verify by setting `table.scannedAt` in localStorage to 59 minutes ago and waiting about 90s on the menu page: the waiter call and basket disappear without a reload.
- [ ] 1.5 Add `useOrderingContext()` (next to `AppContext`) returning `mode`, `tableSession`, `isTableValid`, `canOrder`, `canCallWaiter`, `prices(product)`, `tableExpired` and `assertTableValid()`, as defined in D2. Verify that check-types passes.

## 2. Entry page (D7)

- [ ] 2.1 Rewrite `app/(index)/_components/ClientPage.tsx` to use the D7 precedence through the context actions, with no direct localStorage writes, then redirect. Verify each case in the browser:
  - `?tableId=1` (an id from `tables.json`): eat-in with a table.
  - `?tableId=999`: eat-in, no table.
  - `?isDelivery=1`: delivery, table cleared.
  - `?isDelivery=0`: eat-in.
  - no parameters: eat-in, table cleared.
  - `?tableId=1&isDelivery=1`: eat-in with a table.

## 3. Carts (D5)

- [ ] 3.1 Refactor `app/[slug]/(base)/_components/CartContext.tsx` to keep a cart record keyed by mode, stored in `qrCartItems` and `deliveryCartItems`. Expose only the active cart through the unchanged `cartItems` and `setCartItems` API, apply the 7-day expiry to each cart, and empty the eat-in cart when `tableSession` becomes null. Verify by adding a dish in eat-in, switching to delivery, adding another, and switching back: each basket shows only its own dish, and an empty delivery cart never shows eat-in items.

## 4. Prices (D4)

- [ ] 4.1 Update `products/_product/Prices.tsx` to take its list from `prices(product)`, store `selectedCapacity`, default to the first size, compare the highlight by `capacity`, and use `canOrder` from the hook. Verify in delivery mode that a single-size product whose delivery price differs from its eat-in price adds the delivery price to the basket. Then, with a multi-size product, check that the first size is highlighted and is what gets added.
- [ ] 4.2 Update `products/_product/Product.tsx` to take its price list from `prices(product)`. Verify that products without `price.delivery` are hidden in delivery mode and shown in eat-in.

## 5. Mode switch and notices (D6)

- [ ] 5.1 Add `modeSwitch.{eatIn, delivery}` and `tableSession.{scanToOrder, expired}` to `src/languages/translation/app/common/ua.ts`, plus `en.ts` and `es.ts` (which use `satisfies`). Verify that check-types passes.
- [ ] 5.2 Create `src/ui/buttons/ModeSwitch.tsx`, a segmented Eat-in | Delivery control built from the `button` recipe that calls `setMode` and highlights the active mode. Verify that clicking it switches the categories and prices and that the choice survives a reload.
- [ ] 5.3 Update `menu/_components/Options.tsx` so the row always renders: `ModeSwitch` first, then `CallService` when `canCallWaiter`, then `ShowBasket` when `canOrder` (keeping the Jan 1–2 rule). Show the scan-QR notice, or the expired notice when `tableExpired`, in eat-in mode with no valid table. Verify all three contexts in the browser at mobile and desktop widths.
- [ ] 5.4 Add `ModeSwitch` and the same notice to `basket/_components/ClientPage.tsx`, and replace the flag checks with `canOrder` and `mode === 'delivery'` (for the contact form). Verify that the basket page switches carts and shows or hides the contact form when the mode changes.

## 6. Action guards and remaining consumers (D2, D3)

- [ ] 6.1 Update `src/ui/buttons/CallService.tsx` to render only when `canCallWaiter`, and to call `assertTableValid()` before `telegramMessage`, showing the expired notice instead of sending. Verify by backdating `scannedAt` to 61 minutes ago without reloading, then tapping "Call a waiter": DevTools > Network shows no POST to `test.php`.
- [ ] 6.2 Update `basket/_components/Order.tsx` to use `mode` from the hook, and in eat-in mode to call `assertTableValid()` before sending. Verify that an eat-in order after a backdated expiry sends nothing, and that a delivery order still sends with the delivery prices and total.
- [ ] 6.3 Update `ShowBasket.tsx` and `categories/_components/Categories.tsx` to use the hook. Then confirm with grep that no `delivery?.isDelivery` or `table?.id` references remain under `apps/web`, and that check-types passes.

## 7. Documentation and integration check

- [ ] 7.1 Update the "Entry and routing" and "Client-side state" sections of `CLAUDE.md` to describe mode + table session, the 1h expiry, the switch and the per-mode carts. Remove the note about `isDelivery=0`. Verify that the text matches the implemented behaviour.
- [ ] 7.2 Run `pnpm --filter web check-types`, `pnpm lint` and `pnpm build`, and confirm that all three pass. Then go through every scenario in `specs/ordering-mode/spec.md` once against the built `out/` and confirm each one.

## Workflow follow-up

- Archive the change with `openspec archive fix-visitor-source-and-prices` after review.
