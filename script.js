const products = [
  { image: 1, name: "Pearl Hair Chain", category: "hair", label: "Hair accessory" },
  { image: 2, name: "Crystal Line Cuff", category: "bracelets", label: "Bracelet" },
  { image: 3, name: "Golden Heart Cuff", category: "bracelets", label: "Bracelet" },
  { image: 4, name: "Infinity Charm Cuff", category: "bracelets", label: "Bracelet" },
  { image: 5, name: "Crystal Curve Cuff", category: "bracelets", label: "Bracelet" },
  { image: 6, name: "Heart Charm Necklace", category: "necklaces", label: "Necklace" },
  { image: 7, name: "Star Charm Necklace", category: "necklaces", label: "Necklace" },
  { image: 8, name: "Dainty Drop Necklace", category: "necklaces", label: "Necklace" },
  { image: 9, name: "Classic Pendant Necklace", category: "necklaces", label: "Necklace" },
  { image: 10, name: "Double Line Hair Chain", category: "hair", label: "Hair accessory" },
  { image: 11, name: "Floral Hair Chain", category: "hair", label: "Hair accessory" },
  { image: 12, name: "Ruby Drop Hair Chain", category: "hair", label: "Hair accessory" },
  { image: 13, name: "Bow Hair Chain", category: "hair", label: "Hair accessory" },
  { image: 14, name: "Pearl & Green Charm Chain", category: "hair", label: "Hair accessory" },
  { image: 15, name: "Starfish Statement Ring", category: "rings", label: "Ring" },
  { image: 16, name: "Golden Flower Ring", category: "rings", label: "Ring" },
  { image: 17, name: "Shell Statement Ring", category: "rings", label: "Ring" },
  { image: 18, name: "Textured Gold Ring", category: "rings", label: "Ring" },
  { image: 19, name: "Leaf Detail Ring", category: "rings", label: "Ring" },
  { image: 20, name: "Pink Twist Ring", category: "rings", label: "Ring" },
  { image: 21, name: "Colour Pop Ring Set", category: "rings", label: "Ring set" },
  { image: 22, name: "Heart & Stone Ring Set", category: "rings", label: "Ring set" }
];

const grid = document.getElementById("productGrid");

function renderProducts(filter = "all") {
  const visible = products.filter(product => filter === "all" || product.category === filter);
  grid.innerHTML = visible.map((product, index) => `
    <article class="product-card reveal" style="--delay:${(index % 4) * 75}ms">
      <div class="product-image">
        <img src="assets/product-${String(product.image).padStart(2, "0")}.jpg"
             alt="${product.name}" loading="lazy">
      </div>
      <div class="product-meta">
        <span class="product-name">${product.name}</span>
        <span class="product-number">${String(product.image).padStart(2, "0")}</span>
      </div>
      <div class="product-type">${product.label}</div>
    </article>
  `).join("");
  observeReveals();
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

// Fade in each section and product as it enters the viewport.
let revealObserver;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.visible)").forEach(element => revealObserver.observe(element));
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
observeReveals();
