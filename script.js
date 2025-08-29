// ===== Scroll Reveal =====
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((reveal, i) => {
    let windowHeight = window.innerHeight;
    let revealTop = reveal.getBoundingClientRect().top;
    let revealPoint = 120;

    if (revealTop < windowHeight - revealPoint) {
      setTimeout(() => {
        reveal.classList.add("active");
      }, i * 150);
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Cart Logic
let cart = [];
let cartCount = 0;
const cartCounter = document.getElementById("cart-count");
const addCartButtons = document.querySelectorAll(".add-cart");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Add to Cart
addCartButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const item = e.target.closest(".menu-item");
    const name = item.querySelector("h3").textContent;
    const price = parseFloat(item.querySelector("p").textContent.replace("$", ""));
    
    let existing = cart.find(product => product.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    updateCartCount();
    renderCart();
  });
});

function updateCartCount() {
  cartCount = cart.reduce((sum, p) => sum + p.qty, 0);
  cartCounter.textContent = cartCount;
}

// Render Cart
function renderCart() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((product, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <div class="cart-item-info">
        <strong>${product.name}</strong><br>
        $${product.price.toFixed(2)}
      </div>
      <div class="cart-controls">
        <button class="decrease">−</button>
        <span>${product.qty}</span>
        <button class="increase">+</button>
        <button class="remove-btn">x</button>
      </div>
    `;

    // Buttons
    li.querySelector(".increase").addEventListener("click", () => {
      product.qty++;
      updateCartCount();
      renderCart();
    });

    li.querySelector(".decrease").addEventListener("click", () => {
      if (product.qty > 1) {
        product.qty--;
      } else {
        cart.splice(index, 1);
      }
      updateCartCount();
      renderCart();
    });

    li.querySelector(".remove-btn").addEventListener("click", () => {
      cart.splice(index, 1);
      updateCartCount();
      renderCart();
    });

    cartItemsList.appendChild(li);
    total += product.price * product.qty;
  });

  cartTotal.textContent = total.toFixed(2);
}

// Open Cart Sidebar
document.querySelector('a[href="#cart"]').addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("cart-modal").classList.add("active");
});

// Close Cart Sidebar
closeCart.addEventListener("click", () => {
  document.getElementById("cart-modal").classList.remove("active");
});

window.addEventListener("click", (e) => {
  const sidebar = document.getElementById("cart-modal");
  if (e.target === sidebar) {
    sidebar.classList.remove("active");
  }
});


// Checkout Button
checkoutBtn.addEventListener("click", () => {
  alert("Checkout feature coming soon 🚀");
});


const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
