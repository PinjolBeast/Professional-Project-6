const products = [
  {
    name: "BlueTorque Street X",
    size: "195/65 R15",
    price: 850000,
    image: "assets/images/tire-placeholder.png"
  },
  {
    name: "BlueTorque Sport Pro",
    size: "225/45 R17",
    price: 1450000,
    image: "assets/images/tire-placeholder.png"
  },
  {
    name: "BlueTorque Premium ZR",
    size: "245/40 R18",
    price: 2250000,
    image: "assets/images/tire-placeholder.png"
  }
];

const productList = document.getElementById("product-list");

if (productList) {
  products.forEach((p, index) => {
    productList.innerHTML += `
      <div class="product-card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>Ukuran: ${p.size}</p>
        <p>Rp ${p.price.toLocaleString()}</p>
        <button onclick="checkout(${index})">Beli</button>
      </div>
    `;
  });
}

function checkout(index) {
  const product = products[index];
  const modal = document.getElementById("checkout-modal");
  const text = document.getElementById("checkout-text");

  text.innerText = `Memproses pembelian ${product.name}...`;
  modal.style.display = "block";

  fetch("/api/checkout", { method: "POST" })
  .then(res => res.json())
  .then(data => {
    text.innerText = data.message;
  })
  .catch(() => {
    text.innerText = "Terjadi kesalahan server";
  });

}

function closeModal() {
  document.getElementById("checkout-modal").style.display = "none";
}
