'use strict';

document.addEventListener('DOMContentLoaded', function() {
  loadCart();
  updateCartCount();
  updateFavoritesCount();


});

function loadCart() {
  const cart = getCart();
  const cartContainer = document.getElementById('cart-container');
  const cartTotal = document.getElementById('cart-total');

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <h3>Your cart is empty</h3>
        <p>Add some products to your cart before proceeding to checkout.</p>
        <a href="products.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    cartTotal.innerHTML = '';
    return;
  }

  let cartHTML = '<div class="cart-items">';
  let total = 0;

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (product) {
      const price = parseFloat(product.price.replace('$', ''));
      const itemTotal = price * item.quantity;
      total += itemTotal;

      cartHTML += `
        <div class="cart-item" data-product-id="${item.id}">
          <div class="cart-item-image">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">${product.title}</h4>
            <p class="cart-item-price">$${price.toFixed(2)} each</p>
            <div class="quantity-controls">
              <button class="quantity-btn decrease" data-product-id="${item.id}">-</button>
              <span class="quantity">${item.quantity}</span>
              <button class="quantity-btn increase" data-product-id="${item.id}">+</button>
            </div>
            <p class="cart-item-total">Total: $${itemTotal.toFixed(2)}</p>
          </div>
          <button class="remove-item" data-product-id="${item.id}">
            <ion-icon name="trash-outline"></ion-icon>
          </button>
        </div>
      `;
    }
  });

  cartHTML += '</div>';
  cartContainer.innerHTML = cartHTML;

  cartTotal.innerHTML = `
    <div class="cart-total-summary">
      <p>Subtotal: $${total.toFixed(2)}</p>
      <p>Shipping: Free</p>
      <h3>Grand Total: $${total.toFixed(2)}</h3>
    </div>
  `;

  // Add event listeners for quantity controls and remove buttons
  document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      const cart = getCart();
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.quantity += 1;
        saveCart(cart);
        loadCart(); // Reload cart
      }
    });
  });

  document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      const cart = getCart();
      const item = cart.find(i => i.id === productId);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        saveCart(cart);
        loadCart(); // Reload cart
      }
    });
  });

  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      if (confirm('Are you sure you want to remove this item from cart?')) {
        removeFromCart(productId);
        loadCart(); // Reload cart
      }
    });
  });
}
