  

let cart = [];

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const name = this.dataset.name;
    const price = parseInt(this.dataset.price);

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }

    updateCart();
  });
});

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <li class="list-group-item">
        <div class="d-flex justify-content-between align-items-center">
          <strong>${item.name}</strong>
          <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">×</button>
        </div>

        <div class="d-flex justify-content-between align-items-center mt-2">
          <div class="qty-box">
            <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, -1)">−</button>
            <span class="mx-2">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
          </div>
          <span>Rs ${item.price * item.qty}</span>
        </div>
      </li>
    `;
  });

  cartCount.innerText = cart.reduce((sum, i) => sum + i.qty, 0);
  cartTotal.innerText = total;
}

function changeQty(index, value) {
  cart[index].qty += value;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}


   
