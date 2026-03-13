# Fruit Shop Prototype Instructions

## Source: VibeCodingPRD.md

# Copilot Agent-Optimized PRD: Fruit Shop Prototype (V1)

## 1. Product Summary
- **Product name:** Fruit Shop Prototype
- **Product type:** Static client-side web app
- **Purpose:** Demonstrate a basic online fruit shopping flow with simple UI and navigation
- **Primary audience:** Online shoppers using desktop and phone browsers

## 2. Build Constraints
- Use only HTML, CSS, and JavaScript.
- No backend, no authentication, no payment integration, no database.
- Prototype only: basic functionality and basic styling.
- Must run locally as a static app.

## 3. Required Pages
- Products
- ProductDetails
- ShoppingCart
- Checkout

## 4. Navigation Requirements
- A left-side navigation menu must allow moving between all required pages.
- Navigation must work on desktop and phone widths.
- If viewport width is below 600px, nav labels collapse to 1-2 letter abbreviations.
- Each nav item must display an emoji that matches its destination view.
- In collapsed mode, nav emojis must remain visible and centered horizontally.
- On mobile (viewport below 600px), the nav cart summary is hidden to preserve compact layout.
- Suggested abbreviations:
  - Products: P or Pr
  - ProductDetails: D or PD
  - ShoppingCart: C or SC
  - Checkout: CO or CK

## 5. Functional Requirements

### 5.1 Products Page
- Show all products in the dataset.
- Each product card shows emoji image, product name, and price per unit.
- Each product card includes a quantity selector.
- Each product card includes an Add to Cart action.
- User can open ProductDetails for a selected product.

### 5.2 ProductDetails Page
- Show selected product emoji, name, description, and price per unit.
- Include quantity selector and Add to Cart action.
- Include clear Back to Products action.
- If accessed without a product selected first, show a prompt directing the user to the Products page.

### 5.3 ShoppingCart Page
- Show all cart items.
- For each item show product name, quantity, unit price, and line total.
- Allow quantity updates.
- Allow item removal.
- Show subtotal for the entire cart.

### 5.4 Checkout Page
- Show order summary with product name, quantity, and line totals.
- Show clearly calculated total price.
- Include Process Order action.
- Process Order clears the cart and shows a dedicated order confirmation state/message.

## 6. Data Requirements
- Include exactly 10 fruit products.
- Required product fields:
  - `id`
  - `name`
  - `description`
  - `pricePerUnit`
  - `unit`
  - `emoji`

### 6.1 Product Dataset
1. Red Apple | Crisp and sweet red apple | 1.20 | item | 🍎
2. Banana Bunch | Ripe bananas great for snacks | 0.60 | item | 🍌
3. Orange | Juicy citrus orange rich in vitamin C | 1.00 | item | 🍊
4. Green Grapes | Seedless grapes with refreshing sweetness | 3.50 | lb | 🍇
5. Strawberry Pack | Fresh strawberries ideal for desserts | 4.00 | 12 oz | 🍓
6. Watermelon Slice | Hydrating and sweet watermelon portion | 2.75 | slice | 🍉
7. Pineapple | Tropical pineapple with bright flavor | 3.25 | item | 🍍
8. Peach | Soft and sweet summer peach | 1.80 | item | 🍑
9. Pear | Mild and juicy pear | 1.50 | item | 🍐
10. Mango | Sweet tropical mango | 2.20 | item | 🥭

## 7. UX and Styling Requirements
- Visual style should be simple and attractive, not production-polished.
- Responsive behavior should support large and small screens.
- Typography and spacing should be readable.
- Product list should be easy to scan.
- Buttons and controls should have clear interactive states.
- Layout should prioritize usability over design complexity.

## 8. Technical Behavior Requirements
- Cart line totals and subtotal must update live as quantities change, without re-rendering (preserves input focus).
- Remove action must immediately update totals.
- ProductDetails must render the selected product reliably.
- App must gracefully handle empty cart states.
- App must not require network calls or external APIs for core flow.

## 9. Out of Scope
- User sign-in/sign-up
- Payment processing
- Real order submission
- Backend storage/persistence
- Admin/product management tools

## 10. Acceptance Criteria
- All 4 pages exist and are navigable through left nav.
- Left nav shows an appropriate emoji for each view.
- Products page displays all 10 fruits with emoji, name, and price per unit.
- User can add items with chosen quantity to cart.
- ProductDetails shows full selected product info and supports back navigation.
- ShoppingCart supports quantity update, remove, and correct line/total calculations.
- Checkout shows itemized summary and total, and Process Order mock action works.
- Left nav label collapse behavior triggers below 600px and remains usable.
- In collapsed nav mode, each nav emoji is centered horizontally.
- App runs as a static prototype with only HTML, CSS, and JavaScript.

## 11. Copilot Agent Execution Notes
- Prefer a straightforward implementation with clear separation of concerns.
- Keep code readable and simple over clever abstractions.
- Include lightweight comments only where logic may be non-obvious.
- Prioritize completing the full user flow end-to-end over extra enhancements.

## Source: wireframes/navigation.txt

FRUIT SHOP - LEFT NAVIGATION WIREFRAME

