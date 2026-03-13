const products = [
  {
    id: 1,
    name: "Red Apple",
    description: "Crisp and sweet red apple",
    pricePerUnit: 1.2,
    unit: "item",
    emoji: "🍎"
  },
  {
    id: 2,
    name: "Banana Bunch",
    description: "Ripe bananas great for snacks",
    pricePerUnit: 0.6,
    unit: "item",
    emoji: "🍌"
  },
  {
    id: 3,
    name: "Orange",
    description: "Juicy citrus orange rich in vitamin C",
    pricePerUnit: 1.0,
    unit: "item",
    emoji: "🍊"
  },
  {
    id: 4,
    name: "Green Grapes",
    description: "Seedless grapes with refreshing sweetness",
    pricePerUnit: 3.5,
    unit: "lb",
    emoji: "🍇"
  },
  {
    id: 5,
    name: "Strawberry Pack",
    description: "Fresh strawberries ideal for desserts",
    pricePerUnit: 4.0,
    unit: "12 oz",
    emoji: "🍓"
  },
  {
    id: 6,
    name: "Watermelon Slice",
    description: "Hydrating and sweet watermelon portion",
    pricePerUnit: 2.75,
    unit: "slice",
    emoji: "🍉"
  },
  {
    id: 7,
    name: "Pineapple",
    description: "Tropical pineapple with bright flavor",
    pricePerUnit: 3.25,
    unit: "item",
    emoji: "🍍"
  },
  {
    id: 8,
    name: "Peach",
    description: "Soft and sweet summer peach",
    pricePerUnit: 1.8,
    unit: "item",
    emoji: "🍑"
  },
  {
    id: 9,
    name: "Pear",
    description: "Mild and juicy pear",
    pricePerUnit: 1.5,
    unit: "item",
    emoji: "🍐"
  },
  {
    id: 10,
    name: "Mango",
    description: "Sweet tropical mango",
    pricePerUnit: 2.2,
    unit: "item",
    emoji: "🥭"
  }
];

const state = {
  route: "products",
  selectedProductId: 1,
  productSelectedExplicitly: false,
  cart: [],
  processOrderDone: false,
  productSearch: "",
  productSort: "name-asc"
};

const pageContent = document.getElementById("pageContent");
const navSummary = document.getElementById("navCartSummary");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

function formatCurrency(value) {
  return `$${value.toFixed(2)}`;
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => {
    const product = getProductById(item.productId);
    if (!product) {
      return sum;
    }
    return sum + product.pricePerUnit * item.quantity;
  }, 0);
}

function getCartItemCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function upsertCartItem(productId, quantity) {
  const normalizedQty = Math.max(1, Number(quantity) || 1);
  const existing = state.cart.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += normalizedQty;
  } else {
    state.cart.push({ productId, quantity: normalizedQty });
  }
}

function setRoute(route) {
  state.route = route;
  state.processOrderDone = false;
  render();
}

function setSelectedProduct(productId) {
  state.selectedProductId = productId;
  state.productSelectedExplicitly = true;
  setRoute("product-details");
}

function updateNavState() {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.route === state.route);
  });

  navSummary.innerHTML = `
    <div>Cart Items: ${getCartItemCount()}</div>
    <div>Subtotal: ${formatCurrency(getCartSubtotal())}</div>
  `;
}

function getFilteredAndSortedProducts() {
  const filtered = products.filter((product) => {
    const search = state.productSearch.trim().toLowerCase();
    if (!search) {
      return true;
    }
    return (
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search)
    );
  });

  const sorted = [...filtered];
  switch (state.productSort) {
    case "price-asc":
      sorted.sort((a, b) => a.pricePerUnit - b.pricePerUnit);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.pricePerUnit - a.pricePerUnit);
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return sorted;
}

