let products = [];
let filteredProducts = [];

fetch("product.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    filteredProducts = [...products];
    renderProducts();
  });

const productsContainer = document.getElementById("products");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");

function renderProducts() {
  productsContainer.innerHTML = "";
  filteredProducts.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p><b>${p.price} USD</b></p>
      <button onclick="showDetail(${p.id})">Detail</button>
      <button onclick="deleteProduct(${p.id})">Delete</button>
    `;
    productsContainer.appendChild(card);
  });
}

categoryFilter.addEventListener("change", applyFilters);
colorFilter.addEventListener("change", applyFilters);

function applyFilters() {
  const cat = categoryFilter.value;
  const col = colorFilter.value;

  filteredProducts = products.filter(p => {
    return (cat === "" || p.category === cat) &&
           (col === "" || p.color === col);
  });

  renderProducts();
}

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

function showDetail(id) {
  const product = products.find(p => p.id === id);
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalName").innerText = product.name;
  document.getElementById("modalDesc").innerText = product.description;
  document.getElementById("modalPrice").innerText = product.price;
  modal.style.display = "flex";
}

closeModal.onclick = () => modal.style.display = "none";

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  applyFilters();
}
window.addEventListener('resize', () => {
  if(window.innerWidth < 600) {
    document.querySelector('.navbar').classList.add('mobile');
  } else {
    document.querySelector('.navbar').classList.remove('mobile');
  }
});