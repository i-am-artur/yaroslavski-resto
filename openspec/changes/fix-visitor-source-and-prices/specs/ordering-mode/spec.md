# Spec Delta

## Purpose

Determines the visitor's ordering context: whether they are eating in or ordering delivery, and whether they are at a known table. Defines what the menu and basket let them do in each context, so prices, carts, ordering and waiter calls always match it.

## ADDED Requirements

### Requirement: Entry URL sets the ordering context
When the visitor opens the entry page, the system SHALL read its query parameters, replace any previously saved context, and then redirect to the categories page in the saved language. A `tableId` that matches a table in the table list SHALL select eat-in mode and start a table session. Otherwise, `isDelivery=1` SHALL select delivery mode. Any other input SHALL select eat-in mode with no table session.

#### Scenario: QR code with a known table
- **WHEN** the visitor opens `/assortment/?tableId=5` and table 5 exists in the table list
- **THEN** the mode is eat-in, a table session for table 5 starts at the current time, and the visitor is redirected to the categories page

#### Scenario: QR code with an unknown table
- **WHEN** the visitor opens `/assortment/?tableId=999` and table 999 does not exist
- **THEN** the mode is eat-in, no table session exists, and no error is shown

#### Scenario: Delivery link
- **WHEN** the visitor opens `/assortment/?isDelivery=1`
- **THEN** the mode is delivery and any previous table session is cleared

#### Scenario: Delivery flag set to zero
- **WHEN** the visitor opens `/assortment/?isDelivery=0`
- **THEN** the mode is eat-in with no table session

#### Scenario: Website link without parameters
- **WHEN** the visitor opens `/assortment/` with no query parameters
- **THEN** the mode is eat-in, any previous table session is cleared, and only the menu is available

#### Scenario: Both parameters present
- **WHEN** the visitor opens `/assortment/?tableId=5&isDelivery=1` and table 5 exists
- **THEN** the mode is eat-in with a table session for table 5, and delivery is not active

### Requirement: Visitor can switch between eat-in and delivery
The menu and basket pages SHALL show an Eat-in | Delivery switch to every visitor, placed before the waiter-call and basket controls, with the active mode highlighted. Switching SHALL change the mode immediately and keep it across page loads. It SHALL NOT create, end or extend a table session.

#### Scenario: Website visitor switches to delivery
- **WHEN** a visitor with no table session selects Delivery
- **THEN** the delivery categories, delivery prices and the delivery basket become available

#### Scenario: QR guest switches to delivery and back
- **WHEN** a visitor with a valid table session selects Delivery and later selects Eat-in again within the session
- **THEN** the table session is still valid and the waiter call and eat-in basket are available again

#### Scenario: Mode is remembered
- **WHEN** the visitor selects Delivery and later opens a menu page directly, without using the entry page
- **THEN** the mode is still delivery

### Requirement: Table session expires one hour after the QR scan
A table session SHALL be valid for exactly 60 minutes from the QR scan. Browsing, switching modes or ordering SHALL NOT extend it. Only a new QR scan starts a new session.

#### Scenario: Within the hour
- **WHEN** the visitor scanned the QR code 59 minutes ago
- **THEN** the table session is valid

#### Scenario: After the hour
- **WHEN** the visitor scanned the QR code 61 minutes ago
- **THEN** the table session is no longer valid

#### Scenario: Rescanning starts a new session
- **WHEN** a visitor whose session expired scans the table QR code again
- **THEN** a new 60-minute table session starts

### Requirement: Expiry is detected while the visitor uses the site
The system SHALL check whether the table session has expired when a page loads, periodically while a page is open, and before it sends an eat-in order or a waiter call. When the session has expired, the system SHALL end it, empty the eat-in cart, hide the waiter call and eat-in ordering, tell the visitor to scan the table QR code again, and SHALL NOT send the order or call.

#### Scenario: Expired before page load
- **WHEN** the visitor opens a menu page 2 hours after scanning the QR code
- **THEN** no table session exists, the eat-in cart is empty, and the waiter call is not shown

