// Floating animation on load
window.addEventListener("load", () => {
  const elements = document.querySelectorAll(".floating");
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("show");
    }, index * 300);
  });
});

// Beauty Club Form Validation
document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const message = document.getElementById("formMessage");

  if (!donorForm) {
    return;
  }

  donorForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const skin = document.getElementById("skin").value;
    const category = document.getElementById("category").value;
    const contact = document.getElementById("contact").value.trim();
    const city = document.getElementById("city").value.trim();

    if (!name || !email || !skin || !category || !contact || !city) {
      message.textContent = "⚠️ Please fill all fields.";
      message.style.color = "red";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message.textContent = "⚠️ Enter a valid email address.";
      message.style.color = "red";
      return;
    }

    if (!/^[0-9]{10,15}$/.test(contact)) {
      message.textContent = "⚠️ Enter a valid contact number.";
      message.style.color = "red";
      return;
    }

    // If all good
    message.textContent = "✅ Thanks for joining the Beauty Club!";
    message.style.color = "green";
    donorForm.reset();
  });
});


// Product Data
const products = [
  { name: "Velvet Skin Tint", category: "Complexion", concern: "Lightweight glow", price: "$28", finish: "Radiant" },
  { name: "Cloud Blush", category: "Complexion", concern: "Soft color", price: "$22", finish: "Velvety" },
  { name: "Hydra Lip Oil", category: "Lips", concern: "Hydration", price: "$20", finish: "Glossy" },
  { name: "Velour Matte Lipstick", category: "Lips", concern: "Long-wear", price: "$24", finish: "Matte" },
  { name: "Starlight Mascara", category: "Eyes", concern: "Lift + length", price: "$19", finish: "Defined" },
  { name: "Silk Primer", category: "Skincare Prep", concern: "Smooth texture", price: "$26", finish: "Soft-focus" }
];

// Display Products
const productCards = document.getElementById("productCards");
function displayProducts(list) {
  if (!productCards) {
    return;
  }

  productCards.innerHTML = "";
  if (list.length === 0) {
    productCards.innerHTML = "<p>No products found ❌</p>";
    return;
  }
  list.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Concern: ${product.concern}</p>
      <p>Finish: ${product.finish}</p>
      <p><strong>${product.price}</strong></p>
    `;
    productCards.appendChild(card);
  });
}
displayProducts(products);

// Search Function
const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("searchCategory").value;
    const concern = document.getElementById("searchConcern").value.toLowerCase();

    const filtered = products.filter(product => {
      return (category === "" || product.category === category) &&
             (concern === "" || product.concern.toLowerCase().includes(concern));
    });

    displayProducts(filtered);
  });
}

// Countdown Timer
const timerElement = document.getElementById("timer");
if (timerElement) {
  let eventDate = new Date("Oct 30, 2025 10:00:00").getTime();

  let timer = setInterval(() => {
    let now = new Date().getTime();
    let distance = eventDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    timerElement.innerHTML =
      `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;

    if (distance < 0) {
      clearInterval(timer);
      timerElement.innerHTML = "Collection Live!";
    }
  }, 1000);
}
