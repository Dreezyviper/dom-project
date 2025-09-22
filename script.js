document.addEventListener("DOMContentLoaded", () => {
  // Select all product wrappers
  const productCards = document.querySelectorAll(".product-card");
  if (!productCards.length) {
    console.log("No product cards found. Check HTML structure.");
    return;
  }

  // Update total price
  function updateTotalPrice() {
    let total = 0;
    productCards.forEach((card) => {
      const quantityElement = card.querySelector(".quantity");
      const unitPriceElement = card.querySelector(".unit-price");
      if (quantityElement && unitPriceElement) {
        const quantity = parseInt(quantityElement.textContent) || 0;
        const unitPrice = parseInt(unitPriceElement.textContent.replace("$", "")) || 0;
        total += quantity * unitPrice;
      }
    });
    const totalElement = document.querySelector(".total");
    if (totalElement) {
      totalElement.textContent = $(total);
    }
  }

  // Attach events for each product card
  productCards.forEach((card) => {
    const quantityElement = card.querySelector(".quantity");

    // Increase quantity
    const plusButton = card.querySelector(".fa-plus-circle");
    if (plusButton) {
      plusButton.addEventListener("click", () => {
        let quantity = parseInt(quantityElement.textContent) || 0;
        quantity++;
        quantityElement.textContent = quantity;
        updateTotalPrice();
      });
    }

    // Decrease quantity (not below 0)
    const minusButton = card.querySelector(".fa-minus-circle");
    if (minusButton) {
      minusButton.addEventListener("click", () => {
        let quantity = parseInt(quantityElement.textContent) || 0;
        if (quantity > 0) {
          quantity--;
          quantityElement.textContent = quantity;
          updateTotalPrice();
        }
      });
    }

    // Delete product
    const trashButton = card.querySelector(".fa-trash-alt");
    if (trashButton) {
      trashButton.addEventListener("click", () => {
        card.remove();
        updateTotalPrice();
      });
    }

    // Toggle like (heart)
    const heartIcon = card.querySelector(".fa-heart");
    if (heartIcon) {
      heartIcon.addEventListener("click", () => {
        heartIcon.classList.toggle("liked");
      });
    }
  });

  // Initial calculation
  updateTotalPrice();
});