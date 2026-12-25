(function () {
  const searchInput = document.getElementById("search");
  const searchableCards = document.querySelectorAll(".product-card");
  const noResults = document.getElementById("no-results");

  searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.trim().toLowerCase();
    let foundProducts = 0;

    searchableCards.forEach(function (card) {
      const productName = card.dataset.name.toLowerCase();

      if (productName.includes(searchValue)) {
        card.style.display = "";
        foundProducts++;
      } else {
        card.style.display = "none";
      }
    });

    if (foundProducts === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  });
})();
