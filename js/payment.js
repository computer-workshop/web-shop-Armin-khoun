const paymentForm = document.getElementById("payment-form");

paymentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const cart = getCart();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const order = {
    id: Date.now(),
    date: new Date().toLocaleDateString("fa-IR"),
    items: [],
    total: 0,
  };

  for (let i = 0; i < cart.length; i++) {
    order.items.push({
      name: cart[i].name,
      qty: cart[i].qty,
    });

    order.total += cart[i].price * cart[i].qty;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));

  saveCart([]);
  updateCartCount();

  window.location.href = "success.html";
});