STATE A: EXPANDED (viewport >= 600px)
+----------------------+
|  FRUIT SHOP          |
|----------------------|
|  [Products]          |
|  [ProductDetails]    |
|  [ShoppingCart]      |
|  [Checkout]          |
|----------------------|
|  Cart Items: 3       |
|  Subtotal: $8.40     |
+----------------------+

STATE B: COLLAPSED (viewport < 600px)
+--------+
| FS     |
|--------|
| [P]    |
| [PD]   |
| [SC]   |
| [CK]   |
+--------+

ALTERNATE COLLAPSED LABELS
+--------+
| FS     |
|--------|
| [P]    |
| [D]    |
| [C]    |
| [CO]   |
+--------+

BEHAVIOR NOTES
- Left nav remains visible and functional in expanded and collapsed states.
- At widths below 600px, labels collapse to abbreviations.
- Each nav item includes a destination-matching emoji, and the emoji remains centered when collapsed.
- Clicking any nav item routes to the corresponding page.

## Source: wireframes/products.txt

PRODUCTS PAGE WIREFRAME

+----------------------+---------------------------------------------------+
| LEFT NAV             | Products                                           |
| [Products]*          |---------------------------------------------------|
| [ProductDetails]     | [Search (optional)] [Sort (optional)]             |
| [ShoppingCart]       |                                                   |
| [Checkout]           | +-----------------+  +-----------------+         |
|                      | | 🍎 Red Apple     |  | 🍌 Banana Bunch |         |
|                      | | $1.20 / item     |  | $0.60 / item    |         |
|                      | | Qty [-][1][+]    |  | Qty [-][1][+]   |         |
|                      | | [View Details]   |  | [View Details]  |         |
|                      | | [Add to Cart]    |  | [Add to Cart]   |         |
|                      | +-----------------+  +-----------------+         |
|                      |                                                   |
|                      | ... repeat for all 10 fruit products ...         |
+----------------------+---------------------------------------------------+

REQUIRED ELEMENTS
- Product card: emoji, name, price per unit
- Quantity selector per product
- View Details action per product
- Add to Cart action per product

## Source: wireframes/productdetails.txt

PRODUCT DETAILS PAGE WIREFRAME

+----------------------+---------------------------------------------------+
| LEFT NAV             | Product Details                                    |
| [Products]           |---------------------------------------------------|
| [ProductDetails]*    | [< Back to Products]                               |
| [ShoppingCart]       |                                                   |
| [Checkout]           |                 🍓                                 |
|                      |            Strawberry Pack                         |
|                      |  Fresh strawberries ideal for desserts             |
|                      |                                                   |
|                      |  Price: $4.00 / 12 oz                              |
|                      |  Quantity: [-][1][+]                               |
|                      |  [Add to Cart]                                     |
|                      |                                                   |
|                      |  (Optional) Related products row                   |
+----------------------+---------------------------------------------------+

REQUIRED ELEMENTS
- Selected product emoji, name, description, price per unit
- Quantity selector
- Add to Cart action
- Back to Products action

## Source: wireframes/shoppingcart.txt

SHOPPING CART PAGE WIREFRAME

+----------------------+---------------------------------------------------+
| LEFT NAV             | Shopping Cart                                      |
| [Products]           |---------------------------------------------------|
| [ProductDetails]     | Item                 Qty     Unit      Line Total |
| [ShoppingCart]*      |---------------------------------------------------|
| [Checkout]           | Red Apple            [2]     $1.20     $2.40      |
|                      | Banana Bunch         [3]     $0.60     $1.80      |
|                      | Strawberry Pack      [1]     $4.00     $4.00      |
|                      |                                                   |
|                      | Actions per row: [Update Qty] [Remove]            |
|                      |---------------------------------------------------|
|                      | Subtotal:                               $8.20      |
|                      | [Continue Shopping]   [Proceed to Checkout]       |
+----------------------+---------------------------------------------------+

EMPTY CART STATE
+----------------------+---------------------------------------------------+
| LEFT NAV             | Shopping Cart                                      |
| ...                  |---------------------------------------------------|
|                      | Your cart is empty.                                |
|                      | [Go to Products]                                   |
+----------------------+---------------------------------------------------+

REQUIRED ELEMENTS
- Item rows with quantity, unit price, and line total
- Update quantity action
- Remove item action
- Subtotal display

## Source: wireframes/checkout.txt

CHECKOUT PAGE WIREFRAME

+----------------------+---------------------------------------------------+
| LEFT NAV             | Checkout                                           |
| [Products]           |---------------------------------------------------|
| [ProductDetails]     | Order Summary                                      |
| [ShoppingCart]       |---------------------------------------------------|
| [Checkout]*          | Red Apple x2                         $2.40         |
|                      | Banana Bunch x3                      $1.80         |
|                      | Strawberry Pack x1                   $4.00         |
|                      |---------------------------------------------------|
|                      | Total                                  $8.20       |
|                      |                                                   |
|                      | [Process Order]                                   |
|                      |                                                   |
|                      | On success: "Order processed (prototype)."        |
+----------------------+---------------------------------------------------+

REQUIRED ELEMENTS
- Itemized order summary
- Total price
- Process Order action
- Confirmation message/state after processing
