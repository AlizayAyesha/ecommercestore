// Dashboard JavaScript

'use strict';

'use strict';

// DOM Elements
const navLinks = document.querySelectorAll('[data-nav-link]');
const dashboardSections = document.querySelectorAll('.dashboard-section');

// Navigation functionality
function switchSection(targetId) {
  // Remove active class from all nav links
  navLinks.forEach(link => link.classList.remove('active'));

  // Add active class to clicked nav link
  const activeLink = document.querySelector(`[data-nav-link][href="${targetId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  // Hide all sections
  dashboardSections.forEach(section => section.classList.remove('active'));

  // Show target section
  const targetSection = document.querySelector(targetId);
  if (targetSection) {
    targetSection.classList.add('active');
  }
}

// Event listeners for navigation
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    switchSection(targetId);

    // Update URL hash without scrolling
    history.pushState(null, null, targetId);
  });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
  const hash = window.location.hash || '#overview';
  switchSection(hash);
});

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
  // Check for hash in URL or default to overview
  const initialHash = window.location.hash || '#overview';
  switchSection(initialHash);

  // Initialize any dashboard-specific functionality
  initializeDashboard();
});

function loadCartItems() {
  const cart = getCart();
  const cartContainer = document.getElementById('cart-container');

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  let html = '<div class="cart-items-grid">';

  cart.forEach(item => {
    const product = getProductById(item.id);
    if (product) {
      html += `
        <div class="cart-item-card">
          <div class="cart-item-image">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="cart-item-details">
            <h4>${product.title}</h4>
            <p>Quantity: ${item.quantity}</p>
            <p>Price: ${product.price}</p>
            <p>Total: $${(parseFloat(product.price.replace('$', '')) * item.quantity).toFixed(2)}</p>
          </div>
          <button class="remove-cart-btn" data-product-id="${item.id}">
            <ion-icon name="close-outline"></ion-icon>
          </button>
        </div>
      `;
    }
  });

  html += '</div>';
  cartContainer.innerHTML = html;

  // Add remove functionality
  document.querySelectorAll('.remove-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      removeFromCart(productId);
      loadCartItems(); // Reload cart
    });
  });
}

function loadWishlistItems() {
  const wishlist = getFavorites();
  const wishlistContainer = document.getElementById('wishlist-container');

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = '<p>Your wishlist is empty.</p>';
    return;
  }

  let html = '<div class="wishlist-items-grid">';

  wishlist.forEach(productId => {
    const product = getProductById(productId);
    if (product) {
      html += `
        <div class="wishlist-item-card">
          <div class="wishlist-item-image">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="wishlist-item-details">
            <h4>${product.title}</h4>
            <p>Price: ${product.price}</p>
            <button class="btn btn-primary add-to-cart-btn" data-product-id="${productId}">
              <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
          </div>
          <button class="remove-wishlist-btn" data-product-id="${productId}">
            <ion-icon name="close-outline"></ion-icon>
          </button>
        </div>
      `;
    }
  });

  html += '</div>';
  wishlistContainer.innerHTML = html;

  // Add remove functionality
  document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      toggleFavorite(productId); // This will remove it from favorites
      loadWishlistItems(); // Reload wishlist
    });
  });

  // Add to cart functionality
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      addToCart(productId);

      // Visual feedback
      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fas fa-check"></i> Added!';
      this.style.backgroundColor = '#28a745';

      setTimeout(() => {
        this.innerHTML = originalText;
        this.style.backgroundColor = '';
      }, 1500);
    });
  });
}

function initializeDashboard() {
  // Load cart and wishlist items
  loadCartItems();
  loadWishlistItems();

  // Update header counts on load
  updateCartCount();
  updateFavoritesCount();

  // Form validation for account section
  const accountForm = document.querySelector('.account-form');
  if (accountForm) {
    const updateButton = accountForm.querySelector('.btn-primary');
    updateButton.addEventListener('click', function(e) {
      e.preventDefault();

      // Basic form validation
      const requiredFields = accountForm.querySelectorAll('input[required], textarea[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#dc3545';
          isValid = false;
        } else {
          field.style.borderColor = '#dee2e6';
        }
      });

      if (isValid) {
        // Show success message
        showNotification('Profile updated successfully!', 'success');
      } else {
        showNotification('Please fill in all required fields.', 'error');
      }
    });
  }

  // Payment buttons functionality
  const paymentButtons = document.querySelectorAll('.payment-method-actions .btn, .payment-settings .btn');
  paymentButtons.forEach(button => {
    button.addEventListener('click', function() {
      const buttonText = this.textContent.toLowerCase();

      if (buttonText.includes('edit')) {
        showNotification('Edit payment method functionality would open a modal here.', 'info');
      } else if (buttonText.includes('remove')) {
        if (confirm('Are you sure you want to remove this payment method?')) {
          showNotification('Payment method removed successfully!', 'success');
          // Here you would remove the card from the DOM
          this.closest('.payment-method-card').remove();
        }
      } else if (buttonText.includes('update')) {
        showNotification('Billing address update would open a modal here.', 'info');
      }
    });
  });

  // Add new card functionality
  const addCardButton = document.querySelector('.payment-form .btn-primary');
  if (addCardButton) {
    addCardButton.addEventListener('click', function(e) {
      e.preventDefault();

      // Basic validation
      const cardNumber = document.getElementById('cardNumber');
      const expiryDate = document.getElementById('expiryDate');
      const cvv = document.getElementById('cvv');
      const cardholderName = document.getElementById('cardholderName');

      const fields = [cardNumber, expiryDate, cvv, cardholderName];
      let isValid = true;

      fields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#dc3545';
          isValid = false;
        } else {
          field.style.borderColor = '#dee2e6';
        }
      });

      if (isValid) {
        showNotification('Payment method added successfully!', 'success');
        // Clear form
        fields.forEach(field => field.value = '');
      } else {
        showNotification('Please fill in all required fields.', 'error');
      }
    });
  }


}

// Remove duplicate functions - using shared ones from cart.js

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification-toast ${type}`;
  notification.innerHTML = `
    <button class="toast-close-btn" data-toast-close>
      <ion-icon name="close-outline"></ion-icon>
    </button>
    <div class="toast-detail">
      <p class="toast-message">${message}</p>
    </div>
  `;

  // Add to page
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => notification.classList.add('active'), 100);

  // Auto hide after 3 seconds
  setTimeout(() => {
    notification.classList.remove('active');
    setTimeout(() => notification.remove(), 300);
  }, 3000);

  // Close button functionality
  const closeBtn = notification.querySelector('[data-toast-close]');
  closeBtn.addEventListener('click', function() {
    notification.classList.remove('active');
    setTimeout(() => notification.remove(), 300);
  });
}

// Add some CSS for notifications (can be moved to CSS file)
const notificationStyles = `
.notification-toast {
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
}

.notification-toast.active {
  transform: translateX(0);
}

.notification-toast.success {
  border-left-color: #28a745;
}

.notification-toast.error {
  border-left-color: #dc3545;
}

.notification-toast.warning {
  border-left-color: #ffc107;
}

.notification-toast.info {
  border-left-color: #17a2b8;
}

.toast-close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
}

.toast-close-btn:hover {
  background-color: #f8f9fa;
}

.toast-detail {
  flex: 1;
}

.toast-message {
  margin: 0;
  font-weight: 500;
  color: #333;
}
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Mobile menu functionality (reuse from main script)
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);
}

// Accordion functionality for mobile menu
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {
  accordionBtn[i].addEventListener('click', function () {
    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {
      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {
        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');
      }
    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');
  });
}
