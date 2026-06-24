// ====== Shared helpers used across all pages ======
const API_BASE = window.location.origin + "/api";

// ---- Auth helpers ----
function getToken() { return localStorage.getItem("token"); }
function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}
function isLoggedIn() { return !!getToken(); }
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// ---- Cart helpers (cart stored in localStorage so it persists across pages) ----
function getCart() {
  const raw = localStorage.getItem("cart");
  return raw ? JSON.parse(raw) : [];
}
function saveCart(cart) { localStorage.setItem("cart", JSON.stringify(cart)); }
function cartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}
function addToCart(product, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity });
  }
  saveCart(cart);
  updateCartBadge();
}
function removeFromCart(productId) {
  const cart = getCart().filter((i) => i.id !== productId);
  saveCart(cart);
}
function clearCart() { localStorage.removeItem("cart"); }

// ---- Nav bar rendering (every page calls this) ----
function renderNav() {
  const navLinks = document.getElementById("navLinks");
  if (!navLinks) return;

  const user = getUser();
  navLinks.innerHTML = `
    <a href="index.html">Products</a>
    <a href="cart.html">Cart <span class="cart-count">${cartCount()}</span></a>
    ${user
      ? `<a href="orders.html">My Orders</a><span>Hi, ${user.name}</span><button onclick="logout()">Logout</button>`
      : `<a href="login.html">Login</a><a href="register.html">Register</a>`
    }
  `;
}
function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (badge) badge.textContent = cartCount();
}

document.addEventListener("DOMContentLoaded", renderNav);