function renderProductsPage() {
  const list = getFilteredAndSortedProducts();
  const cards = list
    .map((product) => {
      return `
        <article class="product-card">
          <div class="emoji" aria-hidden="true">${product.emoji}</div>
          <h2 class="product-name">${product.name}</h2>
          <p class="price-line">${formatCurrency(product.pricePerUnit)} / ${product.unit}</p>
          <div class="qty-row">
            <label for="qty-product-${product.id}">Qty</label>
            <button class="btn-secondary" data-action="step-down" data-product-id="${product.id}">-</button>
            <input id="qty-product-${product.id}" type="number" min="1" value="1" data-role="product-qty" data-product-id="${product.id}" />
            <button class="btn-secondary" data-action="step-up" data-product-id="${product.id}">+</button>
          </div>
          <div class="actions-row">
            <button class="btn-secondary" data-action="view-details" data-product-id="${product.id}">View Details</button>
            <button class="btn-primary" data-action="add-to-cart" data-product-id="${product.id}">Add to Cart</button>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section class="panel">
      <div class="top-row">
        <h1 class="page-title">Products</h1>
        <div class="search-sort">
          <input type="search" aria-label="Search products" placeholder="Search fruits" value="${state.productSearch}" data-action="search-products" />
          <select aria-label="Sort products" data-action="sort-products">
            <option value="name-asc" ${state.productSort === "name-asc" ? "selected" : ""}>Name A-Z</option>
            <option value="name-desc" ${state.productSort === "name-desc" ? "selected" : ""}>Name Z-A</option>
            <option value="price-asc" ${state.productSort === "price-asc" ? "selected" : ""}>Price Low-High</option>
            <option value="price-desc" ${state.productSort === "price-desc" ? "selected" : ""}>Price High-Low</option>
          </select>
        </div>
      </div>
      <div class="product-grid">${cards || "<p class='muted'>No products match your search.</p>"}</div>
      <p id="productsNotice" class="notice" hidden></p>
    </section>
  `;
}

function renderProductDetailsPage() {
  if (!state.productSelectedExplicitly) {
    return `
      <section class="panel">
        <h1 class="page-title">Product Details</h1>
        <p class="empty-state">No product selected. Choose a product from the Products page to see its details.</p>
        <button class="btn-primary" data-action="go-products">Go to Products</button>
      </section>
    `;
  }

  const product = getProductById(state.selectedProductId) || products[0];

  return `
    <section class="panel">
      <h1 class="page-title">Product Details</h1>
      <div class="details-wrap">
        <button class="btn-secondary" data-action="go-products">< Back to Products</button>
        <div class="details-emoji" aria-hidden="true">${product.emoji}</div>
        <h2 class="product-name">${product.name}</h2>
        <p>${product.description}</p>
        <p class="price-line">Price: ${formatCurrency(product.pricePerUnit)} / ${product.unit}</p>
        <div class="qty-row">
          <label for="detailsQty">Quantity</label>
          <button class="btn-secondary" data-action="details-step-down">-</button>
          <input id="detailsQty" type="number" min="1" value="1" data-role="details-qty" />
          <button class="btn-secondary" data-action="details-step-up">+</button>
        </div>
        <div class="actions-row">
          <button class="btn-primary" data-action="details-add-to-cart" data-product-id="${product.id}">Add to Cart</button>
        </div>
        <p id="detailsNotice" class="notice" hidden></p>
      </div>
    </section>
  `;
}

function renderShoppingCartPage() {
  if (!state.cart.length) {
    return `
      <section class="panel">
        <h1 class="page-title">Shopping Cart</h1>
        <p class="empty-state">Your cart is empty.</p>
        <button class="btn-primary" data-action="go-products">Go to Products</button>
      </section>
    `;
  }

  const rows = state.cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) {
        return "";
      }
      const lineTotal = product.pricePerUnit * item.quantity;

      return `
        <tr>
          <td>${product.name}</td>
          <td><input type="number" min="1" value="${item.quantity}" data-role="cart-qty" data-product-id="${product.id}" /></td>
          <td>${formatCurrency(product.pricePerUnit)}</td>
          <td data-line-total="${product.id}">${formatCurrency(lineTotal)}</td>
          <td>
            <div class="actions-row">
              <button class="btn-secondary" data-action="update-cart-item" data-product-id="${product.id}">Update Qty</button>
              <button class="btn-danger" data-action="remove-cart-item" data-product-id="${product.id}">Remove</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="panel">
      <h1 class="page-title">Shopping Cart</h1>
      <table class="cart-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Line Total</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="total-row" id="cartSubtotal">Subtotal: ${formatCurrency(getCartSubtotal())}</div>
      <div class="actions-row" style="margin-top: 0.9rem;">
        <button class="btn-secondary" data-action="go-products">Continue Shopping</button>
        <button class="btn-primary" data-action="go-checkout">Proceed to Checkout</button>
      </div>
    </section>
  `;
}

function renderCheckoutPage() {
  if (state.processOrderDone) {
    return `
      <section class="panel">
        <h1 class="page-title">Checkout</h1>
        <p class="notice">Order processed (prototype). Thank you for your order!</p>
        <div class="actions-row" style="margin-top: 0.85rem;">
          <button class="btn-primary" data-action="go-products">Continue Shopping</button>
        </div>
      </section>
    `;
  }

  if (!state.cart.length) {
    return `
      <section class="panel">
        <h1 class="page-title">Checkout</h1>
        <p class="empty-state">Your cart is empty. Add items before checkout.</p>
        <button class="btn-primary" data-action="go-products">Go to Products</button>
      </section>
    `;
  }

  const rows = state.cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) {
        return "";
      }
      const lineTotal = product.pricePerUnit * item.quantity;
      return `
        <tr>
          <td>${product.name} x${item.quantity}</td>
          <td>${formatCurrency(lineTotal)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="panel">
      <h1 class="page-title">Checkout</h1>
      <h2 class="product-name">Order Summary</h2>
      <table class="checkout-list">
        <thead>
          <tr>
            <th>Item</th>
            <th>Line Total</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="total-row">Total: ${formatCurrency(getCartSubtotal())}</div>
      <div class="actions-row" style="margin-top: 0.85rem;">
        <button class="btn-primary" data-action="process-order">Process Order</button>
      </div>
    </section>
  `;
}

