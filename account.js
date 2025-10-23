'use strict';

document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  updateFavoritesCount();

  initAccountPage();
  initAuthTabs();
});

function initAccountPage() {
  // Change Name functionality
  const changeNameBtn = document.getElementById('changeNameBtn');
  if (changeNameBtn) {
    changeNameBtn.addEventListener('click', function() {
      const userNameInput = document.getElementById('userName');
      const newName = userNameInput.value.trim();

      if (!newName) {
        showNotification('Please enter a name.', 'error');
        return;
      }

      // Save to localStorage (in a real app, this would be sent to server)
      localStorage.setItem('userName', newName);

      showNotification('Name updated successfully!', 'success');
    });
  }

  // Logout functionality
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm('Are you sure you want to log out?')) {
        // Clear any session data (in a real app)
        localStorage.removeItem('userName');

        // Redirect to home or login page
        window.location.href = 'index.html';
      }
    });
  }

  // Form validation for account update (if form exists)
  const accountForm = document.querySelector('.account-form');
  if (accountForm) {
    const updateButton = accountForm.querySelector('.btn-primary');
    if (updateButton) {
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
  }

  // Account settings buttons (if they exist)
  const settingButtons = document.querySelectorAll('.setting-item .btn');
  settingButtons.forEach(button => {
    button.addEventListener('click', function() {
      const settingType = this.previousElementSibling.querySelector('h3').textContent.toLowerCase();

      if (settingType.includes('delete account')) {
        if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
          showNotification('Account deletion initiated. You will receive a confirmation email.', 'warning');
        }
      } else if (settingType.includes('change password')) {
        showNotification('Password change functionality would open a modal here.', 'info');
      } else if (settingType.includes('notification')) {
        showNotification('Notification preferences would open here.', 'info');
      } else if (settingType.includes('privacy')) {
        showNotification('Privacy settings would open here.', 'info');
      }
    });
  });
}

function initAuthTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const authForms = document.querySelectorAll('.auth-forms .account-form');
  const switchLinks = document.querySelectorAll('[data-switch]');
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true'; // Simple check

  if (isLoggedIn) {
    showProfileForm();
  } else {
    // Default to login form
    showForm('login');
  }

  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tab = this.getAttribute('data-tab');
      showForm(tab);
    });
  });

  switchLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = this.getAttribute('data-switch');
      showForm(target);
    });
  });

  // Login form submit
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;

      // Simple validation (in real app, check against server)
      if (email && password) {
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        showNotification('Logged in successfully!', 'success');
        showProfileForm();
      } else {
        showNotification('Please fill in all fields.', 'error');
      }
    });
  }

  // Signup form submit
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const firstName = document.getElementById('signupFirstName').value;
      const lastName = document.getElementById('signupLastName').value;
      const email = document.getElementById('signupEmail').value;
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirmPassword').value;

      if (password !== confirmPassword) {
        showNotification('Passwords do not match.', 'error');
        return;
      }

      if (firstName && lastName && email && password) {
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        showNotification('Account created and logged in successfully!', 'success');
        showProfileForm();
      } else {
        showNotification('Please fill in all fields.', 'error');
      }
    });
  }

  function showForm(formType) {
    authForms.forEach(form => form.classList.remove('active'));
    tabButtons.forEach(btn => btn.classList.remove('active'));

    const activeForm = document.getElementById(`${formType}-form`);
    const activeTab = document.querySelector(`[data-tab="${formType}"]`);

    if (activeForm) activeForm.classList.add('active');
    if (activeTab) activeTab.classList.add('active');
  }

  function showProfileForm() {
    const authTabs = document.querySelector('.auth-tabs');
    const authForms = document.querySelector('.auth-forms');

    if (authTabs) authTabs.style.display = 'none';
    if (authForms) authForms.classList.add('logged-in');

    const profileForm = document.getElementById('profile-form');
    if (profileForm) profileForm.classList.add('active');

    // Populate profile if data exists
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');

    if (firstNameInput && localStorage.getItem('userFirstName')) {
      firstNameInput.value = localStorage.getItem('userFirstName');
    }
    if (lastNameInput && localStorage.getItem('userLastName')) {
      lastNameInput.value = localStorage.getItem('userLastName');
    }
    if (emailInput && localStorage.getItem('userEmail')) {
      emailInput.value = localStorage.getItem('userEmail');
    }
  }
}

// Notification function (same as others)
function showNotification(message, type = 'info') {
  const notificationStyle = `
    position: fixed; top: 20px; right: 20px; background: white; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 16px 20px; display: flex; align-items: center; gap: 12px; z-index: 1000; transform: translateX(100%); transition: transform 0.3s ease;
    border-left: 4px solid #007bff; font-size: 14px;
  `;

  let borderColor = '#007bff';
  if (type === 'success') borderColor = '#28a745';
  else if (type === 'error') borderColor = '#dc3545';
  else if (type === 'warning') borderColor = '#ffc107';

  const notification = document.createElement('div');
  notification.className = `notification-toast ${type}`;
  notification.style.cssText = notificationStyle + `border-left-color: ${borderColor};`;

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
