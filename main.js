const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const cartCount = document.getElementById("cartCount");

function displayProducts(list){
  productList.innerHTML="";
  list.forEach(product=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
  <div class="offer">${product.offer}</div>
  <a href="product.html?id=${product.id}">
    <img src="${product.image}">
  </a>
  <h3>${product.name}</h3>
  <p>₹${product.price}</p>
  <button onclick="addToCart(${product.id})">Add to Cart</button>
`;

    productList.appendChild(card);
  });
}

displayProducts(products);

function addToCart(id){
  let cart=JSON.parse(localStorage.getItem("cart"))||[];
  const item=products.find(p=>p.id===id);
  const existing=cart.find(p=>p.id===id);

  if(existing){
    existing.quantity++;
  }else{
    cart.push({...item,quantity:1});
  }

  localStorage.setItem("cart",JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount(){
  let cart=JSON.parse(localStorage.getItem("cart"))||[];
  cartCount.textContent=cart.length;
}
updateCartCount();

searchInput.addEventListener("input",()=>{
  const value=searchInput.value.toLowerCase();
  displayProducts(products.filter(p=>p.name.toLowerCase().includes(value)));
});

categoryFilter.addEventListener("change",()=>{
  const value=categoryFilter.value;
  displayProducts(value==="all"?products:products.filter(p=>p.category===value));
});

sortPrice.addEventListener("change",()=>{
  let sorted=[...products];
  if(sortPrice.value==="low") sorted.sort((a,b)=>a.price-b.price);
  if(sortPrice.value==="high") sorted.sort((a,b)=>b.price-a.price);
  displayProducts(sorted);
});

  function toggleMenu(){
  const nav = document.getElementById("navLinks");
  const overlay = document.getElementById("overlay");

  nav.classList.toggle("active");
  overlay.classList.toggle("active");
}
