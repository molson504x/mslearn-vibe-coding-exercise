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
- If viewport width is below 300px, nav labels collapse to 1-2 letter abbreviations.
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
- Process Order shows a mock confirmation state/message.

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
- Cart calculations must update when quantities change.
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
- Products page displays all 10 fruits with emoji, name, and price per unit.
- User can add items with chosen quantity to cart.
- ProductDetails shows full selected product info and supports back navigation.
- ShoppingCart supports quantity update, remove, and correct line/total calculations.
- Checkout shows itemized summary and total, and Process Order mock action works.
- Left nav label collapse behavior triggers below 300px and remains usable.
- App runs as a static prototype with only HTML, CSS, and JavaScript.

## 11. Copilot Agent Execution Notes
- Prefer a straightforward implementation with clear separation of concerns.
- Keep code readable and simple over clever abstractions.
- Include lightweight comments only where logic may be non-obvious.
- Prioritize completing the full user flow end-to-end over extra enhancements.
