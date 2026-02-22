// Main Elements
const productsContainer = document.querySelector(".All_prodacut");
const searchInput = document.querySelector(".searchCtegoru");
const searchButton = document.querySelector(".searchCtegoruBtn");

// Products Data
let productsData = [];

// Fetch products from JSON file
async function fetchProducts() {
  try {
    const response = await fetch("/ecomerce/js/produt.json");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    productsData = await response.json();
    displayProducts(productsData);
    setupEventListeners();
  } catch (error) {
    console.error("Error fetching products:", error);
    // Display error message to user
    if (productsContainer) {
      productsContainer.innerHTML = `
                <div class="error-message">
                    <p>Failed to load products. Please try again later.</p>
                </div>
            `;
    }
  }
}

// Display products in the container
function displayProducts(products) {
  if (!productsContainer) return;

  if (!products || products.length === 0) {
    productsContainer.innerHTML = `
            <div class="no-products">
                <p>No products found</p>
            </div>
        `;
    return;
  }

  productsContainer.innerHTML = products
    .map((product) => {
      const discountPercentage = product.old_price
        ? Math.floor(
            ((product.old_price - product.price) / product.old_price) * 100
          )
        : 0;

      return `
        <div class="cart_swipere_slide swiper-slide" data-product-id="${
          product.id
        }">
            <div class="icon">
                <i onclick="addToCart(${product.id}, this)" 
                   class="fa-solid fa-cart-plus ${
                     isProductInCart(product.id) ? "active" : ""
                   }"
                   title="Add to cart"></i>
                <i onclick="toggleHeart(${product.id}, this)" 
                   class="fa-solid fa-heart ${
                     isProductInHeart(product.id) ? "active" : ""
                   }"
                   title="Add to favorites"></i>
                <i class="fa-solid fa-share" title="Share product"></i>
            </div>
            ${
              discountPercentage > 0
                ? `<span class="pr">%${discountPercentage} OFF</span>`
                : ""
            }
            <div class="img_prd">
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            <h3 class="name_prd">
                <a href="descrption.html?id=${product.id}">${product.name}</a>
            </h3>
            <div class="start">
                ${generateStarRating(product.rating || 5)}
            </div>
            <div class="price">
                <span>$${product.price.toFixed(2)}</span>
                ${
                  product.old_price
                    ? `
                <span class="old-price">$${product.old_price.toFixed(2)}</span>`
                    : ""
                }
            </div>
        </div>`;
    })
    .join("");
}

// Generate star rating HTML
function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let starsHTML = "";

  // Full stars
  starsHTML += Array(fullStars)
    .fill('<i class="fa-solid fa-star"></i>')
    .join("");

  // Half star
  if (hasHalfStar) {
    starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
  }

  // Empty stars
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  starsHTML += Array(emptyStars)
    .fill('<i class="fa-regular fa-star"></i>')
    .join("");

  return starsHTML;
}

// Set up event listeners
function setupEventListeners() {
  if (searchButton && searchInput) {
    searchButton.addEventListener("click", (e) => {
      e.preventDefault();
      handleSearch();
    });

    searchInput.addEventListener("keyup", (e) => {
      if (e.key === "Enter") {
        handleSearch();
      }
    });
  }
}

// Handle search functionality
function handleSearch() {
  const searchTerm = searchInput.value.trim();
  searchProducts(searchTerm);
  searchInput.value = "";
}

// Search products
function searchProducts(searchTerm) {
  if (!searchTerm) {
    displayProducts(productsData);
    return;
  }

  const filteredProducts = productsData.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description &&
        product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (product.category &&
        product.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  displayProducts(filteredProducts);
}

// Check if product is in cart
function isProductInCart(productId) {
  try {
    const cart = JSON.parse(localStorage.getItem("dataPro")) || [];
    return cart.some((item) => item.id === productId);
  } catch (error) {
    console.error("Error reading cart from localStorage:", error);
    return false;
  }
}

// Check if product is in favorites
function isProductInHeart(productId) {
  try {
    const heart = JSON.parse(localStorage.getItem("dataHeart")) || [];
    return heart.some((item) => item.id === productId);
  } catch (error) {
    console.error("Error reading favorites from localStorage:", error);
    return false;
  }
}

// Add to cart function (to be implemented)
function addToCart(productId, element) {
  // Implementation needed
  console.log(`Add to cart: ${productId}`);
  // Toggle active class
  element.classList.toggle("active");
  // Update cart count
  updateCartCount();
}

// Toggle heart (favorites) function (to be implemented)
function toggleHeart(productId, element) {
  // Implementation needed
  console.log(`Toggle favorite: ${productId}`);
  // Toggle active class
  element.classList.toggle("active");
  // Update heart count
  updateHeartCount();
}

// Update cart count display
function updateCartCount() {
  const countElement = document.querySelector(".count_iteme");
  if (countElement) {
    try {
      const cart = JSON.parse(localStorage.getItem("dataPro")) || [];
      countElement.textContent = cart.length;
    } catch (error) {
      console.error("Error updating cart count:", error);
    }
  }
}

// Update heart count display
function updateHeartCount() {
  const countElement = document.querySelector(".count_heart");
  if (countElement) {
    try {
      const heart = JSON.parse(localStorage.getItem("dataHeart")) || [];
      countElement.textContent = heart.length;
    } catch (error) {
      console.error("Error updating heart count:", error);
    }
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
  updateCartCount();
  updateHeartCount();
});
