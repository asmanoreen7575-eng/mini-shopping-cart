let cart = JSON.parse(localStorage.getItem('cart')) || [];

function displayCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  cartItems.innerHTML = '';
  let total = 0;

  if(cart.length === 0) {
    cartItems.innerHTML = '<li class="list-group-item text-center">Your cart is empty</li>';
  }

  cart.forEach(item => {
    total += item.price * item.quantity;
    cartItems.innerHTML += `
      <li class="list-group-item d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center">
          <img src="${item.image}" alt="${item.name}" class="me-3" style="width:60px; height:60px; object-fit:cover; border-radius:6px;">
          <div>
            <strong>${item.name}</strong><br>
            PKR ${item.price} x ${item.quantity}
          </div>
        </div>
        <div>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity(${item.id}, -1)"><i class="bi bi-dash"></i></button>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQuantity(${item.id}, 1)"><i class="bi bi-plus"></i></button>
          <button class="btn btn-sm btn-danger" onclick="removeFromCart(${item.id})"><i class="bi bi-trash"></i></button>
        </div>
      </li>
    `;
  });

  cartTotal.textContent = total.toFixed(2);
}

function changeQuantity(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) removeFromCart(id);
  saveCart();
  displayCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  displayCart();
}

function clearCart() {
  cart = [];
  saveCart();
  displayCart();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Initialize
displayCart();
