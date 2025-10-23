// Use shared product data from cart.js


// Get product ID from URL parameters
function getProductId() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('id');
}

// Load product details
function loadProductDetails() {
  const productId = getProductId();
  const product = products[productId];

  if (product) {
    document.getElementById('product-img').src = product.image;
    document.getElementById('product-img').alt = product.title;
    document.getElementById('product-title').textContent = product.title;
    document.getElementById('product-price').textContent = product.price;
    document.getElementById('product-description').textContent = product.description;
  } else {
    // Handle case where product ID is not found
    document.getElementById('product-title').textContent = 'Product Not Found';
    document.getElementById('product-description').textContent = 'The requested product could not be found.';
  }
}

// Cart functionality
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  updateCartCount();
  alert('Product added to cart!');
}

function updateCartCount() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCounts = document.querySelectorAll('.action-btn ion-icon[name="bag-handle-outline"] + .count');
  cartCounts.forEach(count => count.textContent = totalCount);
}

// Favorites functionality
function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites')) || [];
}

function saveFavorites(favs) {
  localStorage.setItem('favorites', JSON.stringify(favs));
}

function toggleFavorite(productId) {
  const favs = getFavorites();
  const index = favs.indexOf(productId);
  if (index > -1) {
    favs.splice(index, 1);
  } else {
    favs.push(productId);
  }
  saveFavorites(favs);
  updateFavoritesCount();
}

function updateFavoritesCount() {
  const favs = getFavorites();
  const favCounts = document.querySelectorAll('.action-btn ion-icon[name="heart-outline"] + .count');
  favCounts.forEach(count => count.textContent = favs.length);
}

function handleProductInteractions() {
  document.addEventListener('click', function(event) {
    const target = event.target.closest('button');
    if (!target) return;

    // Favorite button (heart icon)
    if (target.querySelector('ion-icon[name="heart-outline"]') || target.querySelector('ion-icon[name="heart"]')) {
      event.preventDefault();
      const productId = new URLSearchParams(window.location.search).get('id');
      toggleFavorite(productId);
      // Toggle heart icon
      const icon = target.querySelector('ion-icon');
      const favs = getFavorites();
      if (favs.includes(productId)) {
        icon.setAttribute('name', 'heart');
      } else {
        icon.setAttribute('name', 'heart-outline');
      }
    }

    // Add to cart button
    if (target.matches('.add-to-cart-btn')) {
      event.preventDefault();
      const productId = new URLSearchParams(window.location.search).get('id');
      addToCart(productId);
    }
  });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
  loadProductDetails();
  updateCartCount();
  updateFavoritesCount();
  handleProductInteractions();
});
