const productCards = document.querySelectorAll(".product-card");

productCards.forEach((card) => {
  const detailsLink = card.querySelector(".view-details");

  detailsLink.addEventListener("click", function () {
    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      category: card.dataset.category,
      image: card.querySelector("img").getAttribute("src"),
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));
  });
});

const products = [
  {
    id: 1,
    name: "Men Casual Shoes",
    price: 65,
    category: "Men",
    image: "images/shoe-1.jpg",
    description:
      "Comfortable and stylish casual shoes. Perfect for everyday use with high quality materials and modern design.",
    material: "Leather",
    color: "Black",
  },
  {
    id: 2,
    name: "Women Sneakers",
    price: 75,
    category: "Women",
    image: "images/shoe-2.jpg",
    description:
      "Lightweight and comfortable sneakers designed for everyday walking.",
    material: "Mesh",
    color: "White",
  },
  {
    id: 3,
    name: "Sport Running Shoes",
    price: 85,
    category: "Sport",
    image: "images/shoe-3.jpg",
    description:
      "High-performance running shoes with excellent comfort and support.",
    material: "Mesh",
    color: "Blue",
  },
  {
    id: 4,
    name: "Men Leather Shoes",
    price: 90,
    category: "Men",
    image: "images/shoe-4.jpg",
    description:
      "Elegant leather shoes suitable for formal and casual occasions.",
    material: "Leather",
    color: "Brown",
  },
  {
    id: 5,
    name: "Women High Heels",
    price: 80,
    category: "Women",
    image: "images/shoe-5.jpg",
    description:
      "Stylish high heels designed for special occasions and elegant outfits.",
    material: "Synthetic Leather",
    color: "Black",
  },
  {
    id: 6,
    name: "Sport Training Shoes",
    price: 95,
    category: "Sport",
    image: "images/shoe-6.jpg",
    description:
      "Durable training shoes designed for exercise and daily workouts.",
    material: "Mesh",
    color: "Gray",
  },
  {
    id: 7,
    name: "Men Sneakers",
    price: 70,
    category: "Men",
    image: "images/shoe-7.jpg",
    description:
      "Modern sneakers offering comfort and style for everyday activities.",
    material: "Fabric",
    color: "White",
  },
  {
    id: 8,
    name: "Women Casual Shoes",
    price: 65,
    category: "Women",
    image: "images/shoe-8.jpg",
    description: "Simple and comfortable casual shoes for everyday use.",
    material: "Synthetic Leather",
    color: "Pink",
  },
];

function selectProduct(id) {
  const product = products.find((item) => item.id === Number(id));

  if (product) {
    localStorage.setItem("selectedProduct", JSON.stringify(product));
  }
}

document.querySelectorAll(".view-details").forEach((link) => {
  link.addEventListener("click", function () {
    const card = this.closest(".product-card");

    if (card) {
      selectProduct(card.dataset.id);
    }
  });
});

const detailImage = document.getElementById("detail-image");

if (detailImage) {
  const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));

  const product = selectedProduct
    ? products.find((item) => item.id === Number(selectedProduct.id))
    : products[0];

  if (product) {
    document.getElementById("detail-name").textContent = product.name;

    document.getElementById("detail-price").textContent = "$" + product.price;

    document.getElementById("detail-description").textContent =
      product.description;

    document.getElementById("breadcrumb-name").textContent = product.name;

    document.getElementById("detail-category").textContent = product.category;

    document.getElementById("detail-material").textContent = product.material;

    document.getElementById("detail-color").textContent = product.color;

    detailImage.src = product.image;
    detailImage.alt = product.name;

    const buyButton = document.querySelector(".buy-btn");

    buyButton.addEventListener("click", function () {
      const quantityInput = document.getElementById("quantity");
      const quantity = Number(quantityInput.value);

      if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity!");
        return;
      }

      const cartProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      };

      addToCart(cartProduct, quantity);

      alert("Product added to cart!");
    });
  }
}
