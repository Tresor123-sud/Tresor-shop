// Cart Management - With Error Handling
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Safe get function
const SAFE_GET = (id) => {
  try {
    return document.getElementById(id) || null;
  } catch (e) {
    return null;
  }
};

// Add to cart with validation
function addToCart(productId, quantity = 1) {
  try {
    if (!productId || quantity < 1) {
      showToast("Invalid product or quantity", "error");
      return;
    }

    const product = getProductById(productId);

    if (!product) {
      showToast("Product not found", "error");
      return;
    }

    if (product.stock < quantity) {
      showToast("Not enough stock available", "error");
      return;
    }

    const existingItem = cart.find((item) => item?.id === productId);

    if (existingItem) {
      if (existingItem.quantity + quantity > product.stock) {
        showToast("Cannot exceed available stock", "error");
        return;
      }
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: productId,
        name: product.name || "Unknown Product",
        price: product.price || 0,
        image: product.image || "images/placeholder.jpg",
        quantity: quantity,
      });
    }

    saveCart();
    updateCartCount();
    updateMiniCart();
    showToast(`${product.name} added to cart!`, "success");
  } catch (error) {
    console.error("Add to cart error:", error);
    showToast("Error adding product to cart", "error");
  }
}

// Remove from cart
function removeFromCart(productId) {
  try {
    cart = cart.filter((item) => item?.id !== productId);
    saveCart();
    updateCartCount();
    updateMiniCart();
    showToast("Item removed from cart", "info");
  } catch (error) {
    console.error("Remove from cart error:", error);
    showToast("Error removing item from cart", "error");
  }
}

// Update quantity
function updateCartQuantity(productId, quantity) {
  try {
    const item = cart.find((item) => item?.id === productId);

    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        const product = getProductById(productId);
        if (!product) {
          showToast("Product not found", "error");
          return;
        }
        if (quantity > product.stock) {
          showToast("Not enough stock available", "error");
          return;
        }
        item.quantity = quantity;
        saveCart();
        updateCartCount();
        updateMiniCart();
      }
    }
  } catch (error) {
    console.error("Update quantity error:", error);
    showToast("Error updating cart", "error");
  }
}

// Clear cart
function clearCart() {
  try {
    cart = [];
    saveCart();
    updateCartCount();
    updateMiniCart();
    showToast("Cart cleared", "info");
  } catch (error) {
    console.error("Clear cart error:", error);
    showToast("Error clearing cart", "error");
  }
}

// Save cart to localStorage
function saveCart() {
  try {
    localStorage.setItem("cart", JSON.stringify(cart || []));
  } catch (error) {
    console.error("Save cart error:", error);
  }
}

// Get cart total
function getCartTotal() {
  try {
    return (cart || []).reduce((total, item) => {
      return total + (item?.price || 0) * (item?.quantity || 0);
    }, 0);
  } catch (error) {
    console.error("Get cart total error:", error);
    return 0;
  }
}

// Get cart item count
function getCartItemCount() {
  try {
    return (cart || []).reduce(
      (total, item) => total + (item?.quantity || 0),
      0
    );
  } catch (error) {
    console.error("Get cart count error:", error);
    return 0;
  }
}

// Update cart count in header
function updateCartCount() {
  try {
    const cartCountElement = SAFE_GET("cartCount");
    const count = getCartItemCount();

    if (cartCountElement) {
      cartCountElement.textContent = count;
      if (count > 0) {
        cartCountElement.classList.add("animate-pulse");
        setTimeout(
          () => cartCountElement.classList.remove("animate-pulse"),
          500
        );
      }
    }
  } catch (error) {
    console.error("Update cart count error:", error);
  }
}

