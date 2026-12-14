const products = [
  { id: 1, name: "Classic T-shirt", description: "Soft everyday cotton tee.", price: 499, icon: "👕" },
  { id: 2, name: "Travel Bottle", description: "Reusable bottle for daily use.", price: 299, icon: "🧴" },
  { id: 3, name: "Wireless Headphones", description: "Enjoy music on the go.", price: 1299, icon: "🎧" },
  { id: 4, name: "Backpack", description: "A handy bag for work or college.", price: 899, icon: "🎒" },
  { id: 5, name: "Wrist Watch", description: "A simple style for every day.", price: 749, icon: "⌚" },
  { id: 6, name: "Sports Shoes", description: "Comfortable shoes for walking.", price: 1499, icon: "👟" }
];

const cart = [];
const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${product.icon}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <strong>${formatPrice(product.price)}</strong>
          <button class="add-button" data-add="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <small>${formatPrice(item.price)} × ${item.quantity}</small>
      </div>
      <button class="remove-button" data-remove="${item.id}">Remove</button>
    </div>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const product = products.find(item => item.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to cart`);
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  const index = cart.findIndex(item => item.id === Number(button.dataset.remove));
  if (index !== -1) cart.splice(index, 1);
  renderCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Please add a product to your cart first.");
    return;
  }
  showToast("Demo checkout successful! No payment was made.");
  cart.length = 0;
  renderCart();
});

document.getElementById("cartToggle").addEventListener("click", () => {
  document.getElementById("cartPanel").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("closeCart").addEventListener("click", () => {
  document.getElementById("cartPanel").scrollIntoView({ behavior: "smooth" });
});

renderProducts();
renderCart();
