// AI-assisted (Claude), checked by me
// Loads the products, then handles category filter and search.
const grid = document.getElementById("product-grid");
const statusBox = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");

let products = [];
let category = "All";

function formatPrice(price) {
  return price.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

// AI-assisted (Claude), checked by me
function createCard(product) {
  const card = element("article", "", "card");
  const image = document.createElement("img");
  image.src = "https://placehold.co/300x200?text=" + product.id;
  image.alt = product.name;
  image.width = 300;
  image.height = 200;

  const button = element("button", "Add to cart");
  button.type = "button";
  button.disabled = !product.inStock;
  button.setAttribute("aria-label", "Add to cart: " + product.name);
  button.addEventListener("click", () => addToCart(product));

  card.append(
    image,
    element("h3", product.name),
    element("p", product.category, "category"),
    element("p", formatPrice(product.price), "price")
  );
  if (!product.inStock) card.append(element("p", "Out of stock", "stock"));
  card.append(button);
  return card;
}

// AI-assisted (Claude), checked by me
function render() {
  const term = searchInput.value.trim().toLowerCase();
  const shown = products.filter(product =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(term));

  grid.replaceChildren(...shown.map(createCard));
  if (shown.length === 0) grid.append(element("p", "No products match your search.", "empty"));
  resultCount.textContent = `Showing ${shown.length} of ${products.length} products`;
}

// AI-assisted (Claude), checked by me
async function loadProducts() {
  statusBox.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    products = await response.json();
    statusBox.textContent = "";
    render();
  } catch (error) {
    console.warn(error);
    statusBox.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

filterButtons.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  category = button.textContent;
  for (const other of filterButtons.querySelectorAll("button")) {
    other.setAttribute("aria-pressed", String(other === button));
  }
  render();
});

searchInput.addEventListener("input", render);

loadProducts();
