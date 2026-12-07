# Proposal

## Why

In delivery mode, eat-in prices go into the cart and the Telegram order while the product card shows delivery prices. The visitor's context is stored as two unrelated flags (`table`, `delivery`), which allows contradictory states. As a result, `?isDelivery=0` turns delivery on, a table and delivery can both be active, and delivery mode never expires. Visitors also have no way to choose between eating in and delivery, and a QR table session stays valid for 24 hours, long after the guest has left.

## What Changes

- Replace the `table` + `delivery` flags with two independent concepts: an ordering **mode** (`eat-in` | `delivery`) chosen by the visitor, and an optional **table session** that only a QR scan creates.
- Entry page (`/assortment/`) parses its query strictly and sets both concepts:
  - `?tableId=N`, where N is in `tables.json`: eat-in mode with a table session.
  - `?isDelivery=1`: delivery mode.
  - Anything else, including `?isDelivery=0` and unknown table ids: eat-in mode with no table session.
- Add an **Eat-in | Delivery** switch to the options bar on the menu and basket pages, placed before "Call a waiter" and the basket button. Every visitor sees it, so website visitors can place delivery orders too.
- **BREAKING (behaviour):** a table session expires exactly **1 hour** after the QR scan. Activity does not extend it. It is checked on load, on a timer while the page is open, and before an order or waiter call is sent. On expiry the table and the eat-in cart are cleared and the visitor is asked to scan the QR code again.
- Ordering is allowed in delivery mode, or in eat-in mode with a valid table session. The waiter call is available only in eat-in mode with a valid table session. Eat-in without a table session shows the menu plus a hint to scan the QR code.
- Fix the price bug: prices always come from the active mode (`price.qr` for eat-in, `price.delivery` for delivery). The cart stores the selected size, so an item can never carry the other mode's price.
- Eat-in and delivery keep separate carts. Switching modes shows the other cart and keeps both.

## Capabilities

### New Capabilities
- `ordering-mode`: how the visitor's ordering context is determined and used. This covers entry-URL detection, the eat-in/delivery switch, the QR table session and its 1-hour expiry, what each context allows (basket, waiter call, delivery categories), mode-specific prices, and the separate carts for each mode.

### Modified Capabilities
<!-- none: no existing specs in openspec/specs/ -->

## Impact

- Entry: `apps/web/app/(index)/_components/ClientPage.tsx`.
- State: `apps/web/src/app/context/AppContext.tsx`, `apps/web/src/localStorage/table.ts`, `apps/web/src/localStorage/isDelivery.ts` (replaced by a mode store).
- Cart: `apps/web/app/[slug]/(base)/_components/CartContext.tsx`.
- Menu: `menu/_components/Options.tsx`, `products/_product/Prices.tsx`, `Product.tsx`, `ShowBasket.tsx`, `src/ui/buttons/CallService.tsx`, `categories/_components/Categories.tsx`.
- Basket: `basket/_components/ClientPage.tsx`, `Order.tsx`.
- i18n: new strings in `src/languages/translation/app/common/{ua,en,es}.ts`.
- Saved localStorage data: the `isDelivery` key is replaced. Old `table` entries without a valid scan time are discarded. Telegram messages stay in Ukrainian and keep their format.
- No backend, menu JSON or `test.php` changes.
