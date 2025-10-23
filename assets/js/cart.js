// Shared cart and favorites utilities

// Product data (shared across files)
const products = {
  1: {
    title: "Baby Fabric Shoes",
    price: "$4.00",
    description: "Comfortable and soft fabric shoes perfect for babies. Made with high-quality materials that are gentle on baby's skin. Available in various colors and sizes.",
    image: "./assets/images/products/1.jpg"
  },
  2: {
    title: "Men's Hoodies T-Shirt",
    price: "$7.00",
    description: "Stylish and comfortable hoodie t-shirt for men. Perfect for casual wear or workouts. Made with breathable fabric that keeps you cool and dry.",
    image: "./assets/images/products/2.jpg"
  },
  3: {
    title: "Girls T-Shirt",
    price: "$3.00",
    description: "Cute and colorful t-shirt for girls. Made with soft cotton fabric that's gentle on skin. Available in various fun designs and colors.",
    image: "./assets/images/products/3.jpg"
  },
  4: {
    title: "Woolen Hat for Men",
    price: "$12.00",
    description: "Warm and stylish woolen hat for men. Perfect for cold weather. Made with premium wool that provides excellent insulation and comfort.",
    image: "./assets/images/products/4.jpg"
  },
  5: {
    title: "Relaxed Short Full Sleeve T-Shirt",
    price: "$45.00",
    description: "Comfortable relaxed fit short sleeve t-shirt. Made with high-quality cotton fabric. Perfect for casual everyday wear.",
    image: "./assets/images/products/clothes-1.jpg"
  },
  6: {
    title: "Girls Pink Embroidered Design Top",
    price: "$61.00",
    description: "Beautiful pink embroidered top for girls. Features intricate embroidery work and premium fabric. A perfect blend of style and comfort.",
    image: "./assets/images/products/clothes-2.jpg"
  },
  7: {
    title: "Black Floral Wrap Midi Skirt",
    price: "$76.00",
    description: "Elegant black floral wrap midi skirt. Features beautiful floral patterns and comfortable fit. Perfect for both casual and formal occasions.",
    image: "./assets/images/products/clothes-3.jpg"
  },
  8: {
    title: "Pure Garment Dyed Cotton Shirt",
    price: "$68.00",
    description: "Classic pure garment dyed cotton shirt. Made with 100% cotton fabric. Offers superior comfort and durability.",
    image: "./assets/images/products/shirt-1.jpg"
  },
  9: {
    title: "Men's Yarn Fleece Full-Zip Jacket",
    price: "$61.00",
    description: "Warm and comfortable yarn fleece jacket for men. Features full-zip design and premium fleece material. Perfect for cold weather activities.",
    image: "./assets/images/products/jacket-5.jpg"
  },
  10: {
    title: "Men's Winter Leathers Jackets",
    price: "$32.00",
    description: "Stylish leather jacket for men. Made with genuine leather material. Provides excellent protection and style for winter season.",
    image: "./assets/images/products/jacket-1.jpg"
  },
  11: {
    title: "Men's Winter Leathers Jackets",
    price: "$50.00",
    description: "Premium leather jacket with modern design. Features durable leather construction and comfortable lining. Ideal for winter fashion.",
    image: "./assets/images/products/jacket-3.jpg"
  },
  12: {
    title: "Better Basics French Terry Sweatshorts",
    price: "$20.00",
    description: "Comfortable French terry sweatshorts. Made with soft and breathable fabric. Perfect for casual wear and workouts.",
    image: "./assets/images/products/shorts-1.jpg"
  },
  13: {
    title: "Running & Trekking Shoes - White",
    price: "$49.00",
    description: "High-performance running and trekking shoes. Features advanced cushioning and support. Perfect for outdoor activities and running.",
    image: "./assets/images/products/sports-1.jpg"
  },
  14: {
    title: "Trekking & Running Shoes - Black",
    price: "$78.00",
    description: "Durable trekking and running shoes in black. Provides excellent grip and comfort for long-distance activities.",
    image: "./assets/images/products/sports-2.jpg"
  },
  15: {
    title: "Women's Party Wear Shoes",
    price: "$94.00",
    description: "Elegant party wear shoes for women. Features stylish design and comfortable fit. Perfect for special occasions and parties.",
    image: "./assets/images/products/party-wear-1.jpg"
  },
  16: {
    title: "Sports Claw Women's Shoes",
    price: "$54.00",
    description: "Stylish sports shoes with claw design. Offers excellent support and comfort for various sports activities.",
    image: "./assets/images/products/sports-3.jpg"
  },
  17: {
    title: "Air Trekking Shoes - White",
    price: "$52.00",
    description: "Lightweight air trekking shoes. Features advanced air cushioning technology for maximum comfort during long treks.",
    image: "./assets/images/products/sports-6.jpg"
  },
  18: {
    title: "Boot With Suede Detail",
    price: "$20.00",
    description: "Stylish boot with suede details. Combines fashion and functionality. Perfect for casual and semi-formal occasions.",
    image: "./assets/images/products/shoe-3.jpg"
  },
  19: {
    title: "Men's Leather Formal Wear Shoes",
    price: "$56.00",
    description: "Classic leather formal shoes for men. Made with genuine leather. Provides comfort and style for formal occasions.",
    image: "./assets/images/products/shoe-1.jpg"
  },
  20: {
    title: "Casual Men's Brown Shoes",
    price: "$50.00",
    description: "Comfortable brown casual shoes for men. Features durable construction and stylish design. Perfect for everyday wear.",
    image: "./assets/images/products/shoe-2.jpg"
  },
  21: {
    title: "Pocket Watch Leather Pouch",
    price: "$50.00",
    description: "Elegant pocket watch with leather pouch. Features classic design and premium leather case. A timeless accessory.",
    image: "./assets/images/products/watch-3.jpg"
  },
  22: {
    title: "Silver Deer Heart Necklace",
    price: "$84.00",
    description: "Beautiful silver necklace with deer heart pendant. Made with sterling silver. A perfect gift for special occasions.",
    image: "./assets/images/products/jewellery-3.jpg"
  },
  23: {
    title: "Titan 100 Ml Women's Perfume",
    price: "$42.00",
    description: "Elegant women's perfume from Titan. Features a sophisticated fragrance. Long-lasting and refreshing scent.",
    image: "./assets/images/products/perfume.jpg"
  },
  24: {
    title: "Men's Leather Reversible Belt",
    price: "$24.00",
    description: "Versatile leather belt for men. Features reversible design for multiple looks. Made with genuine leather for durability.",
    image: "./assets/images/products/belt.jpg"
  },
  25: {
    title: "Platinum Zircon Classic Ring",
    price: "$62.00",
    description: "Classic platinum ring with zircon stones. Features elegant design and premium craftsmanship. Perfect for everyday wear.",
    image: "./assets/images/products/jewellery-2.jpg"
  },
  26: {
    title: "Smart Watch Vital Plus",
    price: "$56.00",
    description: "Advanced smartwatch with health monitoring features. Tracks fitness metrics and provides notifications. Stylish and functional.",
    image: "./assets/images/products/watch-1.jpg"
  },
  27: {
    title: "Shampoo Conditioner Packs",
    price: "$20.00",
    description: "Complete hair care pack with shampoo and conditioner. Nourishes and strengthens hair. Suitable for all hair types.",
    image: "./assets/images/products/shampoo.jpg"
  },
  28: {
    title: "Rose Gold Peacock Earrings",
    price: "$20.00",
    description: "Beautiful rose gold earrings with peacock design. Features intricate craftsmanship and elegant finish. Perfect for special occasions.",
    image: "./assets/images/products/jewellery-1.jpg"
  }
};

