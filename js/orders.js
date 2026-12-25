const ordersList = document.getElementById("orders-list");
const ordersTable = document.getElementById("orders-table");
const ordersEmpty = document.getElementById("orders-empty");

const orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {
  ordersTable.style.display = "none";
  ordersEmpty.style.display = "block";
} else {
  ordersTable.style.display = "table";
  ordersEmpty.style.display = "none";

  orders.sort((a, b) => b.id - a.id);

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];

    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.textContent = "#" + order.id;

    const dateCell = document.createElement("td");
    dateCell.textContent = order.date;

    const productsCell = document.createElement("td");

    for (let j = 0; j < order.items.length; j++) {
      const product = document.createElement("p");
      product.textContent =
        order.items[j].name + " (x" + order.items[j].qty + ")";

      productsCell.appendChild(product);
    }

    const totalCell = document.createElement("td");
    totalCell.textContent = "$" + order.total;

    const statusCell = document.createElement("td");
    statusCell.textContent = "Processing";

    row.appendChild(idCell);
    row.appendChild(dateCell);
    row.appendChild(productsCell);
    row.appendChild(totalCell);
    row.appendChild(statusCell);

    ordersList.appendChild(row);
  }
}