function renderPage() {
  switch (state.route) {
    case "product-details":
      return renderProductDetailsPage();
    case "shopping-cart":
      return renderShoppingCartPage();
    case "checkout":
      return renderCheckoutPage();
    default:
      return renderProductsPage();
  }
}

function readQtyInput(selector, productId, fallback = 1) {
  const input = document.querySelector(`${selector}[data-product-id='${productId}']`);
  if (!input) {
    return fallback;
  }
  return Math.max(1, Number(input.value) || fallback);
}

function stepInput(selector, productId, delta) {
  const input = document.querySelector(`${selector}[data-product-id='${productId}']`);
  if (!input) {
    return;
  }
  const next = Math.max(1, Number(input.value || 1) + delta);
  input.value = String(next);
}

function stepDetailsInput(delta) {
  const input = document.querySelector("[data-role='details-qty']");
  if (!input) {
    return;
  }
  const next = Math.max(1, Number(input.value || 1) + delta);
  input.value = String(next);
}

function showNotice(id, message) {
  const notice = document.getElementById(id);
  if (!notice) {
    return;
  }
  notice.textContent = message;
  notice.hidden = false;
}

function handleClick(event) {
  const target = event.target.closest("button");
  if (!target) {
    return;
  }

  const action = target.dataset.action;
  const productId = Number(target.dataset.productId);

  if (target.classList.contains("nav-link")) {
    setRoute(target.dataset.route);
    pageContent.focus();
    return;
  }

  switch (action) {
    case "step-up":
      stepInput("[data-role='product-qty']", productId, 1);
      break;
    case "step-down":
      stepInput("[data-role='product-qty']", productId, -1);
      break;
    case "view-details":
      setSelectedProduct(productId);
      break;
    case "add-to-cart": {
      const qty = readQtyInput("[data-role='product-qty']", productId, 1);
      upsertCartItem(productId, qty);
      updateNavState();
      showNotice("productsNotice", "Added to cart.");
      break;
    }
    case "go-products":
      setRoute("products");
      break;
    case "details-step-up":
      stepDetailsInput(1);
      break;
    case "details-step-down":
      stepDetailsInput(-1);
      break;
    case "details-add-to-cart": {
      const input = document.querySelector("[data-role='details-qty']");
      const qty = Math.max(1, Number(input?.value || 1));
      upsertCartItem(productId, qty);
      updateNavState();
      showNotice("detailsNotice", "Added to cart.");
      break;
    }
    case "update-cart-item": {
      const qty = readQtyInput("[data-role='cart-qty']", productId, 1);
      const existing = state.cart.find((item) => item.productId === productId);
      if (existing) {
        existing.quantity = qty;
      }
      render();
      break;
    }
    case "remove-cart-item":
      state.cart = state.cart.filter((item) => item.productId !== productId);
      render();
      break;
    case "go-checkout":
      setRoute("checkout");
      break;
    case "process-order":
      state.processOrderDone = true;
      state.cart = [];
      render();
      break;
    default:
      break;
  }
}

function handleChange(event) {
  const target = event.target;
  if (target.dataset.action === "search-products") {
    state.productSearch = target.value;
    render();
  }

  if (target.dataset.action === "sort-products") {
    state.productSort = target.value;
    render();
  }

  // Live cart total updates without re-rendering (preserves input focus)
  if (target.dataset.role === "cart-qty") {
    const productId = Number(target.dataset.productId);
    const qty = Math.max(1, Number(target.value) || 1);
    const existing = state.cart.find((item) => item.productId === productId);
    if (existing) {
      existing.quantity = qty;
    }
    const product = getProductById(productId);
    if (product) {
      const lineCell = document.querySelector(`[data-line-total='${productId}']`);
      if (lineCell) lineCell.textContent = formatCurrency(product.pricePerUnit * qty);
    }
    const subtotalEl = document.getElementById("cartSubtotal");
    if (subtotalEl) subtotalEl.textContent = `Subtotal: ${formatCurrency(getCartSubtotal())}`;
    updateNavState();
  }
}

function render() {
  updateNavState();
  pageContent.innerHTML = renderPage();
}

document.addEventListener("click", handleClick);
document.addEventListener("input", handleChange);
document.addEventListener("change", handleChange);

render();