// Cart functions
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

function removeFromCart(productId) {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.id !== productId);
  saveCart(updatedCart);
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCounts = document.querySelectorAll('.action-btn ion-icon[name="bag-handle-outline"] + .count, .action-btn ion-icon[name="bag-outline"] + .count');
  cartCounts.forEach(count => count.textContent = totalCount);
}

// Favorites functions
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
  updateFavoriteIcons();
}

function updateFavoritesCount() {
  const favs = getFavorites();
  const favCounts = document.querySelectorAll('.action-btn ion-icon[name="heart-outline"] + .count, .action-btn ion-icon[name="heart"] + .count');
  favCounts.forEach(count => count.textContent = favs.length);
}

function updateFavoriteIcons() {
  const favs = getFavorites();
  const heartIcons = document.querySelectorAll('.btn-action ion-icon[name="heart-outline"], .btn-action ion-icon[name="heart"]');
  heartIcons.forEach(icon => {
    const button = icon.closest('.btn-action');
    if (button) {
      // Find product ID from showcase link
      const showcase = button.closest('.showcase');
      if (showcase) {
        const link = showcase.querySelector('a[href*="product.html?id="]');
        if (link) {
          const productId = link.getAttribute('href').split('?id=')[1];
          if (favs.includes(productId)) {
            icon.setAttribute('name', 'heart');
          } else {
            icon.setAttribute('name', 'heart-outline');
          }
        }
      }
    }
  });
}

// Utility functions
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<ion-icon name="star"></ion-icon>';
    } else {
      stars += '<ion-icon name="star-outline"></ion-icon>';
    }
  }
  return stars;
}

function getProductById(id) {
  return products[id];
}

function getAllProducts() {
  return products;
}
