const cartItems=document.getElementById("cartItems");
const totalPrice=document.getElementById("totalPrice");

let cart=JSON.parse(localStorage.getItem("cart"))||[];

function renderCart(){
  cartItems.innerHTML="";
  let total=0;

  cart.forEach(item=>{
    total+=item.price*item.quantity;

    const div=document.createElement("div");
    div.className="cart-item";
    div.innerHTML=`
      <span>${item.name}</span>
      <div class="quantity">
        <button onclick="changeQty(${item.id},-1)">-</button>
        ${item.quantity}
        <button onclick="changeQty(${item.id},1)">+</button>
      </div>
      <span>₹${item.price*item.quantity}</span>
      <button onclick="removeItem(${item.id})">X</button>
    `;
    cartItems.appendChild(div);
  });

  totalPrice.textContent="Total: ₹"+total;
}

function changeQty(id,change){
  const item=cart.find(p=>p.id===id);
  item.quantity+=change;
  if(item.quantity<=0){
    cart=cart.filter(p=>p.id!==id);
  }
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

function removeItem(id){
  cart=cart.filter(p=>p.id!==id);
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

renderCart();
