let products = [];

// Fetch products from JSON
fetch('products.json')
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts();
    updateCartCount();
  });

function displayProducts() {
  const container = document.getElementById('product-list');
  container.innerHTML = '';

  products.forEach(product => {
    container.innerHTML += `
      <div class="col-md-3 col-sm-6">
        <div class="card product-card h-100 text-center shadow-sm p-3 bg-white rounded">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text fw-bold">PKR ${product.price}</p>
            <button class="btn btn-success mt-auto add-cart-btn" onclick="addToCart(${product.id})">
              <i class="bi bi-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));

  // Update cart count in navbar
  updateCartCount();

  // Redirect to cart page automatically
  window.location.href = "cart.html";
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-count').textContent = count;
}
