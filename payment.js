'use strict';

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  updateFavoritesCount();

  initPaymentPage();
});

function initPaymentPage() {
  // Payment method actions
  const paymentButtons = document.querySelectorAll('.payment-method-actions .btn');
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
        // You could add the new card to the list here
      } else {
        showNotification('Please fill in all required fields.', 'error');
      }
    });
  }

  // Payment settings buttons
  const paymentSettingsBtns = document.querySelectorAll('.payment-settings .btn');
  paymentSettingsBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const settingType = this.previousElementSibling.querySelector('h3').textContent.toLowerCase();

      if (settingType.includes('billing address')) {
        showNotification('Billing address update would open a modal here.', 'info');
      }
    });
  });
}

// Notification function (same as dashboard)
function showNotification(message, type = 'info') {
  const notificationStyle = `
    position: fixed; top: 20px; right: 20px; background: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 16px 20px; display: flex; align-items: center; gap: 12px; z-index: 1000; transform: translateX(100%); transition: transform 0.3s ease;
    border-left: 4px solid #007bff; font-size: 14px;
  `;

  const notification = document.createElement('div');
  notification.className = `notification-toast ${type}`;
  notification.style.cssText = notificationStyle;

  notification.innerHTML = `
    <button class="toast-close-btn" style="background: none; border: none; cursor: pointer; padding: 4px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
      <ion-icon name="close-outline"></ion-icon>
    </button>
    <div class="toast-detail">
      <p class="toast-message">${message}</p>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => notification.style.transform = 'translateX(0)', 100);

  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}
