'use strict';

document.addEventListener('DOMContentLoaded', function() {
  loadCartItems();
  updateOrderSummary();
  setupPaymentMethodToggle();
  setupFormValidation();
  setupPlaceOrder();
});

// Load cart items from localStorage and display in checkout
function loadCartItems() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderItemsContainer = document.getElementById('orderItems');

  if (cart.length === 0) {
    orderItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is empty. <a href="index.html">Continue shopping</a></p>';
    return;
  }

  let itemsHTML = '';
  cart.forEach(item => {
    // Get full product details using the product ID
    const product = getProductById(item.id);
    if (product) {
      const price = parseFloat(product.price.replace('$', ''));
      const itemTotal = (price * item.quantity).toFixed(2);
      itemsHTML += `
        <div class="order-item">
          <div class="order-item-image">
            <img src="${product.image || './assets/images/products/default-product.jpg'}" alt="${product.title}" onerror="this.src='./assets/images/products/default-product.jpg'">
          </div>
          <div class="order-item-details">
            <div class="order-item-info">
              <div class="order-item-title">${product.title}</div>
              <div class="order-item-price">$${price.toFixed(2)}</div>
            </div>
            <div class="order-item-quantity">Qty: ${item.quantity}</div>
            <div class="order-item-total">$${itemTotal}</div>
          </div>
        </div>
      `;
    }
  });

  orderItemsContainer.innerHTML = itemsHTML;
}

// Calculate and update order summary
function updateOrderSummary() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let subtotal = 0;

  cart.forEach(item => {
    // Get product details to get the correct price
    const product = getProductById(item.id);
    if (product) {
      const price = parseFloat(product.price.replace('$', ''));
      subtotal += price * item.quantity;
    }
  });

  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Toggle payment method details visibility
function setupPaymentMethodToggle() {
  const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
  const cardDetails = document.getElementById('cardDetails');

  paymentMethods.forEach(method => {
    method.addEventListener('change', function() {
      if (this.value === 'stripe') {
        cardDetails.style.display = 'grid';
      } else {
        cardDetails.style.display = 'none';
      }
    });
  });
}

// Setup form validation and submission
function setupFormValidation() {
  const forms = document.querySelectorAll('.checkout-form');

  forms.forEach(form => {
    const inputs = form.querySelectorAll('input[required], select[required]');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        validateField(this);
      });

      input.addEventListener('input', function() {
        if (this.classList.contains('invalid')) {
          validateField(this);
        }
      });
    });
  });
}

function validateField(field) {
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = '';

  // Basic validation rules
  if (field.hasAttribute('required') && !value) {
    isValid = false;
    errorMessage = 'This field is required';
  }

  if (field.type === 'email' && value && !isValidEmail(value)) {
    isValid = false;
    errorMessage = 'Please enter a valid email address';
  }

  if (field.type === 'tel' && value && !isValidPhone(value)) {
    isValid = false;
    errorMessage = 'Please enter a valid phone number';
  }

  // Remove existing error message
  const existingError = field.parentNode.querySelector('.error-message');
  if (existingError) {
    existingError.remove();
  }

  if (!isValid) {
    field.classList.add('invalid');
    field.classList.remove('valid');

    // Add error message
    const errorSpan = document.createElement('span');
    errorSpan.className = 'error-message';
    errorSpan.style.color = 'var(--bittersweet)';
    errorSpan.style.fontSize = '0.85rem';
    errorSpan.style.marginTop = '5px';
    errorSpan.textContent = errorMessage;
    field.parentNode.appendChild(errorSpan);
  } else {
    field.classList.remove('invalid');
    field.classList.add('valid');
  }

  return isValid;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[(]?[\+]?[\d\s\(\)\-\+\.]{10,}$/;
  return phoneRegex.test(phone);
}

// Setup place order functionality
function setupPlaceOrder() {
  const placeOrderBtn = document.querySelector('.place-order-btn');

  placeOrderBtn.addEventListener('click', function(e) {
    e.preventDefault();

    // Validate all required fields
    const requiredFields = document.querySelectorAll('input[required]');
    let allValid = true;

    requiredFields.forEach(field => {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    if (!allValid) {
      showNotification('Please fill in all required fields correctly.', 'error');
      return;
    }

    // Check if cart is not empty
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
      showNotification('Your cart is empty. Add some items before checking out.', 'error');
      return;
    }

    // Show loading state
    placeOrderBtn.textContent = 'Processing...';
    placeOrderBtn.disabled = true;

    // Simulate payment processing
    setTimeout(() => {
      processOrder();
    }, 2000);
  });
}

// Process the order
function processOrder() {
  // For demo purposes, we'll simulate a successful order
  // In a real application, this would send the data to a server

  try {
    // Clear cart
    localStorage.removeItem('cart');

    // Update cart count
    updateCartCount();

    // Show success message
    showNotification('Order placed successfully! Thank you for your purchase.', 'success');

    // Redirect to order confirmation or home page after delay
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 3000);

  } catch (error) {
    console.error('Order processing error:', error);
    showNotification('An error occurred while processing your order. Please try again.', 'error');

    // Reset button
    const placeOrderBtn = document.querySelector('.place-order-btn');
    placeOrderBtn.textContent = 'Place Order';
    placeOrderBtn.disabled = false;
  }
}

// Notification function
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification-toast ${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    border-left: 4px solid #007bff;
    font-size: 14px;
    max-width: 400px;
  `;

  let borderColor = '#007bff';
  if (type === 'success') borderColor = '#28a745';
  else if (type === 'error') borderColor = '#dc3545';
  else if (type === 'warning') borderColor = '#ffc107';

  notification.style.borderLeftColor = borderColor;

  notification.innerHTML = `
    <button class="toast-close-btn" style="
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #6c757d;
    " onclick="this.parentElement.remove()">×</button>
    <div class="toast-detail">
      <p class="toast-message">${message}</p>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}