// Update mini cart
function updateMiniCart() {
  const miniCartItems = document.getElementById("miniCartItems");
  const miniCartTotal = document.getElementById("miniCartTotal");

  if (!miniCartItems) return;

  if (cart.length === 0) {
    miniCartItems.innerHTML =
      '<div style="padding: 2rem; text-align: center; color: var(--text-secondary);">Your cart is empty</div>';
  } else {
    miniCartItems.innerHTML = cart
      .map(
        (item) => `
            <div class="mini-cart-item">
                <img src="${item.image}" alt="${
          item.name
        }" class="mini-cart-item-image" onerror="this.src='images/placeholder.jpg'">
                <div class="mini-cart-item-info">
                    <div class="mini-cart-item-name">${item.name}</div>
                    <div class="mini-cart-item-price">${item.price.toLocaleString(
                      "en-US"
                    )} FCFA</div>
                    <div class="mini-cart-item-quantity">Qty: ${
                      item.quantity
                    }</div>
                </div>
                <button class="mini-cart-item-remove" onclick="removeFromCart(${
                  item.id
                })">×</button>
            </div>
        `
      )
      .join("");
  }

  if (miniCartTotal) {
    miniCartTotal.textContent =
      getCartTotal().toLocaleString("en-US") + " FCFA";
  }
}

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    document.getElementById("emptyCart").style.display = "block";
    cartItemsContainer.style.display = "none";
    return;
  }

  cartItemsContainer.style.display = "block";
  document.getElementById("emptyCart").style.display = "none";

  cartItemsContainer.innerHTML = cart
    .map((item) => {
      const product = getProductById(item.id);
      return `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${
        item.name
      }" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>SKU: ${product.sku}</p>
                </div>
                <div class="cart-item-price">${item.price.toLocaleString(
                  "en-US"
                )} FCFA</div>
                <div class="cart-item-quantity">
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, ${item.quantity - 1})">−</button>
                        <input type="number" class="quantity-input" value="${
                          item.quantity
                        }" onchange="updateCartQuantity(${
        item.id
      }, parseInt(this.value))">
                        <button class="quantity-btn" onclick="updateCartQuantity(${
                          item.id
                        }, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="cart-item-subtotal">${(
                  item.price * item.quantity
                ).toLocaleString("en-US")} FCFA</div>
                <button class="btn btn-danger btn-sm" onclick="removeFromCart(${
                  item.id
                })">Remove</button>
            </div>
        `;
    })
    .join("");

  updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
  const subtotal = getCartTotal();
  const shipping = subtotal > 500000 ? 0 : 5000;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const elements = {
    summarySubtotal: subtotal,
    summaryShipping: shipping,
    summaryTax: tax,
    summaryTotal: total,
    checkoutSubtotal: subtotal,
    checkoutShipping: shipping,
    checkoutTax: tax,
    checkoutTotal: total,
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value.toLocaleString("en-US") + " FCFA";
    }
  });
}

// Render checkout order items
function renderCheckoutOrderItems() {
  const orderItemsContainer = document.getElementById("orderItems");

  if (!orderItemsContainer) return;

  orderItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="order-item">
            <div class="order-item-info">
                <span>${item.name}</span>
                <span>x${item.quantity}</span>
            </div>
            <span class="order-item-price">$${(
              item.price * item.quantity
            ).toFixed(2)}</span>
        </div>
    `
    )
    .join("");

  updateCartSummary();
}

// Handle checkout billing address checkbox
function setupCheckoutBillingToggle() {
  const billingSameCheckbox = document.getElementById("billingSame");
  const billingSection = document.getElementById("billingSection");

  if (billingSameCheckbox) {
    billingSameCheckbox.addEventListener("change", function () {
      if (billingSection) {
        billingSection.style.display = this.checked ? "none" : "block";
        // Clear billing inputs if checked
        if (this.checked) {
          document.getElementById("billFirstName").value = "";
          document.getElementById("billLastName").value = "";
          document.getElementById("billAddress").value = "";
          document.getElementById("billCity").value = "";
          document.getElementById("billState").value = "";
          document.getElementById("billZipcode").value = "";
          document.getElementById("billCountry").value = "";
        }
      }
    });
  }
}

// Apply coupon (demo)
function applyCoupon() {
  const couponCode = document.getElementById("couponCode")?.value;

  if (!couponCode) {
    showToast("Please enter a coupon code", "warning");
    return;
  }

  // Demo coupon codes
  const coupons = {
    SAVE10: 0.1,
    SAVE20: 0.2,
    WELCOME: 0.15,
  };

  if (coupons[couponCode.toUpperCase()]) {
    const discount = coupons[couponCode.toUpperCase()];
    showToast(
      `Coupon applied! ${(discount * 100).toFixed(0)}% discount`,
      "success"
    );
    // TODO: Apply discount to cart
  } else {
    showToast("Invalid coupon code", "error");
  }
}

// Initialize cart-related event listeners
document.addEventListener("DOMContentLoaded", function () {
  const applyCouponBtn = document.getElementById("applyCoupon");
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener("click", applyCoupon);
  }

  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.addEventListener("click", function () {
      const miniCart = document.getElementById("miniCart");
      if (miniCart) {
        miniCart.classList.toggle("open");
      }
    });
  }

  const closeMiniCartBtn = document.getElementById("closeMiniCart");
  if (closeMiniCartBtn) {
    closeMiniCartBtn.addEventListener("click", function () {
      const miniCart = document.getElementById("miniCart");
      if (miniCart) {
        miniCart.classList.remove("open");
      }
    });
  }

  setupCheckoutBillingToggle();
});

// Styles for cart item
const cartItemStyles = `
    .cart-item {
        display: grid;
        grid-template-columns: 100px 1fr 100px 150px 120px 100px;
        gap: 1rem;
        align-items: center;
        padding: 1.5rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        margin-bottom: 1rem;
    }

    .cart-item-image img {
        width: 100%;
        height: auto;
        border-radius: 4px;
    }

    .cart-item-details h3 {
        margin: 0 0 0.5rem 0;
    }

    @media (max-width: 768px) {
        .cart-item {
            grid-template-columns: 1fr;
            gap: 1rem;
        }
    }
`;

// Order item styles
const orderItemStyles = `
    .order-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem 0;
        border-bottom: 1px solid var(--border);
    }

    .order-item-info {
        display: flex;
        justify-content: space-between;
        flex: 1;
    }

    .order-item-price {
        font-weight: 600;
        color: var(--primary);
    }
`;
