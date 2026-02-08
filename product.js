const productDetails = document.getElementById("productDetails");

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const product = products.find(p => p.id === id);

if(product){
  productDetails.innerHTML = `
    <div class="details-container">
      <img src="${product.image}">
      <div class="details-info">
        <h2>${product.name}</h2>
        <p class="price">₹${product.price}</p>
        <p class="offer-badge">${product.offer}</p>
        <p class="desc">${product.description}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}

function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = products.find(p => p.id === id);

  const existing = cart.find(p => p.id === id);
  if(existing){
    existing.quantity++;
  }else{
    cart.push({...item, quantity:1});
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart");
}
