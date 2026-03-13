# mslearn-vibe-coding-exercise

This repository supports the Microsoft Learn lab:
Get started with vibe coding using GitHub Copilot Agent.

The purpose of this repo is to demonstrate a full vibe-coding workflow for a small ecommerce prototype:

1. Define requirements in a PRD.
2. Create low-fidelity wireframes.
3. Use GitHub Copilot Agent to generate a static prototype app.
4. Refine and test the generated app iteratively.

The implemented prototype is a static Fruit Shop app built with HTML, CSS, and JavaScript. It demonstrates basic shopping flows without backend services.

## Why This Exists

This exercise is designed to help learners practice using natural language prompts and iterative refinement with GitHub Copilot Agent. Instead of starting from hand-written code, the workflow starts from intent (PRD + wireframes), then validates and improves the generated implementation.

Reference lab:
https://microsoftlearning.github.io/mslearn-github-copilot-dev/Instructions/Labs/LAB_AK_06_vibe_coding_prototype_ecommerce_app.html

## Project Structure

- ShoppingApp/index.html: App entry point
- ShoppingApp/styles.css: UI styles and responsive layout rules
- ShoppingApp/app.js: Dataset, routing, rendering, and cart logic
- VibeCodingPRD.md: Product requirements document used for generation
- wireframes/: Low-fidelity wireframe text files
- .github/copilot-instructions.md: Combined PRD + wireframe context for Copilot

## Run Instructions

This is a static client-side app. No install step is required.

Option 1: VS Code

1. Open ShoppingApp/index.html.
2. Use Run Without Debugging (or open with a browser).

Option 2: Direct browser launch

1. Open ShoppingApp/index.html in a browser.

Optional local server approach (if desired for easier browser testing):

1. From the repository root, run: python3 -m http.server 8000
2. Open: http://localhost:8000/ShoppingApp/

## Instructions Used For The Prototype

The app was generated and validated against:

- Product requirements in VibeCodingPRD.md
- Wireframe files:
	- wireframes/navigation.txt
	- wireframes/products.txt
	- wireframes/productdetails.txt
	- wireframes/shoppingcart.txt
	- wireframes/checkout.txt

The complete instruction payload is also stored in:

- .github/copilot-instructions.md

## Feature Checklist

- [x] Static client-side app using only HTML, CSS, and JavaScript
- [x] Required pages: Products, ProductDetails, ShoppingCart, Checkout
- [x] Left-side navigation across all required pages
- [x] Collapsed nav abbreviations when viewport width is below 600px
- [x] Exactly 10 fruit products in sample dataset
- [x] Product cards with emoji, name, and price per unit
- [x] Quantity selector and Add to Cart from Products page
- [x] Product details view with back navigation and Add to Cart
- [x] Shopping cart with quantity update, remove item, line totals, subtotal
- [x] Empty cart handling for cart and checkout flows
- [x] Checkout itemized summary, total price, and Process Order action
- [x] Mock order confirmation message after processing
- [x] Live cart quantity changes update line totals and subtotal without losing input focus
- [x] Nav cart summary hidden on mobile (<600px) for clean collapsed layout
- [x] Product Details guards against direct nav access with no product selected
- [x] Process Order clears the cart and shows a dedicated order confirmation state
- [x] No backend, auth, payment, or persistence dependencies

## Wireframes

Low-fidelity wireframes are stored as separate text files:

- [Navigation](wireframes/navigation.txt)
- [Products Page](wireframes/products.txt)
- [ProductDetails Page](wireframes/productdetails.txt)
- [ShoppingCart Page](wireframes/shoppingcart.txt)
- [Checkout Page](wireframes/checkout.txt)