#### Scenario: Expires while the page is open
- **WHEN** the visitor keeps the menu page open past 60 minutes from the scan
- **THEN** within one minute the waiter call and eat-in basket disappear and a "scan the QR code again" message is shown, without a reload

#### Scenario: Order submitted after expiry
- **WHEN** the visitor taps "Place order" in eat-in mode after the session has expired
- **THEN** no order is sent to staff and the visitor is told to scan the QR code again

#### Scenario: Waiter call after expiry
- **WHEN** the visitor taps "Call a waiter" after the session has expired
- **THEN** no call is sent to staff and the visitor is told to scan the QR code again

#### Scenario: Delivery cart survives table expiry
- **WHEN** the table session expires while the visitor has items in the delivery cart
- **THEN** the delivery cart keeps its items

### Requirement: Available actions depend on the ordering context
In delivery mode the system SHALL allow adding to the basket and ordering, and SHALL hide the waiter call. In eat-in mode with a valid table session it SHALL allow ordering and the waiter call. In eat-in mode without a valid session it SHALL show the menu only, with a hint to scan the table QR code.

#### Scenario: Eat-in with a valid table
- **WHEN** the mode is eat-in and the table session is valid
- **THEN** "Add to order", the basket and "Call a waiter" are available

#### Scenario: Eat-in without a table
- **WHEN** the mode is eat-in and there is no valid table session
- **THEN** prices are shown without "Add to order", the basket and waiter call are hidden, and a hint asks the visitor to scan the QR code at their table

#### Scenario: Delivery
- **WHEN** the mode is delivery
- **THEN** "Add to order" and the basket are available, the basket asks for delivery contact details, and "Call a waiter" is hidden

### Requirement: Delivery mode shows only delivery categories
In delivery mode the system SHALL list only categories marked for delivery, and only products that have delivery prices. In eat-in mode it SHALL list all categories and every product that has eat-in prices.

#### Scenario: Category not offered for delivery
- **WHEN** the mode is delivery and a category is not marked for delivery
- **THEN** that category is not listed

#### Scenario: Product without delivery prices
- **WHEN** the mode is delivery and a product has no delivery prices
- **THEN** the product is not shown

### Requirement: Prices match the active mode
Displayed prices, the default selected size, the price stored in the cart, the basket total and the order message SHALL all use the active mode's price list: eat-in prices in eat-in mode, delivery prices in delivery mode. When a product has several sizes, the first size SHALL be selected by default, and each size SHALL be selected independently even if two sizes have the same price.

#### Scenario: Single-size product in delivery mode
- **WHEN** the mode is delivery and a product has one size whose delivery price differs from its eat-in price
- **THEN** adding it to the order stores the delivery price, and the basket total and the order sent to staff show the delivery price

#### Scenario: Multi-size product default selection
- **WHEN** a product with several sizes is shown in delivery mode
- **THEN** the first delivery size is highlighted, and adding without choosing a size stores that size at its delivery price

#### Scenario: Sizes with equal prices
- **WHEN** a product has two sizes with the same price and the visitor selects the second
- **THEN** only the second size is highlighted and the second size's capacity is stored

### Requirement: Each mode keeps its own cart
The system SHALL keep separate carts for eat-in and delivery, and show only the active mode's cart. Switching modes SHALL NOT move, merge or delete items. A cart unchanged for 7 days SHALL be emptied. The eat-in cart SHALL also be emptied when the table session ends.

#### Scenario: Switching keeps both carts
- **WHEN** the visitor adds a dish in eat-in mode, switches to delivery, adds another dish, and switches back to eat-in
- **THEN** the eat-in basket contains only the first dish, and the delivery basket still contains only the second

#### Scenario: Switching to an empty cart
- **WHEN** the visitor has items in the eat-in cart and switches to delivery with an empty delivery cart
- **THEN** the basket shows as empty and none of the eat-in items appear in it

#### Scenario: Stale cart
- **WHEN** the visitor returns to a cart last changed more than 7 days ago
- **THEN** that cart is empty
