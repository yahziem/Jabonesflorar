document.addEventListener('DOMContentLoaded', () => {

  const cart = [];
  const cartItemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('subtotal');
  const grandTotalEl = document.getElementById('grandTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  function hasShop() {
    return document.querySelector('.products-grid');
  }

  // ==========================
  //   TIENDA
  // ==========================
  if (hasShop()) {
    const addBtns = document.querySelectorAll('.add-to-cart');

    addBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const aroma = btn.closest('.product').querySelector('.variant-select').value;
        const price = Number(btn.dataset.price);
        const qty = Number(btn.dataset.fixedqty);
        const name = `${btn.dataset.name} — ${aroma}`;

        cart.push({ name, qty, price });
        renderCart();
      });
    });

    function renderCart() {
      if (cart.length === 0) {
        cartItemsEl.innerHTML = "Tu carrito está vacío";
        subtotalEl.textContent = "$0";
        grandTotalEl.textContent = "$0";
        checkoutBtn.disabled = true;
        return;
      }

      cartItemsEl.innerHTML = "";
      let subtotal = 0;

      cart.forEach(i => {
        subtotal += i.price;

        const line = document.createElement("div");
        line.className = "cart-line";
        line.innerHTML = `
          <div>${i.name} (${i.qty})</div>
          <div><strong>$${i.price}</strong></div>
        `;
        cartItemsEl.appendChild(line);
      });

      subtotalEl.textContent = `$${subtotal}`;
      grandTotalEl.textContent = `$${subtotal}`;
      checkoutBtn.disabled = false;
    }

    // ==========================
    //   CHECKOUT
    // ==========================
    const modal = document.getElementById("paymentModal");
    const closeModal = document.getElementById("closeModal");
    const totalAmount = document.getElementById("totalAmount");

    checkoutBtn.addEventListener("click", () => {
      totalAmount.textContent = grandTotalEl.textContent;
      modal.style.display = "flex";
    });

    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });

    // ==========================
    //   SIMULACIÓN PAGO
    // ==========================
    const form = document.getElementById("paymentForm");
    const processing = document.getElementById("processing");
    const success = document.getElementById("success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      form.style.display = "none";
      processing.style.display = "flex";

      setTimeout(() => {
        processing.style.display = "none";
        success.style.display = "block";

        const total = grandTotalEl.textContent;
        document.getElementById("receiptAmount").textContent = total;
        document.getElementById("receiptProduct").textContent =
          cart.map(i => `${i.name} (${i.qty})`).join(", ");

        document.getElementById("receiptShipping").innerHTML =
          `<p><strong>Envío:</strong> ${shipName.value}, ${shipAddress.value}, ${shipCity.value}, ${shipPostal.value}</p>`;

        cart.length = 0;
        renderCart();

      }, 1500);
    });

  }

});
