# Design

## Context

The motivation is in `proposal.md` (Why), and the behaviour is in `specs/ordering-mode/spec.md`.

The app is a static export with no server. All visitor state lives in React context backed by localStorage. Today:

- `AppContext` (root layout) holds `table: {id, name, time} | null` and `delivery: {isDelivery, time} | null` as two independent states. On mount it rehydrates them from the `table` and `isDelivery` localStorage keys. The table expires after 24h, and delivery never expires.
- The entry page `(index)/_components/ClientPage.tsx` parses the query. It writes both keys and both context states in its own effect, then redirects. Child effects run before parent effects, so localStorage is already written when `AppContext` rehydrates. The behaviour depends on that ordering, which is fragile.
- Every consumer works out "can order" for itself as `table?.id || delivery?.isDelivery`. The checks live in `Options`, `ShowBasket`, `Prices`, basket `ClientPage`, `Order` and `CallService`.
- `Prices` keeps `selectedPrice` as a price object and initialises it from `price.qr[0]` whatever the mode. That is the source of the price bug.
- `CartContext` (`[slug]/(base)` layout) picks `qrCartItems` or `deliveryCartItems` from the flags. When the mode changes and the target key is empty, it doesn't reset its state.

## Goals / Non-Goals

**Goals:**
- Keep a single source of truth for mode and table session, with persistence handled in one place.
- Derive every permission (can order, can call a waiter, which price list) from one hook, so components don't recombine flags.
- Make it impossible for a cart line to hold a price from the other mode.
- Detect expiry without a reload.

**Non-Goals:**
- No server-side validation of table sessions. A static site can't enforce it, and a determined user can edit localStorage. The goal is to stop honest stale sessions, not to prevent abuse.
- No change to the Telegram message wording or format, the menu JSON schema, or `test.php`.
- No change to the Jan 1–2 rule that hides the delivery basket.

## Decisions

### D1. State model: `mode` + optional `tableSession`

```
mode:          'eat-in' | 'delivery'
tableSession:  { id: number; name: string; scannedAt: number } | null
```

`AppContext` exposes the raw state plus action functions: `startTableSession(table)`, `endTableSession()` and `setMode(mode)`. Each action updates React state and localStorage together, so no consumer writes localStorage directly. The entry page calls these actions and no longer writes storage itself, which removes the dependency on effect order.

*Alternative considered:* a single discriminated `source` union (`table | delivery | view`). It was rejected once the visitor could switch modes. A QR guest who switches to delivery must keep their table session for switching back, so mode and table session are orthogonal.

### D2. One derived hook: `useOrderingContext()`

The hook returns `{ mode, tableSession, isTableValid, canOrder, canCallWaiter, prices(product), tableExpired }`:

- `isTableValid = tableSession && now - scannedAt < 60 min`
- `canOrder = mode === 'delivery' || (mode === 'eat-in' && isTableValid)`
- `canCallWaiter = mode === 'eat-in' && isTableValid`
- `prices(product) = mode === 'delivery' ? product.price.delivery ?? [] : product.price.qr`
- `tableExpired` is true after an expiry this visit. It picks the notice text: "session expired, scan again" rather than "scan the QR to order".

`Options`, `ShowBasket`, `Prices`, `Product`, `CallService`, basket `ClientPage`, `Order` and `Categories` all switch to this hook. The category filter in `AppContext` keys off `mode === 'delivery'`.

### D3. Expiry: a clock in context, plus a guard before sending

`AppContext` keeps a `now` state, refreshed every 30 seconds by `setInterval` and also on `visibilitychange`, because phones suspend timers in background tabs. When `now` passes `scannedAt + 60min`, an effect calls `endTableSession()`, which also clears the eat-in cart (D5), and sets `tableExpired`.

`Order` and `CallService` also call a synchronous `assertTableValid()` (it compares against `Date.now()`) before calling `telegramMessage`. That way an action taken between ticks can't slip through. The 30-second tick meets the spec's "within one minute".

