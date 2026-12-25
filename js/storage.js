// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].qty;
  }

  const countElement = document.getElementById("cart-count");

  if (countElement) {
    countElement.textContent = total;
  }
}

function addToCart(product, quantity = 1) {
  const cart = getCart();

  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.qty += quantity;
  } else {
    product.qty = quantity;
    cart.push(product);
  }

  saveCart(cart);
  updateCartCount();
}
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", function () {
    const card = this.closest(".product-card");

    const product = {
      id: Number(card.dataset.id),
      name: card.dataset.name,
      price: Number(card.dataset.price),
      image: card.querySelector("img").getAttribute("src"),
    };

    addToCart(product);

    alert("Product added to cart!");
  });
});

function displayCart() {
  const cartItems = document.getElementById("cart-items");

  if (!cartItems) {
    return;
  }

  const cart = getCart();

  const cartEmpty = document.getElementById("cart-empty");
  const cartSummary = document.getElementById("cart-summary");
  const cartTotal = document.getElementById("cart-total");

  if (cart.length === 0) {
    cartItems.innerHTML = "";
    cartEmpty.style.display = "block";
    cartSummary.style.display = "none";
    return;
  }

  cartEmpty.style.display = "none";
  cartSummary.style.display = "block";

  cartItems.innerHTML = "";

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    const product = cart[i];
    const subtotal = product.price * product.qty;

    total += subtotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "Price: $" + product.price;

    const quantity = document.createElement("p");
    quantity.textContent = "Quantity: " + product.qty;

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "-";
    decreaseBtn.dataset.action = "decrease";
    decreaseBtn.dataset.id = product.id;

    const increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";
    increaseBtn.dataset.action = "increase";
    increaseBtn.dataset.id = product.id;

    controls.appendChild(decreaseBtn);
    controls.appendChild(increaseBtn);

    const subtotalText = document.createElement("p");
    subtotalText.textContent = "Subtotal: $" + subtotal;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.dataset.action = "remove";
    removeBtn.dataset.id = product.id;

    info.appendChild(name);
    info.appendChild(price);
    info.appendChild(quantity);
    info.appendChild(controls);
    info.appendChild(subtotalText);
    info.appendChild(removeBtn);

    row.appendChild(img);
    row.appendChild(info);

    cartItems.appendChild(row);
  }

  cartTotal.textContent = total;
}

const cartItemsElement = document.getElementById("cart-items");

if (cartItemsElement) {
  cartItemsElement.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) {
      return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const cart = getCart();

    const product = cart.find((item) => item.id === id);

    if (!product) {
      return;
    }

    if (action === "increase") {
      product.qty++;
    }

    if (action === "decrease") {
      if (product.qty > 1) {
        product.qty--;
      }
    }

    if (action === "remove") {
      const index = cart.findIndex((item) => item.id === id);
      cart.splice(index, 1);
    }

    saveCart(cart);
    updateCartCount();
    displayCart();
  });
}

updateCartCount();
displayCart();
