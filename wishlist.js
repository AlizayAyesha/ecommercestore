'use strict';

document.addEventListener('DOMContentLoaded', function() {
  loadWishlist();
  updateCartCount();
  updateFavoritesCount();
});

function loadWishlist() {
  const wishlist = getFavorites();
  const wishlistContainer = document.getElementById('wishlist-container');

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = `
      <div class="empty-wishlist">
        <h3>Your wishlist is empty</h3>
        <p>Add some products to your wishlist while browsing.</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  let wishlistHTML = '<div class="wishlist-items">';

  wishlist.forEach(productId => {
    const product = getProductById(productId);
    if (product) {
      wishlistHTML += `
        <div class="wishlist-item" data-product-id="${productId}">
          <div class="wishlist-item-image">
            <img src="${product.image}" alt="${product.title}">
          </div>
          <div class="wishlist-item-details">
            <h4 class="wishlist-item-title">${product.title}</h4>
            <p class="wishlist-item-description">${product.description}</p>
            <p class="wishlist-item-price">${product.price}</p>
            <div class="wishlist-actions">
              <button class="btn btn-primary add-to-cart-btn" data-product-id="${productId}">
                <ion-icon name="bag-add-outline"></ion-icon> Add to Cart
              </button>
              <a href="product.html?id=${productId}" class="btn btn-outline">View Product</a>
            </div>
          </div>
          <button class="remove-wishlist-item" data-product-id="${productId}">
            <ion-icon name="trash-outline"></ion-icon>
          </button>
        </div>
      `;
    }
  });

  wishlistHTML += '</div>';
  wishlistContainer.innerHTML = wishlistHTML;

  // Add event listeners
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      addToCart(productId);

      // Visual feedback
      const originalText = this.innerHTML;
      this.innerHTML = '<ion-icon name="checkmark-outline"></ion-icon> Added!';
      this.style.backgroundColor = '#28a745';

      setTimeout(() => {
        this.innerHTML = originalText;
        this.style.backgroundColor = '';
      }, 1500);

      updateCartCount();
    });
  });

  document.querySelectorAll('.remove-wishlist-item').forEach(btn => {
    btn.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      if (confirm('Are you sure you want to remove this item from wishlist?')) {
        toggleFavorite(productId);
        loadWishlist(); // Reload wishlist
        updateFavoritesCount();
      }
    });
  });
}