The duration is one constant (`TABLE_SESSION_MS = 60 * 60 * 1000`) in the table storage module.

*Alternative considered:* checking only on load and on actions. It was rejected because the spec requires the UI to update while the page stays open.

### D4. Prices: store the selected capacity, resolve against the active list

`Prices` keeps `selectedCapacity` (the `capacity` value) and derives `selected = list.find(p => p.capacity === selectedCapacity) ?? list[0]`, where `list = prices(product)`. The highlight compares `capacity`, not `value`.

"Add to order" stores `selectedPrice: selected`, so the cart line keeps the object taken from the active mode's list at add time. The cart line shape is unchanged, so `Order`, `Total` and `Products` need no changes. A wrong-mode price can't enter a cart, because each cart only accepts additions while its own mode is active (D5).

*Alternative considered:* storing only the capacity in the cart and resolving the price at checkout. It was rejected because it would change the cart line shape that the basket components read, for no real benefit.

### D5. Carts: one record keyed by mode

`CartContext` holds `carts: { 'eat-in': Cart; delivery: Cart }`, where `Cart = { items; time }`. It exposes `cartItems` and `setCartItems` for the **active** mode only, so the existing consumer API stays the same. On mount it loads both carts. Each is emptied if `time` is older than 7 days.

Each cart is written to its own key whenever it changes. The existing keys, `qrCartItems` (eat-in) and `deliveryCartItems`, are kept so that saved carts survive the upgrade. `endTableSession()` empties the eat-in cart. `CartContext` sits under `AppContext`, so it watches `tableSession` becoming null.

This fixes the carry-over bug: switching modes changes which entry is read, not the contents of a single shared state.

### D6. Mode switch UI

There is a new `src/ui/buttons/ModeSwitch.tsx`, a two-button segmented control built from the existing `button` recipe. The active mode uses `variant: 'solid'` and the inactive one is outlined. It sits first in the options bar row in `menu/_components/Options.tsx`, and at the top of the basket page. Labels go in `common.modeSwitch.{eatIn, delivery}`. The "scan the QR" and "session expired" notices go in `common.tableSession.{scanToOrder, expired}`, translated into ua, en and es (`en`/`es` use `satisfies CommonT`).

The `Options` row now always renders: the switch is always shown, while the waiter call and basket follow `canCallWaiter` and `canOrder`.

### D7. Entry-page parsing precedence

1. If `tableId` parses to an integer that is in `tables.json`: `setMode('eat-in')` and `startTableSession(...)`.
2. Else if `isDelivery === '1'`: `setMode('delivery')` and `endTableSession()`.
3. Else: `setMode('eat-in')` and `endTableSession()`.

A valid table wins over `isDelivery`, because a physical QR at a table is the stronger signal.

## Risks / Trade-offs

- [The device clock is wrong or changes] → Expiry uses wall-clock `Date.now()`. A guest who moves the clock back keeps the session longer. This is acceptable given the non-goal on enforcement.
- [Old localStorage data after deploy] → The old `isDelivery` key is deleted on mount, and those visitors default to eat-in until they use the switch or the delivery link. Old `table` entries carry `time` rather than `scannedAt`. They are read with `scannedAt ?? time`, so a session older than 1h simply expires.
- [A visitor in eat-in without a table thinks ordering is broken] → The persistent "scan the QR code at your table to order" hint in the options bar explains it.
- [Static prerender has no `window`] → Storage helpers keep their `typeof window` guards. Context starts with `mode: 'eat-in'` and `tableSession: null`, then hydrates on mount. There may be a brief first-paint flash of eat-in pricing before a delivery visitor's mode loads, the same as today's behaviour.
- [The 30s interval runs on every page] → The cost is negligible. It runs only while a table session exists.

## Migration Plan

This is a client-only change, deployed with a normal `pnpm build` and upload. Rollback means redeploying the previous `out/`. The new code ignores the old `isDelivery` key, and the old code treats the absent key as "not delivery", so rolling back loses at most the remembered mode.
