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

function addToCart(product) {
  const cart = getCart();

  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.qty++;
  } else {
    product.qty = 1;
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

updateCartCount();
